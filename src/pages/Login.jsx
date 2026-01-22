import { useState } from 'react';
import api from '../services/api';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault(); // Prevent page refresh on form submit

    try {
      const res = await api.post('/auth/login', {
        email,
        password,
      });

      // Save token and role to localStorage
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.role);

      // Redirect to dashboard after successful login
      window.location.href = '/dashboard';
    } catch (err) {
      // Handle error and display message if login fails
      setError('Invalid email or password');
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h2>Factory System Login</h2>
        <p className="subtitle">Industrial Production Monitoring</p>

        {error && <p className="error">{error}</p>}

        {/* Login Form */}
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>
        </form>

      </div>
    </div>
  );
}
