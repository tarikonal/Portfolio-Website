import { type CSSProperties } from "react";
import { projects } from "../data";
import { useReveal } from "../hooks/useReveal";

export function Projects() {
  const ref = useReveal<HTMLElement>();

  return (
    <section className="section projects" id="projects" ref={ref}>
      <div className="container reveal">
        <p className="section-label">Projeler</p>
        <h2 className="section-title">Seçili çalışmalar</h2>
        <p className="section-lead">
          GitHub’daki gerçek depolardan seçilmiş örnekler — kurumsal API’den
          mobil denemelere.
        </p>

        <div className="project-grid">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="project-card"
              style={{ "--i": index } as CSSProperties}
            >
              <div className="project-meta">
                <span className="project-tag">{project.tag}</span>
                <span className="project-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.blurb}</p>
              <ul className="project-stack">
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              <div className="project-links">
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  Kaynak kodu →
                </a>
                {project.secondaryHref ? (
                  <a
                    href={project.secondaryHref}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link muted"
                  >
                    Frontend →
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
