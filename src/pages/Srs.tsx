import { Link } from 'react-router-dom';

const Srs = () => {
  const objectives = [
    'Predict placement readiness while preserving student privacy.',
    'Help faculty identify at-risk students and academic weaknesses.',
    'Support placement officers with company and interview workflows.',
    'Provide university-wide analytics and federated model monitoring.'
  ];

  const roles = ['Super Admin', 'University Admin', 'Department Admin', 'Placement Officer', 'Faculty', 'Student'];

  const modules = [
    { title: 'Authentication', to: '/login' },
    { title: 'Student Dashboard', to: '/student' },
    { title: 'Faculty Workflow', to: '/faculty' },
    { title: 'Placement Cell', to: '/placement' },
    { title: 'Federated AI', to: '/federated' },
    { title: 'Admin Console', to: '/admin-board' }
  ];

  const roadmap = ['Foundation and architecture', 'Core platform and role modules', 'Placement system', 'AI features and resume analysis', 'Federated learning and monitoring', 'Reporting and production readiness'];

  return (
    <div className="page">
      <section className="section">
        <div className="section-heading-row">
          <div>
            <h1 className="section-title">Blueprint & Module Guide</h1>
            <p className="section-intro">Navigate the product by objectives, roles, and modules.</p>
          </div>
          <div className="page-nav-list">
            <Link className="btn btn-primary" to="/architecture">Architecture</Link>
            <Link className="btn btn-secondary" to="/dashboard">Dashboard</Link>
          </div>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <h3>Project Vision</h3>
            <p>Create a campus platform that connects operations, insights, and AI workflows in one flow.</p>
          </article>
          <article className="feature-card">
            <h3>Business Objectives</h3>
            <ul className="feature-list">
              {objectives.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        </div>
      </section>

      <section className="section panel-split">
        <div className="panel">
          <h3>User Roles</h3>
          <ul className="feature-list">
            {roles.map((role) => <li key={role}>{role}</li>)}
          </ul>
        </div>
        <div className="card">
          <h3>Go to a module</h3>
          <div className="page-nav-list">
            {modules.map((module) => (
              <Link key={module.title} className="btn btn-secondary" to={module.to}>
                {module.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <h3>Development Roadmap</h3>
        <div className="feature-grid">
          {roadmap.map((step) => (
            <article key={step} className="feature-card">
              <p>{step}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Srs;
