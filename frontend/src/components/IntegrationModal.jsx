export default function IntegrationModal({ planId, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-surface-card border border-border rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl">
        {/* Icon */}
        <div className="w-12 h-12 rounded-xl bg-accent-dim flex items-center justify-center mb-5">
          <span className="text-xl">🔗</span>
        </div>

        <h2 className="text-lg font-semibold text-text-primary">
          Integration Point
        </h2>

        <p className="mt-2 text-sm text-text-secondary leading-relaxed">
          Subscription initiation hook created for plan{' '}
          <code className="font-mono text-accent bg-accent-dim px-1.5 py-0.5 rounded text-xs">
            {planId}
          </code>.
        </p>

        <div className="mt-4 p-3 rounded-lg bg-surface border border-border">
          <p className="text-xs text-text-muted font-mono leading-relaxed">
            {/* TODO: Integration point */}
            {`// Connect your payment provider here.\n// This modal appears where a checkout\n// redirect or payment form would load.`}
          </p>
        </div>

        <p className="mt-4 text-xs text-text-muted">
          The backend endpoint <code className="font-mono text-text-secondary">/api/subscription/start</code> was
          called and returned a stub response. Replace the stub in{' '}
          <code className="font-mono text-text-secondary">billingService.js</code> with
          your provider&apos;s integration.
        </p>

        <button
          onClick={onClose}
          className="mt-6 w-full py-2.5 rounded-lg text-sm font-medium bg-surface-hover text-text-primary
            hover:bg-border transition-colors cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
}
