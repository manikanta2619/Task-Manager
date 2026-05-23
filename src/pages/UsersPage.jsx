import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { userApi } from '../api/services';
import { ErrorMessage, LoadingSpinner, EmptyState } from '../components/UI';

const initialForm = { name: '', email: '', password: '', role: 'user' };

function UsersPage() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadUsers = async () => {
    try {
      setLoading(true);
      const { data } = await userApi.list();
      setUsers(data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadUsers();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) return toast.error('All fields are required');
    await userApi.create(form);
    setForm(initialForm);
    toast.success('User created');
    loadUsers();
  };

  const handleDelete = async (id) => {
    await userApi.remove(id);
    toast.success('User removed');
    loadUsers();
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Users</h2>
      <ErrorMessage message={error} />
      <form onSubmit={handleCreate} className="grid gap-2 rounded bg-white p-4 shadow md:grid-cols-4">
        <input className="rounded border p-2" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="rounded border p-2" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="rounded border p-2" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <select className="rounded border p-2" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}><option value="user">User</option><option value="admin">Admin</option></select>
        <button className="rounded bg-slate-900 px-4 py-2 text-white md:col-span-4">Create User</button>
      </form>

      {!users.length ? <EmptyState text="No users found." /> : (
        <div className="overflow-auto rounded bg-white p-4 shadow">
          <table className="w-full text-sm">
            <thead><tr className="text-left"><th>Name</th><th>Email</th><th>Role</th><th>Tasks</th><th /></tr></thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-t">
                  <td className="py-2">{u.name}</td><td>{u.email}</td><td>{u.role}</td><td>{u.taskCount || 0}</td>
                  <td><button className="rounded bg-red-500 px-3 py-1 text-white" onClick={() => handleDelete(u._id)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default UsersPage;
