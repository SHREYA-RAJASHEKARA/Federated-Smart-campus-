import { Link } from 'react-router-dom';

const Analytics = () => {
  const panels = [
    { title: 'Placement Trends', metric: '84.2%', detail: 'Offer conversion improved this quarter', tone: 'positive' },
    { title: 'Department KPIs', metric: '12 Departments', detail: 'Top performer: Computer Science', tone: 'positive' },
    { title: 'Salary Analytics', metric: '₹9.4L Avg', detail: 'Highest offer from product engineering', tone: 'positive' },
    { title: 'Model Health', metric: '97.1%', detail: 'Federated rounds remain stable', tone: 'positive' }
  ];

  const quickLinks = [
    { label: 'Dashboard', to: '/dashboard' },
    { label: 'Placement', to: '/placement' },
    { label: 'Federated', to: '/federated' }
  ];

  return (
    <div className="page">
      <section className="section">
        <div className="section-heading-row">
          <div>
            <h1 className="section-title">Analytics & Insights</h1>
            <p className="section-intro">Open the numbers behind the platform.</p>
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
          {panels.map((panel) => (
            <article key={panel.title} className="feature-card analytics-card">
              <h3>{panel.title}</h3>
              <div className="big-number">{panel.metric}</div>
              <p>{panel.detail}</p>
              <span className="trend-pill">Live</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section advanced-grid">
        <div className="card">
          <h3>Reports</h3>
          <div className="page-nav-list">
            <Link className="btn btn-primary" to="/dashboard">Open Dashboard</Link>
            <Link className="btn btn-secondary" to="/architecture">Open Architecture</Link>
          </div>
        </div>
        <div className="card">
          <h3>Drill-down</h3>
          <p>Move from overview metrics to department, student, and company views in a single flow.</p>
        </div>
      </section>
    </div>
  );
};

export default Analytics;
