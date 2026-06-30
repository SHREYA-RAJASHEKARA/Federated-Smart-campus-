import { useState } from 'react';

const Home = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const metrics = [
    { label: 'Placement Readiness', value: '94%' },
    { label: 'Prediction Accuracy', value: '97.3%' },
    { label: 'Privacy Preserved', value: '100%' },
    { label: 'Departments Connected', value: '24+' }
  ];

  const modules = [
    { title: 'Student Portal', description: 'Academic operations, resume workflows, placement tracking, AI guidance and notifications.', route: '/student', tag: 'Core Module' },
    { title: 'Faculty Workspace', description: 'Student monitoring, attendance, marks, interventions and department collaboration.', route: '/faculty', tag: 'Operations' },
    { title: 'Placement Command Center', description: 'Drive management, applications, interviews, offers and recruiter workflows.', route: '/placement', tag: 'Recruiting' },
    { title: 'Admin Console', description: 'Users, departments, reports, audit trails, configurations and system health.', route: '/admin-board', tag: 'Governance' },
    { title: 'Federated Intelligence', description: 'Distributed training visibility, model aggregation and privacy-preserving MLOps.', route: '/federated', tag: 'AI Platform' },
    { title: 'Analytics Hub', description: 'Placement, salary, student and department insights with drill-down reporting.', route: '/analytics', tag: 'Insights' }
  ];

  const layers = [
    { title: 'Experience Layer', body: 'Role-aware modules, dashboards, workflows and contextual navigation built for daily operations.' },
    { title: 'Operational Layer', body: 'Actions such as apply, approve, upload, assign, generate and trigger processes across the platform.' },
    { title: 'Intelligence Layer', body: 'Prediction models, recommendations and federated updates that support decision-making at scale.' },
    { title: 'Governance Layer', body: 'Security, audit logs, permissions, policies and lifecycle controls that enterprise IT expects.' }
  ];

  const faqs = [
    {
      question: 'How does this feel like an enterprise product?',
      answer: 'Every module is designed around operations, drill-down views, workflows and governance rather than static content.'
    },
    {
      question: 'What makes the architecture enterprise-ready?',
      answer: 'The platform combines secure authentication, analytics, role-based workflows, federated AI and admin controls in one modular system.'
    },
    {
      question: 'Can this scale to a full university ecosystem?',
      answer: 'Yes. New departments, roles, analytics streams and AI services can be added as independent modules without redesigning the core experience.'
    }
  ];

  return (
    <div className="page">
      <section className="hero advanced-hero">
        <div>
          <div className="chip-row">
            <span className="chip">Digital Campus OS</span>
            <span className="chip">Enterprise SaaS</span>
            <span className="chip">Federated Learning</span>
          </div>
          <h1>A module-driven campus operating system for placement, learning and governance.</h1>
          <p>
            This experience is designed to feel like Microsoft Azure Portal, Google Cloud Console, or Atlassian Admin: high-level insights first, deep operational workflows second, and every action connected to a meaningful outcome.
          </p>
          <div className="cta-row">
            <a className="btn btn-primary" href="/architecture">Explore Architecture</a>
            <a className="btn btn-secondary" href="/admin-board">Open Admin Console</a>
          </div>
          <div className="bullet-list">
            <span>Role-based modules</span>
            <span>Workflow-first UX</span>
            <span>Privacy-preserving AI</span>
          </div>
        </div>
        <div className="hero-card hero-visual">
          <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80" alt="Enterprise dashboard interface" />
          <div className="floating-panel">
            <strong>Operations at a glance</strong>
            <p>Students, faculty, recruiters and administrators all operate from one intelligent platform.</p>
          </div>
        </div>
      </section>

      <section className="stats">
        {metrics.map((metric) => (
          <div key={metric.label} className="stat">
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </div>
        ))}
      </section>

      <section className="section">
        <h2 className="section-title">Core enterprise modules</h2>
        <p className="section-intro">Every module is built to display information, enable action, and drill into deeper operational views.</p>
        <div className="module-grid">
          {modules.map((module) => (
            <a key={module.title} className="module-card" href={module.route}>
              <span className="module-tag">{module.tag}</span>
              <h3>{module.title}</h3>
              <p>{module.description}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Enterprise architecture layers</h2>
        <div className="operational-grid">
          {layers.map((layer) => (
            <article key={layer.title} className="card">
              <h3>{layer.title}</h3>
              <p>{layer.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Why this feels industry-level</h2>
        <div className="workflow-grid">
          <article className="workflow-step">
            <span className="step-index">01</span>
            <p>Navigation is organized by operational purpose instead of static page sections.</p>
          </article>
          <article className="workflow-step">
            <span className="step-index">02</span>
            <p>Every dashboard card can lead to a deeper workflow, analytics screen or action module.</p>
          </article>
          <article className="workflow-step">
            <span className="step-index">03</span>
            <p>Administration, security, audit trails and federated intelligence are treated as first-class capabilities.</p>
          </article>
          <article className="workflow-step">
            <span className="step-index">04</span>
            <p>The experience supports both executive visibility and daily operations in one product story.</p>
          </article>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Frequently asked questions</h2>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <article key={faq.question} className="faq-item">
              <button className="faq-button" onClick={() => setOpenFaq(openFaq === index ? -1 : index)}>
                <span>{faq.question}</span>
                <span>{openFaq === index ? '−' : '+'}</span>
              </button>
              {openFaq === index && <p className="faq-answer">{faq.answer}</p>}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
