import React, { useState, useEffect, useRef } from 'react';
import { usePageMeta } from '../components/usePageMeta';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  EnvelopeSimple,
  CaretRight,
  ArrowsLeftRight,
  FilePdf,
  ArrowDown,
} from '@phosphor-icons/react';
import {
  NextjsMark, ReactMark, TypeScriptMark, PythonMark, FastApiMark, PostgreSqlMark,
  SupabaseMark, GeminiMark, ClaudeMark, TailwindMark, VercelMark,
} from '../components/BrandIcons';
import { EXPERIENCES, PROJECTS, EDUCATION_DATA, CERTIFICATIONS_DATA } from '../constants';

/* ── Single shared IntersectionObserver hook ─────────────────────
   Fires once when element enters viewport, then disconnects.
   Pure CSS transitions handle the visual state — no RAF, no JS per frame. */
function useOnceVisible(margin = '-6%') {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Content must never stay hidden when the reveal can't run:
    // no IO support, reduced motion, or a hidden tab (headless renderers,
    // link-preview bots, background tabs where rAF/IO are paused).
    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { rootMargin: margin }
    );
    obs.observe(el);
    const fallback = document.visibilityState === 'hidden'
      ? window.setTimeout(() => setVisible(true), 300)
      : undefined;
    return () => { obs.disconnect(); if (fallback) clearTimeout(fallback); };
  }, [margin]);
  return [ref, visible] as const;
}

/* ── CSS-driven Reveal — opacity + translateY, GPU-composited ──── */
const EASE = 'cubic-bezier(0.32, 0.72, 0, 1)';

/* Same reveal motion as <Reveal>, but returns ref+style to spread directly
   onto an existing element (e.g. a <details> row) instead of adding a
   wrapper div — keeps CSS :first-child/sibling selectors intact. */
function useRevealStyle(delay = 0) {
  const [ref, visible] = useOnceVisible('-8%');
  const style: React.CSSProperties = {
    opacity: visible ? 1 : 0,
    transform: visible ? 'none' : 'translateY(8px)',
    transition: `opacity 0.55s ${EASE} ${delay}s, transform 0.55s ${EASE} ${delay}s`,
    willChange: visible ? 'auto' : 'opacity, transform',
  };
  return [ref, style] as const;
}

const Reveal = ({
  children, delay = 0, className = '',
}: {
  children: React.ReactNode; delay?: number; className?: string;
}) => {
  const [ref, visible] = useOnceVisible();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : 'translateY(8px)',
        transition: `opacity 0.5s ${EASE} ${delay}s, transform 0.5s ${EASE} ${delay}s`,
        willChange: visible ? 'auto' : 'opacity, transform',
      }}
    >
      {children}
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════
   HERO — compact, conversational; entrance fades only, no scroll link
   ═══════════════════════════════════════════════════════════════ */
const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

