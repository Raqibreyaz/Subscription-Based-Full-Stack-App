import Razorpay from "razorpay";
import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PLANS_FILE = path.join(__dirname, "..", "data", "plans.json");

const rzp = new Razorpay({
  key_id: process.env.RZP_KEY_ID,
  key_secret: process.env.RZP_KEY_SECRET,
});

const plans = await rzp.plans.all();

const ps = plans.items.map((p) => ({
  id: p.id,
  period: p.period,
  description: p.item.description,
  amount: p.item.amount,
  name: p.item.name,
}));
await writeFile(PLANS_FILE, JSON.stringify(ps, null, 2));
