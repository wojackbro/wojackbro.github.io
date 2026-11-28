'use client';

import CinematicShell from '../../components/CinematicShell';
import { Project } from '../../types/profile';

interface ProjectClientContentProps {
  project: Project;
}

export default function ProjectClientContent({ project }: ProjectClientContentProps) {
  return (
    <CinematicShell
      kicker="PROJECT"
      title={project.title}
      intro={project.description}
      backHref="/projects"
      backLabel="PROJECTS"
    >
      <div className="cine-fields">
        <div className="cine-field">
          <span className="cine-field-label">PERIOD</span>
          <span className="cine-field-value">{project.period}</span>
        </div>
      </div>

      <h2 className="cine-section-title">[ TECHNOLOGIES ]</h2>
      <div className="cine-tags-inline">
        {project.technologies.map((tech) => (
          <span className="cine-tag" key={tech}>
            {tech}
          </span>
        ))}
      </div>

      {project.link ? (
        <p>
          <a
            className="cine-item-link"
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            VIEW ON GITHUB ↗
          </a>
        </p>
      ) : null}
    </CinematicShell>
  );
}
