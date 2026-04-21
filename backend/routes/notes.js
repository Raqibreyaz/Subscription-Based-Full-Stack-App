import express from "express";
import freeNotes from "../data/free-notes.json" with { type: "json" };
import premiumNotes from "../data/premium-notes.json" with { type: "json" };
import user from "../data/user.json" with { type: "json" };

const router = express.Router();

// GET /api/notes/free — return free preview notes
router.get("/free", (req, res) => {
  res.json(freeNotes);
});

// GET /api/notes/premium — return premium notes if subscription is active
router.get("/premium", (req, res) => {
  const isActive = user.subscription && user.subscription.status === "active";

  if (!isActive) {
    return res.status(403).json({
      error: "Subscription not active",
    });
  }

  res.json(premiumNotes);
});

export default router;
