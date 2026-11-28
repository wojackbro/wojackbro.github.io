'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import CinematicBackground from './components/CinematicBackground';
import EntryPreview from './components/EntryPreview';
import {
  contact,
  education,
  entries,
  experience,
  filters,
  languages,
  skillGroups,
  type FilterKey,
  type PortfolioEntry,
} from './data/portfolio';

const MARK = (
  <svg className="cine-mark" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
    <circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <polygon
      fill="currentColor"
      points="29,20 23.33,21.38 26.36,26.36 21.38,23.33 20,29 18.62,23.33 13.64,26.36 16.67,21.38 11,20 16.67,18.62 13.64,13.64 18.62,16.67 20,11 21.38,16.67 26.36,13.64 23.33,18.62"
    />
  </svg>
);

export default function Home() {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [counter, setCounter] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pulseAbout, setPulseAbout] = useState(false);

  const aboutRef = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const total = entries.length;
  const pad = (n: number) => String(n).padStart(2, '0');

  const visible = useMemo(
    () =>
      entries.filter(
        (entry) =>
          filter === 'all' || filter === 'about' || entry.cats.includes(filter),
      ),
    [filter],
  );

  const activeEntry: PortfolioEntry | undefined = activeId
    ? entries.find((entry) => entry.id === activeId)
    : undefined;

  /* keep the ring counter in step with the first visible entry */
  useEffect(() => {
    if (!visible.length) return;
    const index = entries.findIndex((entry) => entry.id === visible[0].id);
    setCounter(index + 1);
  }, [visible]);

  const openEntry = useCallback((entry: PortfolioEntry, trigger: HTMLElement) => {
    lastFocus.current = trigger;
    setActiveId(entry.id);
  }, []);

  const closeEntry = useCallback(() => {
    setActiveId(null);
    lastFocus.current?.focus();
  }, []);

  /* Modal open: keep focus inside the dialog and close on Escape with focus restored. */
  useEffect(() => {
    if (!activeEntry) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeEntry();
        return;
      }
      if (event.key !== 'Tab') return;

      const panel = panelRef.current;
      if (!panel) return;
      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((element) => element.offsetParent !== null);
      if (!focusables.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey);
    const timer = window.setTimeout(() => closeRef.current?.focus(), 60);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.clearTimeout(timer);
    };
  }, [activeEntry, closeEntry]);

  /* Menu overlay: Escape closes it and returns focus to the trigger. */
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuBtnRef.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const selectFilter = useCallback((key: FilterKey) => {
    setFilter(key);
    setMenuOpen(false);
    if (key === 'about') {
      setPulseAbout(true);
      window.setTimeout(() => setPulseAbout(false), 1400);
      aboutRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, []);

  const renderCard = (entry: PortfolioEntry, index: number, inMenu = false) => (
    <article className="cine-card" data-cats={entry.cats.join(' ')} data-id={entry.id} key={`${inMenu ? 'm-' : ''}${entry.id}`}>
      <button
        className="cine-card-btn"
        type="button"
        aria-haspopup="dialog"
        onClick={(event) => openEntry(entry, event.currentTarget)}
        onPointerEnter={() => setCounter(index + 1)}
        onFocus={() => setCounter(index + 1)}
      >
        <span className={`cine-thumb art--${entry.art}`}>
          <EntryPreview artKey={entry.art} />
        </span>
        <span className="cine-meta">
          <span className="cine-meta-l">
            <b>{entry.name}</b>
            <em>{entry.cat}</em>
          </span>
          <span className="cine-meta-r">
            <em>{entry.tags}</em>
            <i>{entry.status}</i>
          </span>
        </span>
        <span className="cine-plus" aria-hidden="true">
          +
        </span>
      </button>
    </article>
  );

  return (
    <div className="cine">
      <CinematicBackground />
      <div className="cine-bg-glow" aria-hidden="true" />

      <div className="cine-ui">
        <header className="cine-brand">
          {MARK}
          <div className="cine-brand-text">
            <h1>ABID HOSSAIN</h1>
            <p>AI RESEARCH / FOUNDATION MODELS / SYSTEMS</p>
          </div>
        </header>

        <div className="cine-counter" aria-hidden="true">
          <span className="cine-counter-num">{pad(counter)}</span>
          <span className="cine-counter-sep">/</span>
          <span className="cine-counter-total">{pad(total)}</span>
        </div>

        <nav className="cine-tags" aria-label="Filter the index">
          {filters.map((item) => (
            <button
              key={item.key}
              className={`cine-chip${item.key === filter ? ' is-active' : ''}`}
              type="button"
              aria-pressed={item.key === filter}
              onClick={() => selectFilter(item.key)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <main className="cine-list" aria-label="Research, projects and publications">
          {visible.length ? (
            visible.map((entry) => renderCard(entry, entries.findIndex((e) => e.id === entry.id)))
          ) : (
            <p className="cine-empty">NOTHING IN THIS FILTER YET.</p>
          )}
        </main>

        <aside
          className={`cine-about${pulseAbout ? ' is-pulse' : ''}`}
          ref={aboutRef}
          aria-label="About Abid Hossain"
        >
          <section className="cine-block">
            <h2>[01 — ABOUT]</h2>
            <p className="cine-lead">I&apos;m Abid Hossain, a computer science researcher.</p>
            <p>
              M.Sc. student at the University of L&apos;Aquila working on complex networks,
              data analytics and artificial intelligence. My research sits where foundation
              models meet evaluation: geospatial models for urban prediction, contamination
              auditing for biological models, and synthetic data for privacy-preserving
              driver monitoring.
            </p>
            <p>
              Before that: a B.Sc. in Computer Science &amp; Engineering at BRAC University
              (GPA 3.92, Highest Distinction), teaching algorithms and networks to
              undergraduates, and engineering work in queueing simulation and network
              performance.
            </p>
          </section>

          <section className="cine-block">
            <h2>[02 — RESEARCH FOCUS]</h2>
            <ul className="cine-pills">
              <li>GEOSPATIAL FOUNDATION MODELS</li>
              <li>MULTIMODAL EVALUATION</li>
              <li>SYNTHETIC DATA + 3DGS</li>
              <li>BENCHMARK CONTAMINATION</li>
              <li>FEDERATED LEARNING</li>
              <li>LORA / FINE-TUNING</li>
              <li>RAG + AGENTIC AI</li>
            </ul>
          </section>

          <section className="cine-block">
            <h2>[03 — EXPERIENCE]</h2>
            {experience.map((job) => (
              <div className="cine-entry" key={`${job.role}-${job.org}`}>
                <p className="cine-entry-head">
                  <b>{job.role}</b>
                  <span>{job.period}</span>
                </p>
                <p className="cine-entry-sub">
                  {job.org} — {job.place}
                </p>
                <ul className="cine-bullets">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="cine-block">
            <h2>[04 — EDUCATION]</h2>
            {education.map((item) => (
              <div className="cine-entry" key={item.degree}>
                <p className="cine-entry-head">
                  <b>{item.degree}</b>
                  <span>{item.period}</span>
                </p>
                <p className="cine-entry-sub">
                  {item.school} — {item.place}
                </p>
                <p className="cine-entry-note">{item.detail}</p>
              </div>
            ))}
          </section>

          <section className="cine-block">
            <h2>[05 — TOOLKIT]</h2>
            {skillGroups.map((group) => (
              <p className="cine-skill" key={group.label}>
                <b>{group.label}</b> {group.items.join(' · ')}
              </p>
            ))}
            <p className="cine-skill cine-skill--muted">
              <b>LANGUAGES</b> {languages}
            </p>
          </section>

          <section className="cine-block cine-block--contact" id="contact">
            <h2>[ CONTACT / CONNECT ]</h2>
            <a href={`mailto:${contact.email}`}>EMAIL — {contact.email}</a>
            <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>PHONE — {contact.phone}</a>
            {contact.links.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label} ↗
              </a>
            ))}
            <p className="cine-location">{contact.location}</p>
          </section>
        </aside>

        <button
          className="cine-menu-btn"
          type="button"
          ref={menuBtnRef}
          aria-expanded={menuOpen}
          aria-controls="cine-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>MENU</span>
          <span className="cine-menu-bars" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </div>

      <div className={`cine-menu${menuOpen ? ' open' : ''}`} id="cine-menu" aria-label="Site menu">
        <div className="cine-menu-top">
          <span className="cine-menu-label">INDEX</span>
          <button className="cine-menu-close" type="button" onClick={() => setMenuOpen(false)}>
            CLOSE
          </button>
        </div>
        <nav className="cine-menu-nav" aria-label="Sections">
          <a
            href="#about"
            onClick={(event) => {
              event.preventDefault();
              setMenuOpen(false);
              window.setTimeout(() => selectFilter('about'), 120);
            }}
          >
            ABOUT
          </a>
          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              setMenuOpen(false);
              window.setTimeout(() => {
                aboutRef.current?.scrollIntoView({ block: 'end' });
              }, 120);
            }}
          >
            CONTACT
          </a>
        </nav>
        <div className="cine-tags cine-tags--menu">
          {filters.map((item) => (
            <button
              key={`menu-${item.key}`}
              className={`cine-chip${item.key === filter ? ' is-active' : ''}`}
              type="button"
              onClick={() => selectFilter(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <main className="cine-list cine-list--menu" aria-label="Index">
          {visible.map((entry) =>
            renderCard(entry, entries.findIndex((e) => e.id === entry.id), true),
          )}
        </main>
        <div className="cine-menu-contact">
          <a href={`mailto:${contact.email}`}>EMAIL</a>
          <a href={contact.links[0].href}>GITHUB</a>
          <a href={contact.links[1].href}>LINKEDIN</a>
        </div>
      </div>

      {activeEntry && (
        <div className="cine-modal" role="presentation" onClick={(event) => {
          if (event.target === event.currentTarget) closeEntry();
        }}>
          <div
            className="cine-modal-panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cine-modal-title"
          >
            <div className="cine-modal-head">
              <span className="cine-modal-index">
                {pad(entries.findIndex((e) => e.id === activeEntry.id) + 1)} / {pad(total)}
              </span>
              <button
                className="cine-modal-close"
                type="button"
                onClick={closeEntry}
                ref={closeRef}
              >
                CLOSE
              </button>
            </div>
            <h3 id="cine-modal-title">{activeEntry.name}</h3>
            <p className="cine-modal-cat">
              {activeEntry.cat} — {activeEntry.tags}
            </p>
            <p className="cine-modal-desc">{activeEntry.desc}</p>
            <span className="cine-modal-status">{activeEntry.status}</span>
            <p className="cine-modal-sub">SCOPE / STACK</p>
            <ul className="cine-modal-list">
              {activeEntry.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <div className="cine-modal-actions">
              {activeEntry.link ? (
                <a
                  className="cine-modal-link"
                  href={activeEntry.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {activeEntry.linkLabel ?? 'OPEN'} ↗
                </a>
              ) : (
                <span className="cine-modal-note">AVAILABLE THROUGH THE INSTITUTIONAL REPOSITORY</span>
              )}
              <button className="cine-modal-close" type="button" onClick={closeEntry}>
                BACK TO INDEX
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
