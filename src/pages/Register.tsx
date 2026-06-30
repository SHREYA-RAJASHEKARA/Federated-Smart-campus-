import { useState, type FormEvent } from 'react';
import { Link, Navigate } from 'react-router-dom';

type RegisterProps = {
  onRegister: (payload: { fullName: string; username: string; password: string; role: string }) => void;
  registerMessage: string;
  setRegisterMessage: (message: string) => void;
  auth: { username: string; role: string; route: string; displayName: string } | null;
};

const Register = ({ onRegister, registerMessage, setRegisterMessage, auth }: RegisterProps) => {
  const [form, setForm] = useState({ fullName: '', username: '', password: '', confirmPassword: '', role: 'student' });

  if (auth) {
    return <Navigate to={auth.route} replace />;
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!form.fullName.trim() || !form.username.trim() || !form.password.trim()) {
      setRegisterMessage('Please fill out all fields.');
      return;
    }
    if (form.password.length < 6) {
      setRegisterMessage('Password must be at least 6 characters.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setRegisterMessage('Passwords do not match.');
      return;
    }

    onRegister({ fullName: form.fullName.trim(), username: form.username.trim(), password: form.password, role: form.role });
  };

  return (
    <div className="page auth-page">
      <section className="auth-card">
        <h1 className="section-title">Create your campus account</h1>
        <p className="section-intro">Register as a student, faculty member, placement officer, or administrator.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Full Name
            <input value={form.fullName} onChange={(event) => setForm((current) => ({ ...current, fullName: event.target.value }))} placeholder="Enter full name" />
          </label>
          <label>
            Username
            <input value={form.username} onChange={(event) => setForm((current) => ({ ...current, username: event.target.value }))} placeholder="Choose username" />
          </label>
          <label>
            Password
            <input type="password" value={form.password} onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))} placeholder="Create password" />
          </label>
          <label>
            Confirm Password
            <input type="password" value={form.confirmPassword} onChange={(event) => setForm((current) => ({ ...current, confirmPassword: event.target.value }))} placeholder="Re-enter password" />
          </label>
          <label>
            Role
            <select value={form.role} onChange={(event) => setForm((current) => ({ ...current, role: event.target.value }))}>
              <option value="student">Student</option>
              <option value="faculty">Faculty</option>
              <option value="placement">Placement</option>
              <option value="admin">Admin</option>
            </select>
          </label>
          <button type="submit">Register</button>
          {registerMessage ? <p className="auth-error">{registerMessage}</p> : null}
        </form>

        <p className="auth-link-row">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </section>
    </div>
  );
};

export default Register;
