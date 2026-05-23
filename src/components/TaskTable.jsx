import StatusBadge from './StatusBadge';
import PriorityBadge from './PriorityBadge';

function TaskTable({ tasks }) {
  return (
    <div className="overflow-auto rounded bg-white p-4 shadow">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left">
            <th>Title</th><th>Assignee</th><th>Status</th><th>Priority</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task._id} className="border-t">
              <td className="py-2">{task.title}</td>
              <td>{task.assignedTo?.name || '-'}</td>
              <td><StatusBadge value={task.status} /></td>
              <td><PriorityBadge value={task.priority} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TaskTable;
