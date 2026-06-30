import { useState, type FormEvent } from 'react';
import { Link, Navigate } from 'react-router-dom';

type ForgotPasswordProps = {
  onReset: (username: string) => void;
  resetMessage: string;
  auth: { username: string; role: string; route: string; displayName: string } | null;
};

const ForgotPassword = ({ onReset, resetMessage, auth }: ForgotPasswordProps) => {
  const [username, setUsername] = useState('');

  if (auth) {
    return <Navigate to={auth.route} replace />;
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!username.trim()) return;
    onReset(username.trim().toLowerCase());
  };

  return (
    <div className="page auth-page">
      <section className="auth-card">
        <h1 className="section-title">Reset your password</h1>
        <p className="section-intro">Enter your username and we will simulate a password reset message for the demo.</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Username
            <input value={username} onChange={(event) => setUsername(event.target.value)} placeholder="student or admin" />
          </label>
          <button type="submit">Send reset link</button>
          {resetMessage ? <p className="auth-error">{resetMessage}</p> : null}
        </form>
        <p className="auth-link-row">
          Back to <Link to="/login">login</Link>
        </p>
      </section>
    </div>
  );
};

export default ForgotPassword;
