import CinematicShell from '../components/CinematicShell';
import { contact } from '../data/portfolio';

export default function ContactPage() {
  return (
    <CinematicShell
      kicker="CONTACT / CONNECT"
      title="Get in touch"
      intro="Questions, collaboration or a paper to discuss — email is the fastest route."
    >
      <div className="cine-contact">
        <a className="cine-contact-primary" href={`mailto:${contact.email}`}>
          {contact.email}
        </a>
        <a className="cine-contact-alt" href={`tel:${contact.phone.replace(/\s/g, '')}`}>
          {contact.phone}
        </a>
      </div>

      <div className="cine-fields">
        <div className="cine-field">
          <span className="cine-field-label">LOCATION</span>
          <span className="cine-field-value">{contact.location}</span>
        </div>
        <div className="cine-field">
          <span className="cine-field-label">INSTITUTION</span>
          <span className="cine-field-value">Università degli Studi dell&apos;Aquila</span>
        </div>
      </div>

      <div className="cine-rows cine-rows--links">
        {contact.links.map((link) => (
          <a
            className="cine-link-row"
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{link.label}</span>
            <span className="cine-link-arrow">↗</span>
          </a>
        ))}
      </div>
    </CinematicShell>
  );
}
