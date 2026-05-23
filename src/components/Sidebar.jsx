import { NavLink } from 'react-router-dom';

function Sidebar({ links }) {
  return (
    <aside className="w-64 bg-slate-900 p-4 text-white">
      {links.map((link) => (
        <NavLink key={link.to} to={link.to} className="mb-1 block rounded px-3 py-2 hover:bg-slate-700">
          {link.label}
        </NavLink>
      ))}
    </aside>
  );
}

export default Sidebar;
