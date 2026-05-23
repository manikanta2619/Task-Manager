export function LoadingSpinner({ text = 'Loading...' }) {
  return <div className="rounded bg-white p-4 text-sm text-slate-600">{text}</div>;
}

export function ErrorMessage({ message }) {
  if (!message) return null;
  return <div className="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700">{message}</div>;
}

export function EmptyState({ text }) {
  return <div className="rounded border border-dashed bg-white p-6 text-center text-slate-500">{text}</div>;
}

export function StatusBadge({ value }) {
  const colors = { Pending: 'bg-amber-100 text-amber-700', 'In Progress': 'bg-blue-100 text-blue-700', Completed: 'bg-emerald-100 text-emerald-700' };
  return <span className={`rounded px-2 py-1 text-xs font-semibold ${colors[value] || 'bg-slate-100'}`}>{value}</span>;
}

export function PriorityBadge({ value }) {
  const colors = { Low: 'bg-slate-100 text-slate-700', Medium: 'bg-violet-100 text-violet-700', High: 'bg-rose-100 text-rose-700' };
  return <span className={`rounded px-2 py-1 text-xs font-semibold ${colors[value] || 'bg-slate-100'}`}>{value}</span>;
}
