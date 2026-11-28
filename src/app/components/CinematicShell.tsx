'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import CinematicBackground from './CinematicBackground';
import { contact } from '../data/portfolio';

interface CinematicShellProps {
  kicker: string;
  title: string;
  intro?: string;
  children: ReactNode;
  backHref?: string;
  backLabel?: string;
}

/** Shared chrome for every non-index page: same canvas, type and framing as the home page. */
export default function CinematicShell({
  kicker,
  title,
  intro,
  children,
  backHref = '/',
  backLabel = 'INDEX',
}: CinematicShellProps) {
  return (
    <div className="cine cine--page">
      <CinematicBackground />
      <div className="cine-bg-glow" aria-hidden="true" />

      <div className="cine-page-scroll">
        <Link className="cine-back" href={backHref}>
          ← {backLabel}
        </Link>

        <header className="cine-page-head">
          <p className="cine-kicker">{kicker}</p>
          <h1>{title}</h1>
          {intro ? <p className="cine-page-intro">{intro}</p> : null}
        </header>

        <main className="cine-page-body">{children}</main>

        <footer className="cine-page-foot">
          <Link href="/">← BACK TO INDEX</Link>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </footer>
      </div>
    </div>
  );
}
