import React, { useState } from 'react';

const LoginPage = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({
    email: 'demo@knovista.io',
    password: 'password123'
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setCredentials((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onLogin({
      name: 'Alex Morgan',
      role: 'Operations Manager',
      email: credentials.email
    });
  };

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <p className="eyebrow">Mock authentication</p>
        <h1>Welcome back</h1>
        <p className="muted">Use the demo credentials to explore the responsive frontend UI.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="field">
            <span>Email</span>
            <input
              type="email"
              name="email"
              value={credentials.email}
              onChange={handleChange}
              placeholder="you@company.com"
              required
            />
          </label>

          <label className="field">
            <span>Password</span>
            <input
              type="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
            />
          </label>

          <button type="submit" className="primary-button">Continue to dashboard</button>
        </form>

        <div className="helper-box">
          <p><strong>Demo user:</strong> demo@knovista.io</p>
          <p><strong>Password:</strong> password123</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
