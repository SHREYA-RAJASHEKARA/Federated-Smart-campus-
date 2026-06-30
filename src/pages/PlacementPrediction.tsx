import { useEffect, useMemo, useState } from 'react';

type PredictionResult = {
  probability: number;
  label: string;
  reasons: string[];
  nextSteps: string[];
};

const defaultProfile = {
  cgpa: '8.7',
  attendance: '96',
  projects: '4',
  skills: 'React, Python, SQL'
};

const storageKey = 'smart-campus-placement-prediction';

const PlacementPrediction = () => {
  const [profile, setProfile] = useState(defaultProfile);
  const [result, setResult] = useState<PredictionResult | null>(() => {
    if (typeof window === 'undefined') return null;
    const saved = window.localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : null;
  });

  const prediction = useMemo(() => {
    const cgpa = Number(profile.cgpa) || 0;
    const attendance = Number(profile.attendance) || 0;
    const projects = Number(profile.projects) || 0;
    const skills = profile.skills.toLowerCase();

    let probability = 58;
    if (cgpa >= 8.5) probability += 14;
    if (attendance >= 95) probability += 10;
    if (projects >= 3) probability += 8;
    if (skills.includes('react') || skills.includes('python') || skills.includes('sql')) probability += 7;

    probability = Math.min(96, probability);
    const label = probability >= 80 ? 'High likelihood' : probability >= 65 ? 'Promising' : 'Needs attention';
    const reasons = [
      cgpa >= 8.5 ? 'Academic performance is strong.' : 'Academic score could be improved for better placement confidence.',
      attendance >= 95 ? 'Attendance is above the target benchmark.' : 'Attendance is below the ideal benchmark.',
      projects >= 3 ? 'Project portfolio is strong enough for recruiter review.' : 'More project evidence could improve recruiter confidence.'
    ];
    const nextSteps = [
      'Improve one advanced project and document outcomes.',
      'Strengthen communication and mock interview practice.',
      'Target companies that match your current stack and profile.'
    ];

    return { probability, label, reasons, nextSteps };
  }, [profile]);

  useEffect(() => {
    if (result) {
      window.localStorage.setItem(storageKey, JSON.stringify(result));
    }
  }, [result]);

  const handlePredict = () => {
    setResult(prediction);
  };

  return (
    <div className="page">
      <section className="section">
        <div className="section-heading-row">
          <div>
            <h1 className="section-title">Placement Prediction</h1>
            <p className="section-intro">Estimate placement confidence using academic, attendance, and project indicators.</p>
          </div>
          <button className="btn btn-primary" type="button" onClick={handlePredict}>Run Prediction</button>
        </div>

        <div className="panel-split">
          <div className="panel">
            <label className="field-label">
              CGPA
              <input value={profile.cgpa} onChange={(event) => setProfile((current) => ({ ...current, cgpa: event.target.value }))} />
            </label>
            <label className="field-label">
              Attendance %
              <input value={profile.attendance} onChange={(event) => setProfile((current) => ({ ...current, attendance: event.target.value }))} />
            </label>
            <label className="field-label">
              Number of projects
              <input value={profile.projects} onChange={(event) => setProfile((current) => ({ ...current, projects: event.target.value }))} />
            </label>
            <label className="field-label">
              Skills
              <input value={profile.skills} onChange={(event) => setProfile((current) => ({ ...current, skills: event.target.value }))} />
            </label>
          </div>

          <div className="card">
            <h3>Prediction result</h3>
            {result ? (
              <div className="result-stack">
                <div className="feature-card">
                  <h4>Placement probability</h4>
                  <div className="big-number">{result.probability}%</div>
                </div>
                <div className="feature-card">
                  <h4>Category</h4>
                  <p>{result.label}</p>
                </div>
                <div className="feature-card">
                  <h4>Why this score</h4>
                  <ul className="feature-list">
                    {result.reasons.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
                <div className="feature-card">
                  <h4>Recommended next steps</h4>
                  <ul className="feature-list">
                    {result.nextSteps.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              </div>
            ) : (
              <p>Use the form to simulate a placement readiness score based on current profile data.</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default PlacementPrediction;
