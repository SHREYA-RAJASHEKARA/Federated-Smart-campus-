import { useMemo, useState } from 'react';

type ReportRow = {
  title: string;
  value: string;
  trend: string;
};

const Reports = () => {
  const [period, setPeriod] = useState('Quarter');

  const rows = useMemo<ReportRow[]>(() => {
    if (period === 'Year') {
      return [
        { title: 'Placement conversion', value: '87%', trend: '+12%' },
        { title: 'Average offer value', value: '₹9.8L', trend: '+6%' },
        { title: 'Interview-to-offer rate', value: '41%', trend: '+8%' },
        { title: 'Student satisfaction', value: '94%', trend: '+5%' }
      ];
    }

    return [
      { title: 'Placement conversion', value: '84%', trend: '+9%' },
      { title: 'Average offer value', value: '₹9.2L', trend: '+4%' },
      { title: 'Interview-to-offer rate', value: '38%', trend: '+6%' },
      { title: 'Student satisfaction', value: '91%', trend: '+3%' }
    ];
  }, [period]);

  return (
    <div className="page">
      <section className="section">
        <div className="section-heading-row">
          <div>
            <h1 className="section-title">Reports</h1>
            <p className="section-intro">Review outcome reports that can be used in leadership meetings and placement reviews.</p>
          </div>
          <label className="field-label inline-label">
            Period
            <select value={period} onChange={(event) => setPeriod(event.target.value)}>
              <option value="Quarter">Quarter</option>
              <option value="Year">Year</option>
            </select>
          </label>
        </div>

        <div className="feature-grid">
          {rows.map((row) => (
            <article key={row.title} className="feature-card">
              <h3>{row.title}</h3>
              <div className="big-number">{row.value}</div>
              <p>Trend: {row.trend}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section panel-split">
        <div className="card">
          <h3>Executive summary</h3>
          <p>Overall placement momentum is improving, recruiter response time is down, and the platform is driving better decision-making across departments.</p>
        </div>
        <div className="card">
          <h3>Export-ready insights</h3>
          <p>Use these numbers to build weekly, monthly, or annual reports for leadership review, faculty planning, and placement strategy.</p>
        </div>
      </section>
    </div>
  );
};

export default Reports;
