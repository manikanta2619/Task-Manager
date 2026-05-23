import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 p-4">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-slate-600">Page not found</p>
      <Link to="/dashboard" className="rounded bg-slate-900 px-4 py-2 text-white">Go to dashboard</Link>
    </div>
  );
}

export default NotFoundPage;
