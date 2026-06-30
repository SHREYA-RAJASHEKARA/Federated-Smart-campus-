const Admin = () => {
  return (
    <div className="page">
      <section className="section">
        <h1 className="section-title">Admin Control Center</h1>
        <p className="section-intro">Manage users, departments, companies, reports, backups, federated nodes, and platform settings.</p>
        <div className="feature-grid">
          <article className="feature-card">
            <h3>User Management</h3>
            <p>Manage students, faculty, departments, roles, permissions, access history, and account recovery.</p>
          </article>
          <article className="feature-card">
            <h3>Platform Governance</h3>
            <p>Configure system settings, backup and restore, audit logs, and compliance controls.</p>
          </article>
          <article className="feature-card">
            <h3>Federated Network</h3>
            <p>Monitor connected nodes, training nodes, aggregation status, and global model health.</p>
          </article>
          <article className="feature-card">
            <h3>Reporting</h3>
            <p>Generate PDF, Excel, CSV reports for students, departments, placement, and federated learning.</p>
          </article>
        </div>
      </section>
    </div>
  );
};

export default Admin;
