export default function NoteCard({ note, locked = false }) {
  return (
    <div
      className={`rounded-xl border p-5 transition-all duration-200
        ${locked
          ? 'border-border bg-surface-card/50 opacity-60'
          : 'border-border bg-surface-card hover:border-border-bright hover:shadow-md hover:shadow-black/10'
        }`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-accent-dim text-accent">
          {note.tag}
        </span>
        {locked && (
          <span className="text-xs text-text-muted flex items-center gap-1">
            🔒 Locked
          </span>
        )}
      </div>

      <h3 className="text-sm font-semibold text-text-primary leading-snug">
        {note.title}
      </h3>

      {locked ? (
        <p className="mt-2 text-xs text-text-muted italic">
          Subscribe to unlock this note.
        </p>
      ) : (
        <p className="mt-2 text-xs text-text-secondary leading-relaxed">
          {note.content}
        </p>
      )}
    </div>
  );
}
