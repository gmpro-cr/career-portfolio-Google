import React from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp } from '@phosphor-icons/react';
import VisitorCount from '../VisitorCount';

export default function Footer() {
  const isProjectPage = useLocation().pathname.startsWith('/project/');
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-paper border-t border-hairline">
      <div className={`${isProjectPage ? 'max-w-6xl px-4 md:px-12' : 'max-w-4xl px-6 md:px-10'} mx-auto py-10`}>
        <div className="grid grid-cols-1 sm:grid-cols-[1.6fr_1fr_1fr] gap-8">
          <div>
            <p className="font-display text-base font-medium text-ink">Gaurav Mahale</p>
            <p className="text-xs text-ink-muted mt-1.5 leading-relaxed max-w-[32ch]">
              AVP – Relationship Manager at Yes Bank, based in Pune. I also take on freelance AI projects.
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-ink-muted/70 font-semibold mb-2.5">Links</p>
            <div className="flex flex-col gap-2 text-sm text-ink-muted">
              <a href="#services" className="hover:text-ink transition-colors">Services</a>
              <a href="#work" className="hover:text-ink transition-colors">Work</a>
              <a href="#trajectory" className="hover:text-ink transition-colors">Experience</a>
              <a href="#contact" className="hover:text-ink transition-colors">Contact</a>
            </div>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-ink-muted/70 font-semibold mb-2.5">Elsewhere</p>
            <div className="flex flex-col gap-2 text-sm text-ink-muted">
              <a href="https://www.linkedin.com/in/mahalegauravk" target="_blank" rel="noopener noreferrer" className="hover:text-ink transition-colors">LinkedIn</a>
              <a href="https://github.com/gmpro-cr" target="_blank" rel="noopener noreferrer" className="hover:text-ink transition-colors">GitHub</a>
              <a href="/Gaurav_Mahale_Resume.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-ink transition-colors">CV (PDF)</a>
            </div>
          </div>
        </div>

        <div className="mt-9 pt-5 border-t border-hairline flex items-center justify-between gap-4 text-xs text-ink-muted">
          <span className="tabular">&copy; {new Date().getFullYear()} Gaurav Mahale</span>
          <div className="flex items-center gap-3">
            <VisitorCount />
            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="grid h-9 w-9 place-items-center rounded-full border border-hairline bg-white text-ink-muted hover:text-ink transition-all duration-500 ease-spring hover:-translate-y-0.5"
            >
              <ArrowUp size={13} weight="light" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
