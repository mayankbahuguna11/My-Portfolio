import { profile, experience, education, skillCategories } from '../data/portfolioData';
import './ResumeModal.css';

export default function ResumeModal({ onClose }) {
  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 id="resume-modal-title">{profile.name} — Resume</h3>
          <button type="button" className="btn-icon" onClick={onClose} aria-label="Close resume">
            ✕
          </button>
        </div>

        <div className="resume-sheet">
          <p className="resume-meta">
            {profile.role} • {profile.location} • {profile.email}
          </p>
          <hr />

          <h4>Experience</h4>
          {experience.map((exp) => (
            <div key={exp.role} className="resume-block">
              <strong>{exp.role}</strong> — {exp.organization} ({exp.period})
              <ul className="resume-list">
                {exp.points.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>
          ))}

          <h4>Education</h4>
          {education.map((edu) => (
            <div key={edu.degree} className="resume-block">
              <strong>{edu.degree}</strong> — {edu.institution} ({edu.period})
              <p>{edu.details}</p>
            </div>
          ))}

          <h4>Technical Skills</h4>
          {skillCategories.map((cat) => (
            <p key={cat.title}>
              <strong>{cat.title}:</strong> {cat.skills.join(', ')}
            </p>
          ))}
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-primary" onClick={() => window.print()}>
            Print / Save as PDF
          </button>
        </div>
      </div>
    </div>
  );
}
