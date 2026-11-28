import CinematicShell from '../components/CinematicShell';
import { preprints, publications, socialLinks } from '../data/portfolio';

export default function PublicationsPage() {
  return (
    <CinematicShell
      kicker="INDEX / PUBLICATIONS"
      title="Publications"
      intro="Peer-reviewed papers, preprints and deposited theses."
    >
      <div className="cine-rows">
        {publications.map((publication) => (
          <article className="cine-item" key={publication.id}>
            <div className="cine-item-top">
              <h2 className="cine-item-title">{publication.name}</h2>
              <span className="cine-item-period">
                {publication.venue} — {publication.period}
              </span>
            </div>
            <p className="cine-item-desc">
              {(publication.authors ?? []).map((author, index, list) => (
                <span key={`${publication.id}-${author}`}>
                  {author.includes('Hossain') ? (
                    <strong className="cine-author">{author}</strong>
                  ) : (
                    author
                  )}
                  {index < list.length - 1 ? ', ' : ''}
                </span>
              ))}
            </p>
            {publication.link ? (
              <a
                className="cine-item-link"
                href={publication.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {publication.linkLabel ?? 'READ PAPER'} ↗
              </a>
            ) : null}
          </article>
        ))}
      </div>

      {preprints.length > 0 ? (
        <section className="cine-section">
          <h2 className="cine-section-title">[ PREPRINTS / UNDER REVIEW ]</h2>
          <div className="cine-rows">
            {preprints.map((preprint) => (
              <article className="cine-item" key={preprint.id}>
                <div className="cine-item-top">
                  <h2 className="cine-item-title">{preprint.name}</h2>
                  <span className="cine-item-period">{preprint.status}</span>
                </div>
                <p className="cine-item-desc">{(preprint.authors ?? []).join(', ')}</p>
                {preprint.link ? (
                  <a
                    className="cine-item-link"
                    href={preprint.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {preprint.linkLabel ?? 'VIEW'} ↗
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <p className="cine-note">
        Citation metrics and the full list:
        <a
          className="cine-item-link"
          href={socialLinks.scholar}
          target="_blank"
          rel="noopener noreferrer"
        >
          GOOGLE SCHOLAR ↗
        </a>
      </p>
    </CinematicShell>
  );
}
