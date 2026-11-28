import CinematicShell from '../components/CinematicShell';
import { profileData } from '../data/profile';

export default function PublicationsPage() {
  return (
    <CinematicShell
      kicker="INDEX / PUBLICATIONS"
      title="Publications"
      intro="Peer-reviewed papers, preprints and deposited theses."
    >
      <div className="cine-rows">
        {profileData.publications.map((pub) => (
          <article className="cine-item" key={pub.title}>
            <div className="cine-item-top">
              <h2 className="cine-item-title">{pub.title}</h2>
              <span className="cine-item-period">
                {pub.venue} — {pub.date}
              </span>
            </div>
            <p className="cine-item-desc">
              {pub.authors.map((author, index) => (
                <span key={`${pub.title}-${author}`}>
                  {author.includes('Hossain') ? (
                    <strong className="cine-author">{author}</strong>
                  ) : (
                    author
                  )}
                  {index < pub.authors.length - 1 ? ', ' : ''}
                </span>
              ))}
            </p>
            {pub.link ? (
              <a
                className="cine-item-link"
                href={pub.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                READ PAPER ↗
              </a>
            ) : null}
          </article>
        ))}
      </div>

      {profileData.preprints.length > 0 ? (
        <section className="cine-section">
          <h2 className="cine-section-title">[ PREPRINTS / UNDER REVIEW ]</h2>
          <div className="cine-rows">
            {profileData.preprints.map((preprint) => (
              <article className="cine-item" key={preprint.title}>
                <div className="cine-item-top">
                  <h2 className="cine-item-title">{preprint.title}</h2>
                  <span className="cine-item-period">{preprint.status}</span>
                </div>
                <p className="cine-item-desc">{preprint.authors.join(', ')}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {profileData.socialLinks.scholar ? (
        <p className="cine-note">
          Citation metrics and the full list:{' '}
          <a
            className="cine-item-link"
            href={profileData.socialLinks.scholar}
            target="_blank"
            rel="noopener noreferrer"
          >
            GOOGLE SCHOLAR ↗
          </a>
        </p>
      ) : null}
    </CinematicShell>
  );
}
