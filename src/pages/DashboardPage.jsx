import { useEffect, useMemo } from 'react';
import useTasks from '../hooks/useTasks';
import useAuth from '../hooks/useAuth';
import { LoadingSpinner, EmptyState } from '../components/UI';

function DashboardPage() {
  const { tasks, loading, loadTasks } = useTasks();
  const { user } = useAuth();

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const stats = useMemo(() => ({
    total: tasks.length,
    pending: tasks.filter((t) => t.status === 'Pending').length,
    progress: tasks.filter((t) => t.status === 'In Progress').length,
    completed: tasks.filter((t) => t.status === 'Completed').length,
    high: tasks.filter((t) => t.priority === 'High').length,
  }), [tasks]);

  if (loading) return <LoadingSpinner />;
  if (!tasks.length) return <EmptyState text="No tasks to show yet." />;

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">{user.role === 'admin' ? 'Admin Dashboard' : 'My Dashboard'}</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {Object.entries(stats).map(([k, v]) => (
          <div key={k} className="rounded bg-white p-4 shadow">
            <p className="text-sm capitalize text-slate-500">{k}</p>
            <p className="text-2xl font-bold">{v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DashboardPage;
