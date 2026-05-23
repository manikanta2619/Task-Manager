import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import useAuth from '../hooks/useAuth';

function AppShell() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const links = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/tasks', label: 'Tasks' },
    ...(user?.role === 'admin' ? [{ to: '/users', label: 'Users' }] : []),
  ];

  return (
    <div className="flex min-h-screen">
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 text-white p-4 ${open ? 'block' : 'hidden'} md:block`}>
        <h1 className="text-lg font-bold mb-5">Task Manager</h1>
        <nav className="space-y-2">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className="block rounded px-3 py-2 hover:bg-slate-700" onClick={() => setOpen(false)}>
              {link.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="flex-1 md:ml-64">
        <header className="flex items-center justify-between border-b bg-white p-4">
          <button className="md:hidden rounded border px-3 py-1" onClick={() => setOpen((prev) => !prev)}>Menu</button>
          <div className="text-sm">
            {user?.name} <span className="rounded bg-slate-200 px-2 py-1 ml-2">{user?.role}</span>
          </div>
          <button className="rounded bg-red-500 px-3 py-1 text-white" onClick={handleLogout}>Logout</button>
        </header>
        <main className="p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AppShell;
