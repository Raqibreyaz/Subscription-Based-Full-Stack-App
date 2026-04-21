import { Link, useLocation } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/notes', label: 'Notes' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/admin', label: 'Admin' },
];

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-lg font-bold text-accent group-hover:text-accent-hover transition-colors">
            &lt;/&gt;
          </span>
          <span className="text-sm font-semibold text-text-primary hidden sm:inline">
            Dev Notes Pro
          </span>
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-1">
          {links.map(({ to, label }) => {
            const isActive = pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-200
                  ${isActive
                    ? 'bg-accent-dim text-accent'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface-hover'
                  }`}
              >
                {label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
