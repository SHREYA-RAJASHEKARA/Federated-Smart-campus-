import { useEffect, useState } from 'react';

const storageKey = 'smart-campus-interventions';

const Faculty = () => {
  const initialInterventions = [
    { id: 1, student: 'Asha R.', action: 'Schedule mentoring', status: 'Open' },
    { id: 2, student: 'Kiran S.', action: 'Boost attendance', status: 'In Review' }
  ];

  const [interventions, setInterventions] = useState(() => {
    if (typeof window === 'undefined') return initialInterventions;
    const saved = window.localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : initialInterventions;
  });
  const [form, setForm] = useState({ id: null as number | null, student: '', action: '', status: 'Open' });

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(interventions));
  }, [interventions]);

  const resetForm = () => setForm({ id: null, student: '', action: '', status: 'Open' });

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.student.trim() || !form.action.trim()) return;

    if (form.id) {
      setInterventions((current) => current.map((item) => (item.id === form.id ? { ...item, student: form.student.trim(), action: form.action.trim(), status: form.status } : item)));
    } else {
      setInterventions((current) => [...current, { id: Date.now(), student: form.student.trim(), action: form.action.trim(), status: form.status }]);
    }

    resetForm();
  };

  return (
    <div className="page">
      <section className="section">
        <h1 className="section-title">Faculty Dashboard</h1>
        <p className="section-intro">Focus on academic performance, intervention, and local AI training insights.</p>
        <div className="feature-grid">
          <article className="feature-card">
            <h3>Students at Risk</h3>
            <p>Identify low attendance, weak marks, and declining trends before they impact placement readiness.</p>
          </article>
          <article className="feature-card">
            <h3>Attendance & Marks</h3>
            <p>Update attendance, manage internal assessment, and analyze subject-level performance.</p>
          </article>
          <article className="feature-card">
            <h3>Local Model Status</h3>
            <p>Track training progress, local accuracy, and model readiness for federated rounds.</p>
          </article>
          <article className="feature-card">
            <h3>Interventions</h3>
            <p>Recommend remedial actions, mentoring plans, and targeted support for weak students.</p>
          </article>
        </div>
      </section>

      <section className="section panel-split">
        <div className="panel crud-shell">
          <h3>Intervention Manager</h3>
          <p className="section-intro">Create and update faculty-led academic interventions.</p>
          <form className="crud-form" onSubmit={handleSubmit}>
            <input value={form.student} onChange={(event) => setForm((current) => ({ ...current, student: event.target.value }))} placeholder="Student name" />
            <input value={form.action} onChange={(event) => setForm((current) => ({ ...current, action: event.target.value }))} placeholder="Intervention action" />
            <select value={form.status} onChange={(event) => setForm((current) => ({ ...current, status: event.target.value }))}>
              <option value="Open">Open</option>
              <option value="In Review">In Review</option>
              <option value="Resolved">Resolved</option>
            </select>
            <button type="submit">{form.id ? 'Update' : 'Add'} </button>
            {form.id ? <button type="button" className="btn-secondary" onClick={resetForm}>Cancel</button> : null}
          </form>
          <div className="crud-list">
            {interventions.map((entry) => (
              <div key={entry.id} className="crud-item">
                <div>
                  <div className="crud-title">{entry.student}</div>
                  <div className="crud-meta"><span className="status-pill">{entry.status}</span><span>{entry.action}</span></div>
                </div>
                <div className="crud-actions">
                  <button type="button" onClick={() => setForm({ id: entry.id, student: entry.student, action: entry.action, status: entry.status })}>Edit</button>
                  <button type="button" className="danger" onClick={() => setInterventions((current) => current.filter((item) => item.id !== entry.id))}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <h3>Operational Insight</h3>
          <p>Faculty interventions can be tracked as work items and attached to student support programs in real time.</p>
          <div className="page-nav-list" style={{ marginTop: '0.8rem' }}>
            <a className="btn btn-primary" href="/dashboard">Open Operations</a>
            <a className="btn btn-secondary" href="/analytics">Open Analytics</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Faculty;
