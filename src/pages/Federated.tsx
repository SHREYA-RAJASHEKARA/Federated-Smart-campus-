import { Link } from 'react-router-dom';

const Federated = () => {
  const departments = [
    { name: 'Computer Science', accuracy: '92%', status: 'Synced' },
    { name: 'Information Science', accuracy: '89%', status: 'Training' },
    { name: 'Electronics', accuracy: '90%', status: 'Queued' },
    { name: 'Mechanical', accuracy: '87%', status: 'Synced' }
  ];

  const quickLinks = [
    { label: 'Analytics', to: '/analytics' },
    { label: 'Architecture', to: '/architecture' },
    { label: 'Admin', to: '/admin-board' }
  ];

  return (
    <div className="page">
      <section className="section">
        <div className="section-heading-row">
          <div>
            <h1 className="section-title">Federated Learning</h1>
            <p className="section-intro">Move between model rounds and department nodes.</p>
          </div>
          <div className="page-nav-list">
            {quickLinks.map((link) => (
              <Link key={link.to} className="btn btn-secondary" to={link.to}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <h3>Connected nodes</h3>
            <div className="big-number">4</div>
            <p>Departments are participating in active training rounds.</p>
          </article>
          <article className="feature-card">
            <h3>Privacy mode</h3>
            <div className="big-number">On</div>
            <p>Only model updates are shared, not raw student records.</p>
          </article>
          <article className="feature-card">
            <h3>Global model</h3>
            <div className="big-number">91%</div>
            <p>Current aggregate confidence for the shared training model.</p>
          </article>
          <article className="feature-card">
            <h3>Next action</h3>
            <div className="big-number">Review</div>
            <p>Open the latest round results and department status.</p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="module-grid">
          {departments.map((item) => (
            <article key={item.name} className="module-card">
              <span className="module-tag">{item.status}</span>
              <h3>{item.name}</h3>
              <p>Local accuracy: {item.accuracy}</p>
              <Link className="btn btn-secondary" to="/analytics">View metrics</Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Federated;
