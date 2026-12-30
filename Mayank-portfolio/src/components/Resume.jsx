import { useState, lazy, Suspense } from 'react';
import { experience, education } from '../data/portfolioData';
import './Resume.css';

const ResumeModal = lazy(() => import('./ResumeModal'));

export default function Resume() {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <section id="resume" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Resume</h2>
          <div className="cta-group">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setShowPreview(true)}
            >
              Preview Resume
            </button>
            <a href="/Mayank_Bahuguna_Resume.pdf" download className="btn btn-outline">
              Download PDF
            </a>
          </div>
        </div>

        <div className="resume-grid">
          <div>
            <h3 className="column-title">Experience</h3>
            {experience.map((item) => (
              <div key={item.role} className="card timeline-card">
                <span className="period">{item.period}</span>
                <h4>{item.role}</h4>
                <p className="org">{item.organization}</p>
                <ul className="bullet-list">
                  {item.points.map((pt, idx) => (
                    <li key={idx}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <h3 className="column-title">Education</h3>
            {education.map((edu) => (
              <div key={edu.degree} className="card timeline-card">
                <span className="period">{edu.period}</span>
                <h4>{edu.degree}</h4>
                <p className="org">{edu.institution}</p>
                <p>{edu.details}</p>
              </div>
            ))}
          </div>
        </div>

        {showPreview && (
          <Suspense fallback={<div className="section-loader">Loading resume preview...</div>}>
            <ResumeModal onClose={() => setShowPreview(false)} />
          </Suspense>
        )}
      </div>
    </section>
  );
}
