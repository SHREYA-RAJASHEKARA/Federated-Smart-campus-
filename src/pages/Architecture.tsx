import { Link } from 'react-router-dom';

const Architecture = () => {
  const layers = [
    { title: 'Client', detail: 'React screens for login, dashboards, and role-specific workflows.', to: '/dashboard' },
    { title: 'API', detail: 'Requests are routed, validated, and handled by the platform services.', to: '/student' },
    { title: 'Data', detail: 'Persistent records for students, departments, placements, and interventions.', to: '/database' },
    { title: 'AI', detail: 'Prediction and recommendation services power the experience.', to: '/federated' }
  ];

  const flow = [
    'Sign in and land on the correct role-based module.',
    'Open a dashboard or workflow from the main navigation.',
    'Update records, review analytics, or trigger AI-backed actions.',
    'Move to the next module without leaving the platform flow.'
  ];

  return (
    <div className="page">
      <section className="section">
        <div className="section-heading-row">
          <div>
            <h1 className="section-title">Platform Architecture</h1>
            <p className="section-intro">Use this page as a navigation map through the system layers.</p>
          </div>
          <div className="page-nav-list">
            <Link className="btn btn-secondary" to="/dashboard">Dashboard</Link>
            <Link className="btn btn-secondary" to="/srs">Blueprint</Link>
          </div>
        </div>

        <div className="feature-grid">
          {layers.map((layer) => (
            <article key={layer.title} className="feature-card">
              <h3>{layer.title}</h3>
              <p>{layer.detail}</p>
              <Link className="btn btn-secondary" to={layer.to}>Open {layer.title}</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section panel-split">
        <div className="panel">
          <h3>Request flow</h3>
          <ol className="step-list">
            {flow.map((item) => <li key={item}>{item}</li>)}
          </ol>
        </div>
        <div className="card">
          <h3>Where to go next</h3>
          <div className="page-nav-list">
            <Link className="btn btn-primary" to="/analytics">Open Analytics</Link>
            <Link className="btn btn-secondary" to="/federated">Open Federated</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Architecture;
