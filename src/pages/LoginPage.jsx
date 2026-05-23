import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import useAuth from '../hooks/useAuth';
import { ErrorMessage } from '../components/UI';

function LoginPage() {
  const { login, loading, error } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!/\S+@\S+\.\S+/.test(email)) return toast.error('Enter a valid email');
    if (!password.trim()) return toast.error('Password is required');
    try {
      const user = await login(email, password);
      toast.success('Logged in successfully');
      navigate(user.role === 'admin' ? '/dashboard' : '/tasks');
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form className="w-full max-w-md rounded bg-white p-6 shadow" onSubmit={handleSubmit}>
        <h1 className="mb-4 text-2xl font-semibold">Login</h1>
        <ErrorMessage message={error} />
        <div className="mt-3">
          <label className="text-sm">Email</label>
          <input className="mt-1 w-full rounded border p-2" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="mt-3">
          <label className="text-sm">Password</label>
          <input className="mt-1 w-full rounded border p-2" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button className="mt-5 w-full rounded bg-slate-900 px-4 py-2 text-white" disabled={loading}>{loading ? 'Signing in...' : 'Login'}</button>
      </form>
    </div>
  );
}

export default LoginPage;
