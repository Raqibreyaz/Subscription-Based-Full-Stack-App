import { Link } from 'react-router-dom';

const features = [
  {
    icon: '📝',
    title: 'Curated Notes',
    desc: 'Hand-picked developer notes on real-world topics.',
  },
  {
    icon: '⚡',
    title: 'Quick Reference',
    desc: 'Bite-sized content you can scan in under 2 minutes.',
  },
  {
    icon: '🔒',
    title: 'Premium Access',
    desc: 'Subscribe to unlock the full library of deep-dive notes.',
  },
  {
    icon: '🔄',
    title: 'Weekly Updates',
    desc: 'New notes added every week on trending dev topics.',
  },
];

export default function Landing() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6">
      {/* Hero */}
      <section className="pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-dim text-accent text-xs font-medium mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          Now in early access
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold leading-tight text-text-primary">
          Developer notes,
          <br />
          <span className="text-accent">distilled.</span>
        </h1>

        <p className="mt-4 text-base text-text-secondary max-w-lg mx-auto leading-relaxed">
          A premium collection of concise, practical notes for developers who
          want to learn fast and build better.
        </p>

        <div className="mt-8 flex items-center justify-center gap-3">
          <Link
            to="/notes"
            className="px-5 py-2.5 rounded-lg text-sm font-medium bg-accent text-white hover:bg-accent-hover transition-all active:scale-[0.98]"
          >
            Browse Free Notes
          </Link>
          <Link
            to="/pricing"
            className="px-5 py-2.5 rounded-lg text-sm font-medium border border-border text-text-secondary hover:border-border-bright hover:text-text-primary transition-all"
          >
            View Plans
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-xl border border-border bg-surface-card p-5 hover:border-border-bright transition-all duration-200"
            >
              <div className="w-10 h-10 rounded-lg bg-surface-hover flex items-center justify-center text-lg mb-3 group-hover:scale-110 transition-transform">
                {f.icon}
              </div>
              <h3 className="text-sm font-semibold text-text-primary">
                {f.title}
              </h3>
              <p className="mt-1 text-xs text-text-secondary leading-relaxed">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20 text-center">
        <div className="rounded-2xl border border-border bg-surface-card p-10">
          <h2 className="text-xl font-semibold text-text-primary">
            Ready to level up?
          </h2>
          <p className="mt-2 text-sm text-text-secondary">
            Get access to all premium notes starting at $9/month.
          </p>
          <Link
            to="/pricing"
            className="inline-block mt-5 px-6 py-2.5 rounded-lg text-sm font-medium bg-accent text-white hover:bg-accent-hover transition-all active:scale-[0.98]"
          >
            Get Started
          </Link>
        </div>
      </section>
    </div>
  );
}
