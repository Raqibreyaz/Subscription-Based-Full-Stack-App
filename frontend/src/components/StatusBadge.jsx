const statusStyles = {
  active: 'bg-green-dim text-green',
  inactive: 'bg-red-dim text-red',
  pending: 'bg-yellow-dim text-yellow',
  paused: 'bg-blue-dim text-blue',
  cancelled: 'bg-red-dim text-red',
};

export default function StatusBadge({ status }) {
  const style = statusStyles[status] || statusStyles.inactive;

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider ${style}`}>
      {status}
    </span>
  );
}
