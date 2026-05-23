import StatusBadge from './StatusBadge';
import PriorityBadge from './PriorityBadge';

function TaskCard({ task, children }) {
  return (
    <div className="rounded bg-white p-4 shadow">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-semibold">{task.title}</h3>
        <div className="flex gap-2">
          <StatusBadge value={task.status} />
          <PriorityBadge value={task.priority} />
        </div>
      </div>
      <p className="mt-2 text-sm text-slate-600">{task.description}</p>
      {children}
    </div>
  );
}

export default TaskCard;
