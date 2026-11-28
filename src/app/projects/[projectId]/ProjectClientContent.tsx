'use client';

import CinematicShell from '../../components/CinematicShell';
import type { PortfolioEntry } from '../../data/portfolio';

interface ProjectClientContentProps {
  project: PortfolioEntry;
}

export default function ProjectClientContent({ project }: ProjectClientContentProps) {
  return (
    <CinematicShell
      kicker="PROJECT"
      title={project.name}
      intro={project.desc}
      backHref="/projects"
      backLabel="PROJECTS"
    >
      <div className="cine-fields">
        <div className="cine-field">
          <span className="cine-field-label">PERIOD</span>
          <span className="cine-field-value">{project.period}</span>
        </div>
        <div className="cine-field">
          <span className="cine-field-label">STATUS</span>
          <span className="cine-field-value">{project.status}</span>
        </div>
      </div>

      <h2 className="cine-section-title">[ TECHNOLOGIES ]</h2>
      <div className="cine-tags-inline">
        {(project.technologies ?? []).map((tech) => (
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
            {project.linkLabel ?? 'OPEN'} ↗
          </a>
        </p>
      ) : null}
    </CinematicShell>
  );
}
