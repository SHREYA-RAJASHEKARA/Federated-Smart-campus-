import { useEffect, useMemo, useState } from 'react';

type RoleOption = 'Software Engineer' | 'Data Analyst' | 'Product Manager' | 'Cloud Engineer';

type ResumeAnalysis = {
  score: number;
  atsScore: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  strengths: string[];
  recommendation: string;
};

const roleKeywords: Record<RoleOption, string[]> = {
  'Software Engineer': ['react', 'typescript', 'javascript', 'api', 'node', 'testing', 'git'],
  'Data Analyst': ['python', 'sql', 'excel', 'dashboard', 'analytics', 'statistics', 'etl'],
  'Product Manager': ['roadmap', 'requirements', 'stakeholder', 'jira', 'prioritization', 'analytics', 'execution'],
  'Cloud Engineer': ['aws', 'azure', 'docker', 'kubernetes', 'terraform', 'ci/cd', 'devops']
};

const defaultResume = `Experienced software engineer with strong React, TypeScript, and Node.js expertise. Built scalable web applications, integrated REST APIs, tested features with Jest and Cypress, and worked with Git and CI/CD pipelines.`;

const storageKey = 'smart-campus-resume-analysis';

const ResumeAnalyzer = () => {
  const [role, setRole] = useState<RoleOption>('Software Engineer');
  const [resumeText, setResumeText] = useState(defaultResume);
  const [result, setResult] = useState<ResumeAnalysis | null>(() => {
    if (typeof window === 'undefined') return null;
    const saved = window.localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : null;
  });

  const analysis = useMemo(() => {
    const keywords = roleKeywords[role];
    const normalized = resumeText.toLowerCase();
    const matched = keywords.filter((keyword) => normalized.includes(keyword));
    const missing = keywords.filter((keyword) => !matched.includes(keyword));
    const score = Math.min(95, 55 + matched.length * 8 + (resumeText.split(/\s+/).length > 60 ? 4 : 0));
    const atsScore = Math.min(100, Math.round(score * 0.92));
    const strengths = matched.slice(0, 4).map((keyword) => `Strong match for ${keyword}`);
    const recommendation = missing.length
      ? `Add evidence around ${missing.slice(0, 3).join(', ')} to improve this resume for ${role}.`
      : `Your resume already covers the core requirements for ${role}.`;

    return { score, atsScore, matchedKeywords: matched, missingKeywords: missing, strengths, recommendation };
  }, [resumeText, role]);

  useEffect(() => {
    if (result) {
      window.localStorage.setItem(storageKey, JSON.stringify(result));
    }
  }, [result]);

  const handleAnalyze = () => {
    setResult(analysis);
  };

  return (
    <div className="page">
      <section className="section">
        <div className="section-heading-row">
          <div>
            <h1 className="section-title">Resume Analyzer</h1>
            <p className="section-intro">Paste a resume draft and get a practical ATS-style review in seconds.</p>
          </div>
          <button className="btn btn-primary" type="button" onClick={handleAnalyze}>Analyze Resume</button>
        </div>

        <div className="panel-split">
          <div className="panel">
            <label className="field-label">
              Target role
              <select value={role} onChange={(event) => setRole(event.target.value as RoleOption)}>
                <option value="Software Engineer">Software Engineer</option>
                <option value="Data Analyst">Data Analyst</option>
                <option value="Product Manager">Product Manager</option>
                <option value="Cloud Engineer">Cloud Engineer</option>
              </select>
            </label>

            <label className="field-label">
              Resume text
              <textarea className="text-area" value={resumeText} onChange={(event) => setResumeText(event.target.value)} rows={14} />
            </label>
          </div>

          <div className="card">
            <h3>Current analysis</h3>
            {result ? (
              <div className="result-stack">
                <div className="feature-card">
                  <h4>ATS score</h4>
                  <div className="big-number">{result.atsScore}%</div>
                </div>
                <div className="feature-card">
                  <h4>Match strength</h4>
                  <div className="big-number">{result.score}%</div>
                </div>
                <div className="feature-card">
                  <h4>Matched keywords</h4>
                  <div className="pill-grid">
                    {result.matchedKeywords.length > 0 ? result.matchedKeywords.map((keyword) => <span key={keyword} className="status-pill">{keyword}</span>) : <span className="status-pill">No matches</span>}
                  </div>
                </div>
                <div className="feature-card">
                  <h4>Strengths</h4>
                  <ul className="feature-list">
                    {result.strengths.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
                <div className="feature-card">
                  <h4>Recommendation</h4>
                  <p>{result.recommendation}</p>
                </div>
              </div>
            ) : (
              <p>Run an analysis to view resume readiness, keyword alignment, and the next improvement steps.</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ResumeAnalyzer;
