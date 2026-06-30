import { useEffect, useState } from 'react';

type RecordBundle = {
  students: Array<{ id: number; name: string; email: string; department: string; status: string; score: string }>;
  departments: Array<{ id: number; name: string; head: string }>;
  drives: Array<{ id: number; company: string; role: string; status: string }>;
  interventions: Array<{ id: number; student: string; action: string; status: string }>;
};

const STORAGE_KEYS = {
  students: 'smart-campus-students',
  departments: 'smart-campus-departments',
  drives: 'smart-campus-drives',
  interventions: 'smart-campus-interventions'
};

const Database = () => {
  const [bundle, setBundle] = useState<RecordBundle>({
    students: [],
    departments: [],
    drives: [],
    interventions: []
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const students = JSON.parse(window.localStorage.getItem(STORAGE_KEYS.students) || '[]');
    const departments = JSON.parse(window.localStorage.getItem(STORAGE_KEYS.departments) || '[]');
    const drives = JSON.parse(window.localStorage.getItem(STORAGE_KEYS.drives) || '[]');
    const interventions = JSON.parse(window.localStorage.getItem(STORAGE_KEYS.interventions) || '[]');
    setBundle({ students, departments, drives, interventions });
  }, []);

  const refresh = () => {
    if (typeof window === 'undefined') return;
    const students = JSON.parse(window.localStorage.getItem(STORAGE_KEYS.students) || '[]');
    const departments = JSON.parse(window.localStorage.getItem(STORAGE_KEYS.departments) || '[]');
    const drives = JSON.parse(window.localStorage.getItem(STORAGE_KEYS.drives) || '[]');
    const interventions = JSON.parse(window.localStorage.getItem(STORAGE_KEYS.interventions) || '[]');
    setBundle({ students, departments, drives, interventions });
  };

  return (
    <div className="page">
      <section className="section">
        <div className="section-heading-row">
          <div>
            <h1 className="section-title">Persistent Database Layer</h1>
            <p className="section-intro">This view shows the records stored in the app’s local data layer for students, admin departments, placements, and faculty interventions.</p>
          </div>
          <button className="btn btn-primary" type="button" onClick={refresh}>Refresh Data</button>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <h3>Students</h3>
            <div className="big-number">{bundle.students.length}</div>
            <p>Stored student records and placement metadata.</p>
          </article>
          <article className="feature-card">
            <h3>Departments</h3>
            <div className="big-number">{bundle.departments.length}</div>
            <p>Academic departments managed by administration.</p>
          </article>
          <article className="feature-card">
            <h3>Placement Drives</h3>
            <div className="big-number">{bundle.drives.length}</div>
            <p>Active and completed hiring campaigns.</p>
          </article>
          <article className="feature-card">
            <h3>Interventions</h3>
            <div className="big-number">{bundle.interventions.length}</div>
            <p>Faculty-led academic support actions.</p>
          </article>
        </div>
      </section>

      <section className="section advanced-grid">
        <div className="card">
          <h3>Student records</h3>
          <div className="database-list">
            {bundle.students.map((student) => (
              <div key={student.id} className="database-item">
                <strong>{student.name}</strong>
                <span>{student.email}</span>
                <span>{student.department} • {student.status}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <h3>Department and placement data</h3>
          <div className="database-list">
            {bundle.departments.map((department) => (
              <div key={department.id} className="database-item">
                <strong>{department.name}</strong>
                <span>Head: {department.head}</span>
              </div>
            ))}
            {bundle.drives.map((drive) => (
              <div key={drive.id} className="database-item">
                <strong>{drive.company}</strong>
                <span>{drive.role} • {drive.status}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Database;
