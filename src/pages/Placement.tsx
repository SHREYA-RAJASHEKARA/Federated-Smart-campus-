import { useEffect, useState } from 'react';

const storageKey = 'smart-campus-drives';

const Placement = () => {
  const initialDrives = [
    { id: 1, company: 'Microsoft', role: 'Software Engineer', status: 'Open' },
    { id: 2, company: 'Oracle', role: 'Data Analyst', status: 'Interviewing' }
  ];

  const [drives, setDrives] = useState(() => {
    if (typeof window === 'undefined') return initialDrives;
    const saved = window.localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : initialDrives;
  });
  const [form, setForm] = useState({ id: null as number | null, company: '', role: '', status: 'Open' });

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(drives));
  }, [drives]);

  const resetForm = () => setForm({ id: null, company: '', role: '', status: 'Open' });

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.company.trim() || !form.role.trim()) return;

    if (form.id) {
      setDrives((current) => current.map((drive) => (drive.id === form.id ? { ...drive, company: form.company.trim(), role: form.role.trim(), status: form.status } : drive)));
    } else {
      setDrives((current) => [...current, { id: Date.now(), company: form.company.trim(), role: form.role.trim(), status: form.status }]);
    }

    resetForm();
  };

  return (
    <div className="page">
      <section className="section">
        <h1 className="section-title">Placement Cell Dashboard</h1>
        <p className="section-intro">Manage drives, eligibility, screenings, interviews, offers, and recruitment analytics.</p>
        <div className="feature-grid">
          <article className="feature-card">
            <h3>Placement Drives</h3>
            <p>Create new drives, define eligibility rules, and manage company onboarding workflows.</p>
          </article>
          <article className="feature-card">
            <h3>Eligible Students</h3>
            <p>Filter students by CGPA, skills, attendance, and placement readiness scores.</p>
          </article>
          <article className="feature-card">
            <h3>Interviews & Offers</h3>
            <p>Track shortlisting, interview rounds, and offer acceptance rates.</p>
          </article>
          <article className="feature-card">
            <h3>Talent Analytics</h3>
            <p>Review company-wise selection statistics, salary distribution, and recruiter feedback.</p>
          </article>
        </div>
      </section>

      <section className="section panel-split">
        <div className="panel crud-shell">
          <h3>Drive Operations</h3>
          <p className="section-intro">Create and manage placement drives with status updates.</p>
          <form className="crud-form" onSubmit={handleSubmit}>
            <input value={form.company} onChange={(event) => setForm((current) => ({ ...current, company: event.target.value }))} placeholder="Company" />
            <input value={form.role} onChange={(event) => setForm((current) => ({ ...current, role: event.target.value }))} placeholder="Role" />
            <select value={form.status} onChange={(event) => setForm((current) => ({ ...current, status: event.target.value }))}>
              <option value="Open">Open</option>
              <option value="Interviewing">Interviewing</option>
              <option value="Closed">Closed</option>
            </select>
            <button type="submit">{form.id ? 'Update' : 'Add'} </button>
            {form.id ? <button type="button" className="btn-secondary" onClick={resetForm}>Cancel</button> : null}
          </form>
          <div className="crud-list">
            {drives.map((drive) => (
              <div key={drive.id} className="crud-item">
                <div>
                  <div className="crud-title">{drive.company} — {drive.role}</div>
                  <div className="crud-meta"><span className="status-pill">{drive.status}</span><span>Recruitment workflow</span></div>
                </div>
                <div className="crud-actions">
                  <button type="button" onClick={() => setForm({ id: drive.id, company: drive.company, role: drive.role, status: drive.status })}>Edit</button>
                  <button type="button" className="danger" onClick={() => setDrives((current) => current.filter((item) => item.id !== drive.id))}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <h3>Recruiter workflow</h3>
          <p>Placement officers can manage drive lifecycle, application status, and company expectations from a single module.</p>
        </div>
      </section>
    </div>
  );
};

export default Placement;
