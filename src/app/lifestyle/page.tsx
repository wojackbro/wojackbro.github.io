import Link from 'next/link';
import CinematicShell from '../components/CinematicShell';

const sections = [
  {
    href: '/lifestyle/social',
    title: 'Social & Profiles',
    kicker: 'CONNECT',
    description: 'Every profile in one place — GitHub, LinkedIn, Scholar and the rest.',
  },
  {
    href: '/lifestyle/hobbies',
    title: 'Hobbies & Interests',
    kicker: 'OFF-SCREEN',
    description: 'What I do outside research: reading, music, travel and side builds.',
  },
];

export default function LifestylePage() {
  return (
    <CinematicShell
      kicker="PERSONAL / OFF-SCREEN"
      title="Lifestyle"
      intro="Beyond the research — where else to find me and what I do with the rest of the time."
    >
      <div className="cine-rows">
        {sections.map((section) => (
          <article className="cine-item" key={section.href}>
            <div className="cine-item-top">
              <h2 className="cine-item-title">
                <Link href={section.href}>{section.title}</Link>
              </h2>
              <span className="cine-item-period">{section.kicker}</span>
            </div>
            <p className="cine-item-desc">{section.description}</p>
            <Link className="cine-item-link" href={section.href}>
              OPEN ↗
            </Link>
          </article>
        ))}
      </div>
    </CinematicShell>
  );
}
