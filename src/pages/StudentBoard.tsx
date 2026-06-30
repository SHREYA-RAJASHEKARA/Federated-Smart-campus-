import { useEffect, useState, type FormEvent } from 'react';

type StudentRecord = {
  id: number;
  name: string;
  email: string;
  department: string;
  status: string;
  score: string;
};

const STORAGE_KEY = 'smart-campus-students';

const StudentBoard = () => {
  const widgets = [
    { title: 'Placement Readiness', value: '92%', detail: 'Strong match for target roles' },
    { title: 'Resume ATS Score', value: '84', detail: 'Improved keyword alignment' },
    { title: 'Coding Score', value: '88', detail: 'High problem solving performance' },
    { title: 'Communication Score', value: '90', detail: 'Excellent interview readiness' }
  ];

  const nextActions = [
    'Complete cloud certification',
    'Upload updated project portfolio',
    'Prepare for next recruiter call'
  ];

  const initialStudents: StudentRecord[] = [
    { id: 1, name: 'Asha Rao', email: 'asha@example.com', department: 'Computer Science', status: 'Placed', score: '91' },
    { id: 2, name: 'Rahul Menon', email: 'rahul@example.com', department: 'Information Science', status: 'Interviewing', score: '86' }
  ];

  const [students, setStudents] = useState<StudentRecord[]>(() => {
    if (typeof window === 'undefined') return initialStudents;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : initialStudents;
    } catch {
      return initialStudents;
    }
  });

  const [form, setForm] = useState({ id: null as number | null, name: '', email: '', department: 'Computer Science', status: 'Active', score: '82' });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  const resetForm = () => setForm({ id: null, name: '', email: '', department: 'Computer Science', status: 'Active', score: '82' });

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim()) return;

    if (form.id) {
      setStudents((current) => current.map((student) => (student.id === form.id ? { ...student, name: form.name.trim(), email: form.email.trim(), department: form.department, status: form.status, score: form.score } : student)));
    } else {
      setStudents((current) => [...current, { id: Date.now(), name: form.name.trim(), email: form.email.trim(), department: form.department, status: form.status, score: form.score }]);
    }

    resetForm();
  };

  const handleEdit = (student: StudentRecord) => {
    setForm({ id: student.id, name: student.name, email: student.email, department: student.department, status: student.status, score: student.score });
  };

  const handleDelete = (id: number) => {
    setStudents((current) => current.filter((student) => student.id !== id));
    if (form.id === id) resetForm();
  };

  return (
    <div className="page">
      <section className="section">
        <h1 className="section-title">Student Dashboard</h1>
        <p className="section-intro">Track academic progress, placement readiness, and personalized career growth.</p>
        <div className="feature-grid">
          {widgets.map((widget) => (
            <article key={widget.title} className="feature-card">
              <h3>{widget.title}</h3>
              <div className="big-number">{widget.value}</div>
              <p>{widget.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section panel-split">
        <div className="panel crud-shell">
          <h3>Student Records</h3>
          <p className="section-intro">Add, update, and remove student details directly from this module.</p>
          <form className="crud-form student-form" onSubmit={handleSubmit}>
            <input value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} placeholder="Student name" />
            <input value={form.email} onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))} placeholder="Email" />
            <select value={form.department} onChange={(event) => setForm((current) => ({ ...current, department: event.target.value }))}>
              <option value="Computer Science">Computer Science</option>
              <option value="Information Science">Information Science</option>
              <option value="Electronics">Electronics</option>
              <option value="Mechanical">Mechanical</option>
            </select>
            <select value={form.status} onChange={(event) => setForm((current) => ({ ...current, status: event.target.value }))}>
              <option value="Active">Active</option>
              <option value="Interviewing">Interviewing</option>
              <option value="Placed">Placed</option>
            </select>
            <input value={form.score} onChange={(event) => setForm((current) => ({ ...current, score: event.target.value }))} placeholder="Placement score" />
            <div className="student-form-actions">
              <button type="submit">{form.id ? 'Update Student' : 'Add Student'}</button>
              {form.id ? <button type="button" className="btn-secondary" onClick={resetForm}>Cancel</button> : null}
            </div>
          </form>

          <div className="student-grid">
            {students.length === 0 ? <div className="empty-state">No student records yet.</div> : students.map((student) => (
              <article key={student.id} className="student-card">
                <div>
                  <h4>{student.name}</h4>
                  <p>{student.email}</p>
                  <div className="crud-meta">
                    <span className="status-pill">{student.department}</span>
                    <span className="status-pill">{student.status}</span>
                  </div>
                </div>
                <div className="student-card-footer">
                  <strong>{student.score}%</strong>
                  <div className="crud-actions">
                    <button type="button" onClick={() => handleEdit(student)}>Edit</button>
                    <button type="button" className="danger" onClick={() => handleDelete(student.id)}>Delete</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="card">
          <h3>Career advisor</h3>
          <p>Suggested roadmap: strengthen system design, complete cloud certifications, and prepare for full-stack and data roles.</p>
          <ul className="feature-list">
            {nextActions.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default StudentBoard;
