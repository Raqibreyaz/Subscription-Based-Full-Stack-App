import { useState, useEffect } from 'react';
import PlanCard from '../components/PlanCard';
import IntegrationModal from '../components/IntegrationModal';

const VITE_BASE_URL = import.meta.env.VITE_BASE_URL

export default function Pricing() {
  const [plans, setPlans] = useState([]);
  // const [modalPlan, setModalPlan] = useState(null);

  useEffect(() => {
    fetch(`${VITE_BASE_URL}/api/plans`)
      .then((r) => r.json())
      .then(setPlans)
      .catch(console.error);
  }, []);

  async function handleSubscribe(planId) {
    try {
      const res = await fetch(`${VITE_BASE_URL}/api/subscription/start`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId }),
      });

      const { apiKey, notes, prefill, theme, subscriptionId, businessName } = await res.json()

      const options = {
        key: apiKey,
        subscription_id: subscriptionId,
        name: businessName,
        description: plans.find((plan) => plan.id === planId).description,
        image: '/favicon.svg',
        handler: async function (response) {
          alert(response.razorpay_payment_id),
            alert(response.razorpay_subscription_id),
            alert(response.razorpay_signature);
        },
        prefill: prefill,
        notes: notes,
        theme
      };

      const rzp = new Razorpay(options)
      rzp.open()

      // setModalPlan(planId);
    } catch (err) {
      console.error('Subscription start failed:', err);
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-text-primary">
          Simple pricing
        </h1>
        <p className="mt-2 text-sm text-text-secondary">
          Choose a plan. Cancel anytime. No surprises.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {plans.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            onSubscribe={handleSubscribe}
            highlight={plan.period === 'yearly'}
          />
        ))}
      </div>

      {/* <IntegrationModal
          planId={modalPlan}
          onClose={() => setModalPlan(null)}
        />
      )}  {modalPlan && ( */}

    </div>
  );
}
