import express from "express";
import Razorpay from "razorpay";
import { writeFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

import user from "../data/user.json" with { type: "json" };
import subscriptions from "../data/subscriptions.json" with { type: "json" };
import plans from "../data/plans.json" with { type: "json" };

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const USER_FILE = path.join(__dirname, "..", "data", "user.json");
const SUBSCRIPTIONS_FILE = path.join(
  __dirname,
  "..",
  "data",
  "subscriptions.json",
);

const router = express.Router();
const rzp = new Razorpay({
  key_id: process.env.RZP_KEY_ID,
  key_secret: process.env.RZP_KEY_SECRET,
});

router.post("/start", async (req, res) => {
  const { planId } = req.body;
  const { period, name: planName } = plans.find((plan) => plan.id === planId);

  const totalBillingCycles = period === "monthly" ? 120 : 10;

  let subscription = subscriptions.find(
    (subscription) =>
      subscription.planId === planId && subscription.userEmail === user.email,
  );

  if (!subscription) {
    subscription = await rzp.subscriptions.create({
      plan_id: planId,
      customer_notify: true,
      quantity: 1,
      total_count: totalBillingCycles,
      notes: {
        plan: planName,
        customerEmail: user.email,
      },
    });

    subscriptions.push({
      id: subscription.id,
      planId,
      timestamp: new Date().toISOString(),
      userEmail: user.email,
      status: "created",
      eventType: "subscription.created",
    });
    await writeFile(SUBSCRIPTIONS_FILE, JSON.stringify(subscriptions, null, 2));
  }

  res.json({
    apiKey: process.env.RZP_KEY_ID,
    subscriptionId: subscription.id,
    businessName: "Dev Notes Pro",
    theme: {
      color: "#F37254",
    },
    prefill: {
      name: user.name,
      email: user.email,
      contact: user.contact,
    },
    notes: {
      plan: planName,
      userName: user.name,
    },
  });
});

const events = {
  "subscription.updated": () => {},
  "subscription.authenticated": () => {},
  "subscription.activated": () => {},
  "subscription.charged": () => {},
  "subscription.completed": () => {},
  "subscription.pending": () => {},
  "subscription.halted": () => {},
  "subscription.resumed": () => {},
  "subscription.paused": ({ pause_initiated_by: pauseInititatedBy }) => {
    if (pauseInititatedBy) return { pauseInititatedBy };
    return {};
  },
  "subscription.cancelled": ({ cancel_initiated_by: cancelInitiatedBy }) => {
    if (cancelInitiatedBy) return { cancelInitiatedBy };
    return {};
  },
};

router.post("/events", async (req, res) => {
  const bodyString = JSON.stringify(req.body);
  const signature = req.headers["x-razorpay-signature"];

  if (
    Razorpay.validateWebhookSignature(
      bodyString,
      signature,
      process.env.WEBHOOK_SECRET,
    )
  ) {
    const subscriptionEntity = req.body.payload.subscription.entity;

    const status = subscriptionEntity.status;
    const subscriptionId = subscriptionEntity.id;
    const planId = subscriptionEntity.plan_id;
    const customerEmail = subscriptionEntity.customer_email;
    const eventType = req.body.event;

    subscriptions.push({
      id: subscriptionId,
      planId,
      timestamp: new Date().toISOString(),
      userEmail: customerEmail,
      status,
      eventType,
      ...(events[eventType]?.(subscriptionEntity) || {}),
    });
    await writeFile(SUBSCRIPTIONS_FILE, JSON.stringify(subscriptions, null, 2));

    return res.sendStatus(200);
  }

  res.sendStatus(400);
});

router.post("/verify-subscription", (req, res) => {});

// PATCH /api/subscription/state — admin/dev utility to manually set subscription state
router.patch("/state", async (req, res) => {
  const { plan, status } = req.body;

  // Update the in-memory object (which is shared via import)
  if (plan !== undefined) user.subscription.plan = plan;
  if (status !== undefined) user.subscription.status = status;

  // Set timestamps based on status
  if (status === "active" && !user.subscription.startedAt) {
    user.subscription.startedAt = new Date().toISOString();
  }
  if (status === "inactive" || status === "cancelled") {
    user.subscription.plan = plan || "none";
  }

  // Persist to disk using promise-based writeFile
  try {
    await writeFile(USER_FILE, JSON.stringify(user, null, 2));
    res.json(user);
  } catch (err) {
    console.error("Failed to save user state:", err);
    res.status(500).json({ error: "Failed to save state" });
  }
});

export default router;
