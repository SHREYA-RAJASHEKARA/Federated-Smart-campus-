import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';

type LoginProps = {
  onLogin: (username: string, password: string) => void;
  loginError: string;
  setLoginError: (message: string) => void;
  auth: { username: string; role: string; route: string; displayName: string } | null;
};

const Login = ({ onLogin, loginError, setLoginError, auth }: LoginProps) => {
  const [form, setForm] = useState({ username: '', password: '' });

  if (auth) {
    return <Navigate to={auth.route} replace />;
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.username.trim() || !form.password.trim()) {
      setLoginError('Please enter both username and password.');
      return;
    }
    onLogin(form.username, form.password);
  };

  return (
    <div className="page auth-page">
      <section className="auth-card">
        <h1 className="section-title">Sign in to the Smart Campus Platform</h1>
        <p className="section-intro">Use your role-based credentials to access the right enterprise module.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Username
            <input value={form.username} onChange={(event) => setForm((current) => ({ ...current, username: event.target.value }))} placeholder="student or admin" />
          </label>
          <label>
            Password
            <input type="password" value={form.password} onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))} placeholder="Enter password" />
          </label>
          <button type="submit">Login</button>
          {loginError ? <p className="auth-error">{loginError}</p> : null}
        </form>

        <div className="credential-box">
          <strong>Demo credentials</strong>
          <ul>
            <li>student / student123</li>
            <li>faculty / faculty123</li>
            <li>placement / placement123</li>
            <li>admin / admin123</li>
          </ul>
        </div>

        <p className="auth-link-row">
          <Link to="/register">Create account</Link>
          <span>•</span>
          <Link to="/forgot-password">Forgot password</Link>
        </p>

        <div className="auth-grid">
          <div className="feature-card">
            <h3>Student</h3>
            <p>Placement readiness, career guidance, resume insights, and skill recommendations.</p>
          </div>
          <div className="feature-card">
            <h3>Faculty</h3>
            <p>Attendance, marks, risk analysis, and local model training visibility.</p>
          </div>
          <div className="feature-card">
            <h3>Placement Officer</h3>
            <p>Drive setup, eligibility filters, interviews, offers, and hiring analytics.</p>
          </div>
          <div className="feature-card">
            <h3>Admin</h3>
            <p>Department oversight, reports, federated learning monitoring, and system governance.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Login;