function Hero() {
  return (
    /* On phones the hero is one full screen (svh, so it holds when the browser
       bar collapses): summary and links only, with Work with me starting on
       the next scroll, on phones and desktop alike. Phones fill the screen
       with type: the name stacks onto two large lines beside the picture, the
       copy steps up a size, and capped spacers share any height left over.
       Desktop centres the block in the window. Both end on a "Freelance services"
       cue at the bottom of the screen. */
    <section id="hero" className="relative overflow-hidden min-h-svh flex flex-col">
      <div className="relative z-10 flex-1 flex flex-col w-full max-w-4xl mx-auto px-6 md:px-10 pt-20 pb-2 md:pt-24 md:pb-6">
        <div aria-hidden className="hidden md:block md:flex-1" />
        {/* Grid so the subtitle can sit beside the picture on desktop (as before)
            but span the full width under it on phones, where the column beside
            the picture is too narrow and wrapped it to three lines. */}
        <div className="grid grid-cols-[1fr_auto] md:grid-rows-[auto_1fr] items-start gap-x-4 sm:gap-x-6" style={{ opacity: 0, animation: `fadeUp 0.6s ${EASE} 0.1s forwards` }}>
          <h1 className="min-w-0 font-display font-normal leading-[0.98] md:leading-[1.05] tracking-tight text-ink" style={{ fontSize: 'clamp(3rem, 13.5vw, 3.4rem)' }}>
            Gaurav <br className="md:hidden" />Mahale
          </h1>
          <div className="md:row-span-2">
            <div
              className="rounded-full overflow-hidden w-[112px] h-[112px] min-[360px]:w-[128px] min-[360px]:h-[128px] sm:w-[160px] sm:h-[160px] md:w-[224px] md:h-[224px]"
              style={{ boxShadow: '0 0 0 1px rgba(26,20,16,0.1), 0 14px 28px -12px rgba(26,20,16,0.22)' }}
            >
              <img src="/profile-avatar.png" alt="Gaurav Mahale" width={224} height={224} className="w-full h-full object-cover" />
            </div>
          </div>
          <p className="col-span-2 md:col-span-1 mt-4 md:mt-3 text-xl md:text-lg leading-snug text-ink-muted max-w-[34ch]">
            I build AI agents that turn documents and calls into finished work.
          </p>
        </div>

        <div aria-hidden className="flex-1 min-h-5 max-h-20 md:hidden" />
        <div className="md:mt-7 max-w-xl flex flex-col gap-4 md:gap-3 text-lg md:text-base leading-[1.6] md:leading-[1.65] text-ink" style={{ opacity: 0, animation: `fadeUp 0.6s ${EASE} 0.25s forwards` }}>
          <p>
            By day I'm an AVP – Relationship Manager at Yes Bank, with 9 years in banking and credit. I also evaluate LLMs on finance work at Pareto.AI, and I've shipped seven AI and learning products of my own.
          </p>
          <p>
            Taking on freelance projects. Based in Pune, working remotely.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3" style={{ opacity: 0, animation: `fadeUp 0.6s ${EASE} 0.35s forwards` }}>
          <a href="#services" onClick={e => scrollToSection(e, 'services')} className="btn-pill inline-flex">
            Work with me
            <span className="btn-pill-icon"><ArrowDown size={14} weight="light" aria-hidden /></span>
          </a>
          <a href="#work" onClick={e => scrollToSection(e, 'work')} className="text-base md:text-sm font-medium text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink transition-colors">
            See my work
          </a>
        </div>

        <div aria-hidden className="flex-1 min-h-4 max-h-24 md:hidden" />
        <ul className="md:mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-base md:text-sm" style={{ opacity: 0, animation: `fadeUp 0.6s ${EASE} 0.4s forwards` }}>
          {[
            { href: 'mailto:mahalegauravk@gmail.com', label: 'Email' },
            { href: 'https://www.linkedin.com/in/mahalegauravk', label: 'LinkedIn', external: true },
            { href: 'https://github.com/gmpro-cr', label: 'GitHub', external: true },
            { href: 'https://x.com/mahalegauravk', label: 'X', external: true },
          ].map(l => (
            <li key={l.label}>
              <a
                href={l.href}
                {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                className="text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            {/* Opens in the browser's PDF viewer (new tab) rather than forcing a
                download; the viewer still offers a download for those who want it. */}
            <a href="/Gaurav_Mahale_Resume.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink transition-colors">
              <FilePdf size={15} weight="light" aria-hidden className="shrink-0 text-ink-muted" />
              View CV
            </a>
          </li>
        </ul>

        {/* Closes the first screen and points to what is next. */}
        <div aria-hidden className="flex-1 min-h-4" />
        <a
          href="#services"
          onClick={e => scrollToSection(e, 'services')}
          className="self-start inline-flex items-center gap-2 border-t border-hairline pt-4 pb-3 w-full text-sm text-ink-muted hover:text-ink transition-colors"
          style={{ opacity: 0, animation: `fadeUp 0.6s ${EASE} 0.55s forwards` }}
        >
          Freelance services
          <ArrowDown size={14} weight="light" aria-hidden />
        </a>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   TECH STACK — deduped tools across all six shipped projects
   ═══════════════════════════════════════════════════════════════ */
/* Official brand marks in official brand colours, geometry pulled from
   simple-icons by scripts/gen-brand-icons.mjs rather than drawn by hand.
   WebSocket is the one exception -- it is a protocol, not a product, and has no
   brand mark, so it keeps a semantic Phosphor glyph in ink. */
const TECH_STACK = [
  { name: 'Next.js', icon: <NextjsMark size={14} /> },
  { name: 'React', icon: <ReactMark size={14} /> },
  { name: 'TypeScript', icon: <TypeScriptMark size={14} /> },
  { name: 'Python', icon: <PythonMark size={14} /> },
  { name: 'FastAPI', icon: <FastApiMark size={14} /> },
  { name: 'PostgreSQL', icon: <PostgreSqlMark size={14} /> },
  { name: 'Supabase', icon: <SupabaseMark size={14} /> },
  { name: 'Gemini API', icon: <GeminiMark size={14} /> },
  { name: 'Claude Code', icon: <ClaudeMark size={14} /> },
  { name: 'WebSocket', icon: <ArrowsLeftRight size={14} weight="light" className="text-ink-muted" /> },
  { name: 'Tailwind CSS', icon: <TailwindMark size={14} /> },
  { name: 'Vercel', icon: <VercelMark size={14} /> },
];

function TechStack() {
  return (
    <section className="relative py-8 md:py-12">
      <div className="max-w-4xl mx-auto px-6 md:px-10">
        <Reveal>
          <h2 className="font-display font-normal text-2xl text-ink tracking-tight">Tools I build with</h2>
        </Reveal>
        <Reveal>
          <ul className="mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-6 gap-y-3 text-sm" style={{ color: 'rgba(26,20,16,0.75)' }}>
            {TECH_STACK.map(({ name, icon }) => (
              <li key={name} className="flex items-start gap-2 min-w-0">
                <span className="shrink-0 w-4 h-5 grid place-items-center" aria-hidden>{icon}</span>
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   WORK WITH ME — fixed-scope freelance offers, same row-list as the work
   ═══════════════════════════════════════════════════════════════ */
const SERVICES = [
  {
    name: 'AI Document Agent',
    terms: 'From $400, 1 week',
    body: 'Reads your PDFs and emails, extracts the fields you need and sends clean data to your spreadsheet after a human approves.',
    link: 'https://contra.com/s/sXBWeNXe-ai-document-agent-pd-fs-and-emails-to-clean-data',
  },
  {
    name: 'AI MVP',
    terms: 'From $1,200, 3 weeks',
    body: 'One core workflow, built and live.',
    link: 'https://contra.com/s/cRBXb3F2-ai-mvp-idea-to-working-product',
  },
];

function WorkWithMe() {
  return (
    <section id="services" className="relative scroll-mt-10 py-8 md:py-12">
      <div className="max-w-4xl mx-auto px-6 md:px-10">
        <Reveal>
          <h2 className="font-display font-normal text-2xl text-ink tracking-tight">Work with me</h2>
        </Reveal>
        <Reveal>
          <ul className="mt-6 flex flex-col">
            {SERVICES.map(s => (
              <li key={s.name} className="border-b border-hairline first:border-t py-6">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4 gap-y-1">
                  <h3 className="font-display text-lg md:text-xl leading-snug text-ink tracking-tight">{s.name}</h3>
                  <span className="flex-shrink-0 text-sm font-medium text-ink tabular">{s.terms}</span>
                </div>
                <p className="mt-2 text-sm text-ink/75 leading-relaxed max-w-[62ch]">{s.body}</p>
                <a
                  href={s.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.name}: full scope on Contra`}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink transition-colors"
                >
                  Full scope on Contra
                  <ArrowRight size={12} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-base leading-relaxed text-ink max-w-xl">
            Not sure if AI fits?{' '}
            <a href="mailto:mahalegauravk@gmail.com" className="underline decoration-hairline underline-offset-4 hover:decoration-ink transition-colors">Email me</a>{' '}
            one task your team repeats every week. I'll tell you honestly.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SELECTED WORK — cards navigate to /project/:slug
   ═══════════════════════════════════════════════════════════════ */
function ProjectRow({ project, delay }: { project: (typeof PROJECTS)[number]; delay: number }) {
  const [ref, style] = useRevealStyle(delay);
  return (
    <li ref={ref as React.Ref<HTMLLIElement>} className="border-b border-hairline first:border-t" style={style}>
      {/* The title link is stretched over the whole row, so the row stays one
          click target while "How it works" can still be its own link. */}
      <div className="group relative grid grid-cols-1 sm:grid-cols-[11rem_1fr] gap-4 sm:gap-6 py-6 rounded-lg px-2 -mx-2 transition-colors duration-300 hover:bg-shell/60">
        {project.image && (
          <span className="hidden sm:block overflow-hidden rounded-md border border-hairline bg-white aspect-[16/10] self-start">
            <img
              src={project.image}
              alt=""
              aria-hidden
              loading="lazy"
              className="w-full h-full object-cover object-top"
            />
          </span>
        )}
        <span className="min-w-0 flex flex-col">
          <span className="flex items-baseline justify-between gap-4">
            <Link
              to={`/project/${project.slug}`}
              className="font-display text-lg md:text-xl leading-snug text-ink tracking-tight underline decoration-transparent underline-offset-4 transition-colors duration-300 group-hover:decoration-ink/40 after:absolute after:inset-0 after:content-['']"
              style={{ textDecoration: 'none' }}
            >
              {project.title}
            </Link>
            <span className="flex-shrink-0 text-xs text-ink-muted tabular">{project.date}</span>
          </span>
          <span className="mt-2 text-sm text-ink/75 leading-relaxed max-w-[62ch]">
            {project.cardSummary ?? project.description}
          </span>
          <span className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted">
            {project.metrics && <span className="font-medium text-ink tabular">{project.metrics}</span>}
            {project.metrics && <span aria-hidden>&middot;</span>}
            <span>{project.tech.slice(0, 3).join(', ')}</span>
            <Link
              to={`/project/${project.slug}#summary`}
              className="relative z-10 ml-auto inline-flex items-center gap-1 font-medium text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink transition-colors"
            >
              How it works
              <ArrowRight size={12} aria-hidden />
            </Link>
          </span>
        </span>
      </div>
    </li>
  );
}

function SelectedWork() {
  return (
    <section id="work" className="relative scroll-mt-10 py-8 md:py-12">
      <div className="max-w-4xl mx-auto px-6 md:px-10">
        <Reveal>
          <h2 className="font-display font-normal text-2xl text-ink tracking-tight">Selected work</h2>
        </Reveal>

        <ul className="mt-6 flex flex-col">
          {PROJECTS.map((project, idx) => (
            <React.Fragment key={project.slug}>
              <ProjectRow project={project} delay={idx * 0.04} />
            </React.Fragment>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   TRAJECTORY — row-list, click to expand (mirrors the project cards'
   own expand-in-place pattern, via the native <details> element)
   ═══════════════════════════════════════════════════════════════ */
const EXPERIENCE_BADGES: Record<string, string> = {
  'Yes Bank Limited': 'YB',
  'Pareto.AI': 'AI',
  'HDFC Bank Limited': 'HD',
  'Suraksha Asset Reconstruction Ltd.': 'SA',
  'Tata Trusts': 'TT',
};

/* Real company marks. Yes Bank and Pareto publish only wide wordmarks (5.9:1
   and 1.8:1), which is why these sit in a wide lockup rather than the circular
   badge -- a wordmark squeezed into a 36px circle is an illegible smudge.
   Provenance and licensing: docs/company-logos.md. Any company without a file
   here falls back to the monogram badge. */
const EXPERIENCE_LOGOS: Record<string, string> = {
  'Yes Bank Limited': '/logos/yes-bank.svg',
  'Pareto.AI': '/logos/pareto-ai.svg',
  'HDFC Bank Limited': '/logos/hdfc-bank.svg',
  'Suraksha Asset Reconstruction Ltd.': '/logos/suraksha-arc.png',
  'Tata Trusts': '/logos/tata-trusts.png',
};

function ExperienceRow({ exp, delay }: { exp: (typeof EXPERIENCES)[number]; delay: number }) {
  const [ref, style] = useRevealStyle(delay);
  return (
    <details ref={ref as React.Ref<HTMLDetailsElement>} className="group border-b border-hairline first:border-t" style={style}>
      <summary className="list-none cursor-pointer py-4 flex items-start gap-3.5 transition-colors duration-300 hover:bg-shell/60 rounded-lg px-2 -mx-2 [&::-webkit-details-marker]:hidden">
        {EXPERIENCE_LOGOS[exp.company] ? (
          <span className="flex-shrink-0 mt-0.5 h-9 w-16 sm:w-20 grid place-items-center transition-transform duration-300 group-hover:scale-105">
            <img
              src={EXPERIENCE_LOGOS[exp.company]}
              alt=""
              aria-hidden
              loading="lazy"
              /* Explicit width AND height: these SVGs declare only a viewBox, and a
                 replaced element with no intrinsic size collapses to zero width
                 when left on w-auto. object-contain does the letterboxing, so
                 every logo occupies the same slot whatever its aspect ratio.
                 The slot is 24px rather than 20px so squarer marks (Pareto,
                 Suraksha) are not capped far smaller than the wide wordmarks;
                 the wordmarks are width-limited and unaffected by the change. */
              className="h-6 w-full object-contain object-left"
            />
          </span>
        ) : (
          <span className="flex-shrink-0 mt-0.5 w-9 h-9 rounded-full border border-hairline bg-shell grid place-items-center font-display font-medium text-xs text-ink-muted transition-transform duration-300 group-hover:scale-105">
            {EXPERIENCE_BADGES[exp.company] ?? exp.company.slice(0, 2).toUpperCase()}
          </span>
        )}
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold text-ink">{exp.role}</span>
          <span className="block text-xs text-ink-muted mt-0.5">{exp.company}</span>
        </span>
        <span className="flex-shrink-0 flex items-start gap-2 pl-1 mt-0.5">
          <span className="text-xs text-ink-muted/70 tabular text-right whitespace-nowrap">{exp.period}</span>
          <CaretRight size={11} className="flex-shrink-0 mt-0.5 text-ink-muted/70 transition-transform duration-200 details-caret" />
        </span>
      </summary>
      <ul className="ml-[3.15rem] mb-4 space-y-2 max-w-[56ch]">
        {exp.description.map((desc, idx) => (
          <li key={idx} className="flex gap-3 text-sm text-ink/70 leading-relaxed">
            <span className="flex-shrink-0 mt-2 block w-3 h-px bg-ink-muted/50" aria-hidden />
            <span>{desc}</span>
          </li>
        ))}
      </ul>
    </details>
  );
}

function MiniRow({ title, sub, meta, delay }: { title: string; sub: string; meta: string; delay: number }) {
  const [ref, style] = useRevealStyle(delay);
  // Two lines rather than one: the degree and issuer were being truncated
  // ("B.E. – Electr…") on phones when they shared a line with the title.
  return (
    <div ref={ref} className="py-3 border-b border-hairline first:border-t text-sm" style={style}>
      <span className="flex items-baseline justify-between gap-3">
        <span className="font-semibold text-ink">{title}</span>
        <span className="text-ink-muted/70 text-xs tabular flex-shrink-0 whitespace-nowrap">{meta}</span>
      </span>
      <span className="block mt-0.5 text-ink-muted text-xs">{sub}</span>
    </div>
  );
}

function Trajectory() {
  return (
    <section id="trajectory" className="relative py-8 md:py-12">
      <div className="max-w-4xl mx-auto px-6 md:px-10">
        <Reveal>
          <h2 className="font-display font-normal text-2xl text-ink tracking-tight">Experience</h2>
        </Reveal>

        <div className="mt-6 flex flex-col">
          {EXPERIENCES.map((exp, i) => (
            <React.Fragment key={i}>
              <ExperienceRow exp={exp} delay={i * 0.07} />
            </React.Fragment>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
          <div id="education">
            <Reveal>
              <h2 className="font-display font-normal text-xl text-ink tracking-tight">Education</h2>
            </Reveal>
            <div className="mt-3">
              {EDUCATION_DATA.map((e, i) => (
                <React.Fragment key={e.id}>
                  <MiniRow title={e.institution} sub={e.degree} meta={e.year} delay={i * 0.07} />
                </React.Fragment>
              ))}
            </div>
          </div>
          <div id="certifications">
            <Reveal>
              <h2 className="font-display font-normal text-xl text-ink tracking-tight">Certifications</h2>
            </Reveal>
            <div className="mt-3">
              {CERTIFICATIONS_DATA.map((c, i) => (
                <React.Fragment key={c.id}>
                  <MiniRow title={c.name} sub={c.issuer} meta={c.year} delay={i * 0.07} />
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   CONTACT
   ═══════════════════════════════════════════════════════════════ */
function Contact() {
  return (
    <section id="contact" className="relative py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-6 md:px-10">
        <Reveal>
          <div className="border-t border-hairline pt-10 md:pt-12">
            <h2 className="font-display font-normal text-2xl md:text-3xl text-ink tracking-tight">Contact</h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed" style={{ color: 'rgba(26,20,16,0.78)' }}>
              Have a project? Email is quickest. I'm also open to AI Product Management roles.
            </p>
            <a href="mailto:mahalegauravk@gmail.com" className="btn-pill mt-6 inline-flex">
              mahalegauravk@gmail.com
              <span className="btn-pill-icon"><EnvelopeSimple size={14} weight="light" /></span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PAGE ROOT + CSS keyframes
   ═══════════════════════════════════════════════════════════════ */
export default function Home() {
  usePageMeta(undefined, '/');
  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: none; }
        }
        details[open] .details-caret {
          transform: rotate(90deg);
        }
      `}</style>
      <div className="font-sans text-ink overflow-x-hidden">
        <Hero />
        {/* Phone browsers size the hero to the small viewport (toolbars shown),
            but show more once the toolbars collapse, and iOS Safari also draws
            the page behind its translucent toolbar. This band covers that
            difference so no part of the next section reaches the first screen.
            Zero height on desktop, where both viewports are the same. */}
        <div aria-hidden className="h-[calc(100lvh-100svh)]" />
        <WorkWithMe />
        <SelectedWork />
        <TechStack />
        <Trajectory />
        <Contact />
      </div>
    </>
  );
}
