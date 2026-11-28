import Link from 'next/link';
import CinematicShell from '../components/CinematicShell';
import { projects } from '../data/portfolio';

export default function ProjectsPage() {
  return (
    <CinematicShell
      kicker="INDEX / PROJECTS"
      title="Projects"
      intro="Research work, engineering projects and systems experiments."
    >
      <div className="cine-rows">
        {projects.map((project) => (
          <article className="cine-item" key={project.id}>
            <div className="cine-item-top">
              <h2 className="cine-item-title">
                <Link href={`/projects/${project.id}`}>{project.name}</Link>
              </h2>
              <span className="cine-item-period">{project.period}</span>
            </div>
            <p className="cine-item-desc">{project.blurb}</p>
            <div className="cine-tags-inline">
              {(project.technologies ?? []).map((tech) => (
                <span className="cine-tag" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
            {project.link ? (
              <a
                className="cine-item-link"
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.linkLabel ?? 'OPEN'} ↗
              </a>
            ) : null}
          </article>
        ))}
      </div>
    </CinematicShell>
  );
}
