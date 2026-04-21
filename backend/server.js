import express from 'express';
import cors from 'cors';

import userRoutes from './routes/user.js';
import plansRoutes from './routes/plans.js';
import notesRoutes from './routes/notes.js';
import subscriptionRoutes from './routes/subscription.js';

const app = express();
const PORT = process.env.PORT || 5050;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/user', userRoutes);
app.use('/api/plans', plansRoutes);
app.use('/api/notes', notesRoutes);
app.use('/api/subscription', subscriptionRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Dev Notes Pro API running on http://localhost:${PORT}`);
});
