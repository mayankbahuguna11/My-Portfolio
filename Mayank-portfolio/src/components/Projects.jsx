import { projects } from '../data/portfolioData';
import './Projects.css';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Projects</h2>

        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.id} className="card project-card">
              <div className="project-img-wrapper">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  width="400"
                  height="225"
                />
              </div>

              <div className="project-body">
                <h3>{project.title}</h3>
                <p>{project.summary}</p>

                <div className="tag-list">
                  {project.tech.map((item) => (
                    <span key={item} className="tag tag-sm">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
