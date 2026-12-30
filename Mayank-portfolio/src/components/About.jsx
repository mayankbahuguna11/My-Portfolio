import { profile } from '../data/portfolioData';
import './About.css';

export default function About() {
  return (
    <section id="about" className="section hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="eyebrow">Hello, I&apos;m</p>
          <h1>{profile.name}</h1>
          <p className="subtitle">{profile.role}</p>
          <p className="bio">{profile.bio}</p>

          <div className="cta-group">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#contact" className="btn btn-outline">Contact Me</a>
          </div>
        </div>

        <div className="card about-card">
          <h2>Quick Snapshot</h2>
          <ul className="snapshot-list">
            <li><strong>Location:</strong> {profile.location}</li>
            <li><strong>Degree:</strong> B.E. Computer Engineering</li>
            <li><strong>Focus:</strong> Full-Stack Web &amp; Application Support</li>
            <li><strong>Core Stack:</strong> React, Node.js, Express, PostgreSQL</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
