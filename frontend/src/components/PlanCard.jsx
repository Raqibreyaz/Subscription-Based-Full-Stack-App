export default function PlanCard({ plan, onSubscribe, highlight = false }) {
  return (
    <div
      className={`relative rounded-xl border p-6 flex flex-col transition-all duration-300
        ${highlight
          ? 'border-accent bg-accent-dim shadow-lg shadow-accent/5 scale-[1.02]'
          : 'border-border bg-surface-card hover:border-border-bright'
        }`}
    >
      {highlight && (
        <span className="absolute -top-2.5 left-4 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-accent text-white rounded-full">
          Best Value
        </span>
      )}

      <h3 className="text-lg font-semibold text-text-primary">{plan.name}</h3>
      <p className="mt-1 text-xs text-text-secondary">{plan.description}</p>

      <div className="mt-5 flex items-baseline gap-1">
        <span className="text-3xl font-bold text-text-primary">${plan.amount / 100}</span>
        <span className="text-xs text-text-muted">/{plan.period}</span>
      </div>

      <ul className="mt-5 space-y-2 text-xs text-text-secondary flex-1">
        <li className="flex items-center gap-2">
          <span className="text-green">✓</span> All premium notes
        </li>
        <li className="flex items-center gap-2">
          <span className="text-green">✓</span> New notes weekly
        </li>
        <li className="flex items-center gap-2">
          <span className="text-green">✓</span> Cancel anytime
        </li>
      </ul>

      <button
        onClick={() => onSubscribe(plan.id)}
        className="mt-6 w-full py-2.5 px-4 rounded-lg text-sm font-medium transition-all duration-200
          bg-accent text-white hover:bg-accent-hover active:scale-[0.98] cursor-pointer"
      >
        Subscribe
      </button>
    </div>
  );
}
