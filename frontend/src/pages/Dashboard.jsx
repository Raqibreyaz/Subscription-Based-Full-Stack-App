import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import NoteCard from '../components/NoteCard';

const VITE_BASE_URL = import.meta.env.VITE_BASE_URL

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [premiumNotes, setPremiumNotes] = useState([]);
  const [locked, setLocked] = useState(true);

  useEffect(() => {
    fetch(`${VITE_BASE_URL}/api/user`)
      .then((r) => r.json())
      .then(setUser)
      .catch(console.error);

    fetch(`${VITE_BASE_URL}/api/notes/premium`)
      .then(async (r) => {
        const data = await r.json();
        if (r.ok) {
          setPremiumNotes(data);
          setLocked(false);
        } else {
          // 403 — subscription not active, we get locked stubs
          setPremiumNotes(data.notes || []);
          setLocked(true);
        }
      })
      .catch(console.error);
  }, []);

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-sm text-text-muted animate-pulse">Loading...</p>
      </div>
    );
  }

  const sub = user.subscription;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      {/* User info card */}
      <div className="rounded-xl border border-border bg-surface-card p-6 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold text-text-primary">
              Welcome back, {user.name}
            </h1>
            <p className="text-xs text-text-muted mt-0.5 font-mono">
              {user.email}
            </p>
          </div>
          <StatusBadge status={sub.status} />
        </div>

        <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-4">
          <div className="rounded-lg bg-surface p-3">
            <p className="text-[10px] uppercase tracking-wider text-text-muted mb-1">
              Plan
            </p>
            <p className="text-sm font-medium text-text-primary capitalize">
              {sub.plan === 'none' ? '—' : sub.plan}
            </p>
          </div>
          <div className="rounded-lg bg-surface p-3">
            <p className="text-[10px] uppercase tracking-wider text-text-muted mb-1">
              Status
            </p>
            <p className="text-sm font-medium text-text-primary capitalize">
              {sub.status}
            </p>
          </div>
          <div className="rounded-lg bg-surface p-3">
            <p className="text-[10px] uppercase tracking-wider text-text-muted mb-1">
              Since
            </p>
            <p className="text-sm font-medium text-text-primary">
              {sub.startedAt
                ? new Date(sub.startedAt).toLocaleDateString()
                : '—'}
            </p>
          </div>
        </div>
      </div>

      {/* Premium notes */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-text-primary">
          Premium Notes
        </h2>
        {locked && (
          <Link
            to="/pricing"
            className="text-xs text-accent hover:text-accent-hover transition-colors"
          >
            Unlock with a plan →
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {premiumNotes.map((note) => (
          <NoteCard key={note.id} note={note} locked={locked} />
        ))}
      </div>
    </div>
  );
}
