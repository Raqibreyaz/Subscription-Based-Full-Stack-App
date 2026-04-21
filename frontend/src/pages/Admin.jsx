import { useState, useEffect } from 'react';
import StatusBadge from '../components/StatusBadge';

const PLAN_OPTIONS = ['none', 'monthly', 'yearly'];
const STATUS_OPTIONS = ['inactive', 'pending', 'active', 'paused', 'cancelled'];

const VITE_BASE_URL = import.meta.env.VITE_BASE_URL

export default function Admin() {
  const [user, setUser] = useState(null);
  const [plan, setPlan] = useState('none');
  const [status, setStatus] = useState('inactive');
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    fetchUser();
  }, []);

  async function fetchUser() {
    const res = await fetch(`${VITE_BASE_URL}/api/user`);
    const data = await res.json();
    setUser(data);
    setPlan(data.subscription.plan);
    setStatus(data.subscription.status);
  }

  async function handleSave() {
    setSaving(true);
    try {
      const res = await fetch(`${VITE_BASE_URL}/api/subscription/state`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan, status }),
      });
      const updated = await res.json();
      setUser(updated);
      setToast('Subscription state updated');
      setTimeout(() => setToast(''), 2500);
    } catch (err) {
      console.error(err);
      setToast('Update failed');
    } finally {
      setSaving(false);
    }
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-sm text-text-muted animate-pulse">Loading...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <h1 className="text-2xl font-bold text-text-primary">Admin Panel</h1>
          <span className="px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider rounded bg-yellow-dim text-yellow">
            Dev Only
          </span>
        </div>
        <p className="text-sm text-text-secondary">
          Modify the demo user&apos;s subscription state for local testing.
        </p>
      </div>

      {/* Current state */}
      <div className="rounded-xl border border-border bg-surface-card p-5 mb-6">
        <h2 className="text-xs uppercase tracking-wider text-text-muted mb-3">
          Current State
        </h2>
        <div className="flex items-center gap-4">
          <div>
            <span className="text-xs text-text-muted">User:</span>
            <span className="ml-2 text-sm text-text-primary font-mono">
              {user.name}
            </span>
          </div>
          <div>
            <span className="text-xs text-text-muted">Plan:</span>
            <span className="ml-2 text-sm text-text-primary capitalize">
              {user.subscription.plan}
            </span>
          </div>
          <div>
            <span className="text-xs text-text-muted">Status:</span>
            <span className="ml-2">
              <StatusBadge status={user.subscription.status} />
            </span>
          </div>
        </div>
      </div>

      {/* Editor */}
      <div className="rounded-xl border border-border bg-surface-card p-5">
        <h2 className="text-xs uppercase tracking-wider text-text-muted mb-4">
          Update Subscription
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Plan select */}
          <div>
            <label
              htmlFor="admin-plan"
              className="block text-xs text-text-secondary mb-1.5"
            >
              Plan
            </label>
            <select
              id="admin-plan"
              value={plan}
              onChange={(e) => setPlan(e.target.value)}
              className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-sm text-text-primary
                focus:outline-none focus:border-accent transition-colors cursor-pointer"
            >
              {PLAN_OPTIONS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          {/* Status select */}
          <div>
            <label
              htmlFor="admin-status"
              className="block text-xs text-text-secondary mb-1.5"
            >
              Status
            </label>
            <select
              id="admin-status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-sm text-text-primary
                focus:outline-none focus:border-accent transition-colors cursor-pointer"
            >
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="mt-5 w-full py-2.5 rounded-lg text-sm font-medium bg-accent text-white
            hover:bg-accent-hover transition-all active:scale-[0.98] disabled:opacity-50 cursor-pointer"
        >
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 px-4 py-2.5 rounded-lg bg-green-dim text-green text-sm font-medium shadow-lg animate-[fadeIn_0.2s_ease-out]">
          {toast}
        </div>
      )}
    </div>
  );
}
