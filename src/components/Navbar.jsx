import { Link } from 'react-router-dom';

function Navbar({ user, onLogout }) {
  return (
    <header className="flex items-center justify-between border-b bg-white p-4">
      <Link to="/dashboard" className="font-semibold">Task Manager</Link>
      <div className="flex items-center gap-3">
        <span className="text-sm">{user?.name}</span>
        <button className="rounded bg-red-500 px-3 py-1 text-white" onClick={onLogout}>Logout</button>
      </div>
    </header>
  );
}

export default Navbar;
