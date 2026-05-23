import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import useAuth from '../hooks/useAuth';
import useTasks from '../hooks/useTasks';
import { LoadingSpinner, EmptyState, ErrorMessage, PriorityBadge, StatusBadge } from '../components/UI';
import { userApi } from '../api/services';

const initialForm = { title: '', description: '', assignedTo: '', priority: 'Medium', status: 'Pending', dueDate: '' };

function TasksPage() {
  const { user } = useAuth();
  const { tasks, loading, error, loadTasks, createTask, updateTask, deleteTask } = useTasks();
  const [filters, setFilters] = useState({ status: '', priority: '', assignee: '' });
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(initialForm);

  useEffect(() => { loadTasks(); }, [loadTasks]);
  useEffect(() => { if (user.role === 'admin') userApi.list().then((r) => setUsers(r.data)).catch(() => {}); }, [user.role]);

  const filteredTasks = useMemo(() => tasks.filter((task) => {
    if (filters.status && task.status !== filters.status) return false;
    if (filters.priority && task.priority !== filters.priority) return false;
    if (filters.assignee && task.assignedTo?._id !== filters.assignee) return false;
    return true;
  }), [tasks, filters]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.title || !form.description || !form.assignedTo) return toast.error('Fill all required fields');
    await createTask(form); setForm(initialForm); toast.success('Task created');
  };

  const handleUserUpdate = async (task, status, progressNote) => {
    await updateTask(task._id, { status, progressNote });
    toast.success('Task updated');
  };

  const handleDelete = async (id) => { await deleteTask(id); toast.success('Task deleted'); };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Tasks</h2>
      <ErrorMessage message={error} />

      {user.role === 'admin' && (
        <form onSubmit={handleCreate} className="grid gap-2 rounded bg-white p-4 shadow md:grid-cols-3">
          <input className="rounded border p-2" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <input className="rounded border p-2" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <select className="rounded border p-2" value={form.assignedTo} onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}>
            <option value="">Assign user</option>{users.filter((u) => u.role === 'user').map((u) => <option key={u._id} value={u._id}>{u.name}</option>)}
          </select>
          <select className="rounded border p-2" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}><option>Low</option><option>Medium</option><option>High</option></select>
          <input className="rounded border p-2" type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
          <button className="rounded bg-slate-900 px-4 py-2 text-white">Create Task</button>
        </form>
      )}

      <div className="grid gap-2 rounded bg-white p-4 shadow md:grid-cols-3">
        <select className="rounded border p-2" onChange={(e) => setFilters({ ...filters, status: e.target.value })}><option value="">All Statuses</option><option>Pending</option><option>In Progress</option><option>Completed</option></select>
        <select className="rounded border p-2" onChange={(e) => setFilters({ ...filters, priority: e.target.value })}><option value="">All Priorities</option><option>Low</option><option>Medium</option><option>High</option></select>
        {user.role === 'admin' && <select className="rounded border p-2" onChange={(e) => setFilters({ ...filters, assignee: e.target.value })}><option value="">All Assignees</option>{users.map((u) => <option key={u._id} value={u._id}>{u.name}</option>)}</select>}
      </div>

      {!filteredTasks.length ? <EmptyState text="No tasks match selected filters." /> : (
        <div className="grid gap-3">
          {filteredTasks.map((task) => (
            <div key={task._id} className="rounded bg-white p-4 shadow">
              <div className="flex flex-wrap items-center gap-2 justify-between">
                <h3 className="font-semibold">{task.title}</h3>
                <div className="flex gap-2"><StatusBadge value={task.status} /><PriorityBadge value={task.priority} /></div>
              </div>
              <p className="mt-2 text-sm text-slate-600">{task.description}</p>
              <p className="mt-1 text-xs text-slate-500">Assignee: {task.assignedTo?.name || 'N/A'}</p>
              {user.role === 'user' ? (
                <UserEditor task={task} onSave={handleUserUpdate} />
              ) : (
                <button className="mt-3 rounded bg-red-500 px-3 py-1 text-white" onClick={() => handleDelete(task._id)}>Delete</button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function UserEditor({ task, onSave }) {
  const [status, setStatus] = useState(task.status);
  const [progressNote, setProgressNote] = useState(task.progressNote || '');
  return (
    <div className="mt-3 space-y-2">
      <select className="rounded border p-2" value={status} onChange={(e) => setStatus(e.target.value)}>
        <option>Pending</option><option>In Progress</option><option>Completed</option>
      </select>
      <textarea className="w-full rounded border p-2" rows={2} value={progressNote} onChange={(e) => setProgressNote(e.target.value)} placeholder="Progress note" />
      <button className="rounded bg-slate-900 px-3 py-1 text-white" onClick={() => onSave(task, status, progressNote)}>Save Update</button>
    </div>
  );
}

export default TasksPage;
