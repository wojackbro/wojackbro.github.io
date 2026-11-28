import CinematicShell from '../../components/CinematicShell';
import { profileData } from '../../data/profile';

export default function SocialMediaPage() {
  const links = Object.entries(profileData.socialLinks).filter(([, value]) => Boolean(value));

  return (
    <CinematicShell
      kicker="LIFESTYLE / CONNECT"
      title="Connect with me"
      intro="Find me on the professional networks and the social platforms I actually keep up with."
      backHref="/lifestyle"
      backLabel="LIFESTYLE"
    >
      <div className="cine-rows cine-rows--links">
        {links.map(([key, value]) => (
          <a
            className="cine-link-row"
            key={key}
            href={value}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{key}</span>
            <span className="cine-link-host">{value.replace(/^https?:\/\//, '')}</span>
            <span className="cine-link-arrow">↗</span>
          </a>
        ))}
      </div>
    </CinematicShell>
  );
}
