import express from "express";
import plans from "../data/plans.json" with { type: "json" };

const router = express.Router();

// GET /api/plans — return available subscription plans
router.get("/", (req, res) => {
  res.json(plans);
});

export default router;
