import Link from 'next/link';
import CinematicShell from '../components/CinematicShell';
import { profileData } from '../data/profile';

const slug = (title: string) => title.toLowerCase().replace(/\s+/g, '-');

export default function ProjectsPage() {
  return (
    <CinematicShell
      kicker="INDEX / PROJECTS"
      title="Projects"
      intro="Research work, engineering projects and systems experiments."
    >
      <div className="cine-rows">
        {profileData.projects.map((project) => (
          <article className="cine-item" key={project.title}>
            <div className="cine-item-top">
              <h2 className="cine-item-title">
                <Link href={`/projects/${slug(project.title)}`}>{project.title}</Link>
              </h2>
              <span className="cine-item-period">{project.period}</span>
            </div>
            <p className="cine-item-desc">{project.description}</p>
            <div className="cine-tags-inline">
              {project.technologies.map((tech) => (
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
                VIEW ON GITHUB ↗
              </a>
            ) : null}
          </article>
        ))}
      </div>
    </CinematicShell>
  );
}
