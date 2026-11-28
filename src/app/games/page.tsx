import Link from 'next/link';
import CinematicShell from '../components/CinematicShell';

const games = [
  {
    href: '/racing-game',
    title: 'Racing Game',
    period: 'BROWSER / CANVAS',
    description:
      'Steer a car between falling obstacles. Score climbs as traffic passes; collision ends the run. Arrow keys to move, R to restart.',
  },
  {
    href: '/shooter-game',
    title: 'Shooter Game',
    period: 'BROWSER / CANVAS',
    description:
      'Hold the line at the bottom of the screen and shoot descending enemies before they reach you. Arrow keys to move, space to fire, R to restart.',
  },
];

export default function GamesPage() {
  return (
    <CinematicShell
      kicker="EXPERIMENTS / PLAYABLE"
      title="Games"
      intro="Two small canvas games built as browser experiments."
    >
      <div className="cine-rows">
        {games.map((game) => (
          <article className="cine-item" key={game.href}>
            <div className="cine-item-top">
              <h2 className="cine-item-title">
                <Link href={game.href}>{game.title}</Link>
              </h2>
              <span className="cine-item-period">{game.period}</span>
            </div>
            <p className="cine-item-desc">{game.description}</p>
            <Link className="cine-item-link" href={game.href}>
              PLAY ↗
            </Link>
          </article>
        ))}
      </div>
    </CinematicShell>
  );
}
