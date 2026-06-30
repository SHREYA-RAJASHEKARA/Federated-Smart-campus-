import { Link } from 'react-router-dom';

const Dashboard = () => {
  const cards = [
    { title: 'Placement Readiness', value: '92%', detail: 'Strong momentum across placement preparation', trend: '+8.4%' },
    { title: 'Average CGPA', value: '8.7', detail: 'Above departmental benchmark', trend: '+0.3' },
    { title: 'Attendance Rate', value: '96%', detail: 'Consistent academic participation', trend: '+2.1%' },
    { title: 'Skill Gap', value: '3 Focus Areas', detail: 'System design, communication, cloud', trend: 'Priority' }
  ];

  const agenda = [
    'Complete cloud architecture certification',
    'Review recruiter feedback from last drive',
    'Upload updated resume and project portfolio'
  ];

  const quickLinks = [
    { label: 'Student Portal', to: '/student' },
    { label: 'Placement', to: '/placement' },
    { label: 'Analytics', to: '/analytics' }
  ];

  return (
    <div className="page">
      <section className="section">
        <div className="section-heading-row">
          <div>
            <h1 className="section-title">Operations Dashboard</h1>
            <p className="section-intro">Jump straight into the next action.</p>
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
          {cards.map((card) => (
            <article key={card.title} className="feature-card">
              <div className="metric-header">
                <h3>{card.title}</h3>
                <span className="trend-pill">{card.trend}</span>
              </div>
              <div className="big-number">{card.value}</div>
              <p>{card.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section panel-split">
        <div className="panel">
          <h3>Recommended actions</h3>
          <ul className="feature-list">
            {agenda.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <div className="card">
          <h3>Quick jump</h3>
          <div className="page-nav-list">
            <Link className="btn btn-primary" to="/faculty">Open Faculty</Link>
            <Link className="btn btn-secondary" to="/federated">Open Federated</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
