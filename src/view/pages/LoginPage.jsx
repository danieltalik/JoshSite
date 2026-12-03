import { useState } from 'react';
import { useLoginController } from '../../controller/LoginController.js';

export default function LoginPage() {
  const { logIn } = useLoginController();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (!(await logIn(username, password))) setError('Invalid username or password.');
    } catch {
      setError('Login is unavailable right now.');
    }
  };

  return (
    <form className="login-form" onSubmit={onSubmit}>
      <input aria-label="Username" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" required />
      <input aria-label="Password" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
      <button className="btn btn-outline" type="submit">
        Login
      </button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}
