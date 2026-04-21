import express from 'express';
import user from '../data/user.json' with { type: 'json' };

const router = express.Router();

// GET /api/user — return the demo user
router.get('/', (req, res) => {
  res.json(user);
});

export default router;
