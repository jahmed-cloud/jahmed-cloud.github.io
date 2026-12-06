import { useEffect, useState } from 'react';
import { Sun, Moon, ArrowUpRight, ArrowDown, Mail, Linkedin, Github, Plus, Download } from 'lucide-react';
import {
  PROFILE, SITE_NAME, CURRENT_ROLE, HERO_STATEMENT, HERO_INTRO, NOW_LINES, SELECTED_WORK, FEATURED_PROJECTS, MORE_PROJECTS,
  MY_EXPERIENCE, MY_CERTIFICATIONS, MY_AWARD, TOOLKIT, PRINCIPLES, FAQ
} from './portfolio-data';
import { AI_GOVERNANCE } from './security-content';

const external = { target: '_blank', rel: 'noopener noreferrer' };
const NAV = [['work', 'Work'], ['open-source', 'Open source'], ['experience', 'Experience'], ['contact', 'Contact']];
const email = PROFILE.links.email ? PROFILE.links.email.replace(/^mailto:/, '').split('?')[0] : '';
const initials = PROFILE.name.split(' ').map(part => part[0]).join('').slice(0, 2);
const MARQUEE = TOOLKIT.flatMap(group => group.items);
// 'top' and 'questions' are watched too, so no nav link stays lit over sections without one
const SECTION_IDS = ['top', ...NAV.map(([id]) => id), 'approach', 'questions'];
const OPEN_SOURCE = FEATURED_PROJECTS.filter(p => p.title !== 'Privileged Access Workstations');

/* ---------- small hooks ---------- */

// Fade sections in as they scroll into view. .js is set in index.html, so without
// JavaScript (and for crawlers) everything is simply visible.
function useReveal() {
  useEffect(() => {
    window.__appReady = true;
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('in')); return; }
    const io = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    items.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// Highlight the nav link of the section in view
function useActiveSection(ids) {
  const [active, setActive] = useState('');
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) setActive(entry.target.id);
    }), { rootMargin: '-45% 0px -50% 0px' });
    ids.forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

/* ---------- pieces ---------- */

function LocalTime() {
  // Rendered after load so the pre-rendered HTML and the first client render match
  const [time, setTime] = useState('');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="hidden items-center gap-1.5 font-mono text-[11px] text-subtle md:inline-flex" title="Local time in Bengaluru (IST)">
      <span className="uppercase tracking-wider">BLR</span><span className="tabular-nums text-fg">{time || '--:--'}</span>
    </span>
  );
}

function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle('dark');
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch { /* The theme still works without storage. */ }
  }
  return (
    <button type="button" onClick={toggle} aria-label="Switch between light and dark mode" title="Switch light / dark"
      className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-muted transition hover:border-accent/50 hover:text-fg">
      <Sun size={15} className="hidden dark:block" /><Moon size={15} className="dark:hidden" />
    </button>
  );
}

// Big two-part section heading: label on top, statement left, short note right
function SectionHead({ id, index, label, children, note }) {
  return (
    <div className="mb-12 grid gap-8 border-t border-line pt-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end">
      <div>
        <p className="kicker"><span className="text-accent">{index}</span> {label}</p>
        <h2 id={id} className="mt-8 text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">{children}</h2>
      </div>
      {note && <p className="max-w-md text-[15px] leading-relaxed text-muted lg:justify-self-end">{note}</p>}
    </div>
  );
}

const Em = ({ children }) => <em className="serif-em">{children}</em>;

function WorkRow({ item, index }) {
  return (
    <details className="work-row group border-b border-line">
      <summary className="grid cursor-pointer list-none grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-x-4 py-6 sm:grid-cols-[3rem_minmax(0,1.1fr)_minmax(0,1fr)_8rem_2rem]">
        <span className="font-mono text-xs text-subtle">{String(index + 1).padStart(2, '0')}</span>
        <span className="text-xl font-medium tracking-tight transition group-hover:text-accent sm:text-2xl">{item.title}</span>
        <span className="hidden text-sm text-muted sm:block">{item.summary}</span>
        <span className="hidden text-right font-mono text-xs text-subtle sm:block">{item.period}</span>
        <Plus size={18} className="plus justify-self-end text-subtle transition-transform duration-300" aria-hidden="true" />
      </summary>
      <div className="grid gap-6 pb-8 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-x-4">
        <span aria-hidden="true" className="hidden sm:block" />
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)]">
          <div className="space-y-4 text-sm">
            <p className="text-muted sm:hidden">{item.summary} · {item.period}</p>
            <div><p className="kicker">Role</p><p className="mt-1">{item.role}</p></div>
            <div><p className="kicker">At</p><p className="mt-1">{item.at}</p></div>
            <ul className="flex flex-wrap gap-1.5 pt-1" aria-label="Technologies">
              {item.stack.map(t => <li key={t} className="chip">{t}</li>)}
            </ul>
          </div>
          <ul className="grid content-start gap-2.5 text-[15px] leading-relaxed text-muted">
            {item.points.map(point => <li key={point} className="dash">{point}</li>)}
          </ul>
        </div>
      </div>
    </details>
  );
}

/* ---------- page ---------- */

export default function App() {
  useReveal();
  const active = useActiveSection(SECTION_IDS);

  return <>
    <a className="skip-link" href="#main">Skip to content</a>

    <header className="sticky top-0 z-30 border-b border-line/60 bg-bg/75 backdrop-blur-md">
      <div className="wrap flex h-16 items-center gap-6">
        <a href="#top" className="flex items-center gap-2.5 text-sm font-medium text-fg" aria-label={`${PROFILE.name}, back to top`}>
          <span className="grid h-8 w-8 place-items-center rounded-full border border-dashed border-accent/60 font-mono text-[11px] text-accent">{initials}</span>
          <span className="hidden sm:inline">{PROFILE.name}</span>
        </a>
        <nav aria-label="Sections" className="ml-auto flex items-center gap-5 text-sm sm:gap-7">
          {NAV.map(([id, title], i) => (
            <a key={id} href={`#${id}`} className={`nav-link ${active === id ? 'is-active' : ''} ${id === 'open-source' || id === 'experience' ? 'hidden md:inline-flex' : 'inline-flex'}`}>
              <span className="hidden font-mono text-[10px] text-subtle lg:inline">0{i + 1}</span>{title}
            </a>
          ))}
        </nav>
        <LocalTime />
        <ThemeToggle />
      </div>
    </header>

    <main id="main">
      {/* ---------- Hero ---------- */}
      <section id="top" className="relative overflow-hidden" aria-labelledby="hero-heading">
        <div className="hero-bg" aria-hidden="true">
          <svg viewBox="0 0 600 600" className="boundaries">
            {[0, 1, 2, 3, 4, 5].map(i => <rect key={i} x={40 + i * 40} y={40 + i * 40} width={520 - i * 80} height={520 - i * 80} rx={36 - i * 4} />)}
          </svg>
        </div>
        <div className="wrap relative pb-14 pt-10">
          <div className="enter flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4 font-mono text-[11px] uppercase tracking-wider text-subtle">
            <span><span className="text-fg">{PROFILE.name}</span> · {CURRENT_ROLE.title}</span>
            <span className="hidden sm:inline">{CURRENT_ROLE.location}</span>
            <span>{SITE_NAME} · {new Date().getFullYear()}</span>
          </div>

          <h1 id="hero-heading" className="enter mt-14 max-w-5xl text-[2.6rem] font-medium leading-[1.04] tracking-[-0.035em] sm:mt-20 sm:text-6xl lg:text-[5.4rem]">
            {HERO_STATEMENT.map((part, i) => typeof part === 'string' ? <span key={i}>{part}</span> : <Em key={i}>{part.em}</Em>)}
          </h1>

          <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end">
            <div className="enter">
              <p className="max-w-2xl text-lg leading-relaxed text-muted">{HERO_INTRO}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {email && <a href={PROFILE.links.email} className="btn-primary"><Mail size={16} />Email me</a>}
                <a href="#work" className="btn-ghost">See the work<ArrowDown size={15} /></a>
              </div>
            </div>
            <dl className="enter grid gap-4 border-l border-dashed border-line pl-6 text-sm">
              {NOW_LINES.map(line => (
                <div key={line.label} className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-3">
                  <dt className="kicker pt-0.5">{line.label}</dt><dd>{line.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Toolkit ticker */}
        <div className="marquee border-y border-line py-4" aria-label="Toolkit">
          <div className="marquee-track">
            {[0, 1].map(copy => (
              <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1 ? 'true' : undefined}>
                {MARQUEE.map(item => <li key={item} className="flex items-center whitespace-nowrap px-5 font-mono text-xs uppercase tracking-wider text-muted">{item}<span className="ml-10 text-accent" aria-hidden="true">◇</span></li>)}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 01 Work ---------- */}
      <section id="work" className="wrap reveal pt-28" aria-labelledby="work-heading">
        <SectionHead id="work-heading" index="01" label="Selected work"
          note="Ten years of identity and cloud security, most of it inside large Microsoft estates: landing zones, Zero Trust, privileged access and governance. Open a row for the details.">
          Guardrails for <Em>real</Em> cloud estates.
        </SectionHead>
        <div className="border-t border-line">{SELECTED_WORK.map((item, i) => <WorkRow key={item.title} item={item} index={i} />)}</div>
      </section>

      {/* ---------- 02 Open source ---------- */}
      <section id="open-source" className="wrap reveal pt-32" aria-labelledby="oss-heading">
        <SectionHead id="oss-heading" index="02" label="Open source"
          note="Outside the day job I build tools for the problems I keep meeting: identity drift, unmanaged Azure Policy and cloud waste. Most of them are open source.">
          Tools I build <Em>in the open.</Em>
        </SectionHead>
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
          {OPEN_SOURCE.map(p => {
            const Icon = p.icon;
            const href = p.github || p.demo;
            const Tag = href ? 'a' : 'div';
            return (
              <li key={p.title} className="bg-bg md:[&:nth-child(odd):last-child]:col-span-2">
                <Tag {...(href ? { href, ...external } : {})} className="group flex h-full gap-4 p-6 transition hover:bg-surface/60">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line text-accent"><Icon size={18} aria-hidden="true" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-start justify-between gap-3">
                      <span className="text-lg font-medium">{p.title}</span>
                      {href && <ArrowUpRight size={16} className="mt-1 shrink-0 text-subtle transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />}
                    </span>
                    <span className="kicker mt-0.5 block">{p.tagline}</span>
                    <span className="mt-3 block text-sm leading-relaxed text-muted">{p.summary}</span>
                    <span className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-subtle">
                      <span className={p.status.startsWith('Open source') ? 'text-accent' : ''}>● {p.status}</span>
                      {p.metrics.slice(0, 2).map(m => <span key={m}>{m}</span>)}
                    </span>
                  </span>
                </Tag>
              </li>
            );
          })}
        </ul>
        <h3 className="kicker mb-2 mt-14">Smaller tools</h3>
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {MORE_PROJECTS.map(p => (
            <li key={p.title} className="flex items-baseline justify-between gap-4 border-b border-line py-3.5 text-sm">
              <span className="min-w-0">
                {p.link ? <a href={p.link} {...external} className="font-medium text-fg hover:text-accent">{p.title}</a> : <span className="font-medium">{p.title}</span>}
                <span className="mt-0.5 block text-muted">{p.description}</span>
              </span>
              {!p.link && <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-subtle">Soon</span>}
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- 03 Experience ---------- */}
      <section id="experience" className="wrap reveal pt-32" aria-labelledby="exp-heading">
        <SectionHead id="exp-heading" index="03" label="Experience"
          note="From enterprise support at Lenovo to a Cloud Center of Excellence, with Microsoft partners and EY in between. Newest first.">
          Six companies, one <Em>thread:</Em> access.
        </SectionHead>
        <ol className="border-t border-line">
          {MY_EXPERIENCE.map(j => (
            <li key={j.company} className="grid gap-2 border-b border-line py-7 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8">
              <p className="font-mono text-xs text-subtle">{j.period}</p>
              <div>
                <h3 className="text-xl font-medium tracking-tight">{j.role}</h3>
                <p className="mt-1 text-sm text-muted">{j.company}{j.team ? ` · ${j.team}` : ''} · {j.location}</p>
                {j.previousRole && <p className="mt-1 text-sm text-subtle">Previously {j.previousRole}</p>}
                {j.description && <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted">{j.description}</p>}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <div>
            <h3 className="kicker mb-4">Certifications</h3>
            <ul className="border-t border-line">
              {MY_CERTIFICATIONS.map(c => (
                <li key={c.code} className="grid grid-cols-[5rem_minmax(0,1fr)_auto] items-baseline gap-3 border-b border-line py-3 text-sm">
                  <span className="font-mono text-xs text-accent">{c.code}</span><span>{c.name}</span><span className="text-xs text-subtle">{c.issuer}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted">{MY_AWARD}</p>
          </div>
          <div>
            <h3 className="kicker mb-4">What I use</h3>
            <dl className="border-t border-line">
              {TOOLKIT.map(g => (
                <div key={g.label} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3 border-b border-line py-3 text-sm">
                  <dt className="kicker pt-0.5">{g.label}</dt><dd className="text-muted">{g.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ---------- 04 Approach ---------- */}
      <section id="approach" className="wrap reveal pt-32" aria-labelledby="rules-heading">
        <SectionHead id="rules-heading" index="04" label="How I work"
          note="Four ideas that show up in every design, script and review I do, including how I approach AI.">
          Rules I <Em>design</Em> by.
        </SectionHead>
        <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {PRINCIPLES.map((rule, i) => (
            <li key={rule.title} className="bg-bg p-7">
              <p className="font-mono text-xs text-accent">rule_{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-3 text-xl font-medium tracking-tight">{rule.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{rule.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-col gap-5 rounded-2xl border border-dashed border-line p-7 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="kicker text-accent">AI governance</p>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{AI_GOVERNANCE.intro}</p>
          </div>
          <a href="/ai-governance-review.md" download className="btn-ghost shrink-0"><Download size={15} />Review worksheet</a>
        </div>
      </section>

      {/* ---------- 05 Questions ---------- */}
      <section id="questions" className="wrap reveal pt-32" aria-labelledby="faq-heading">
        <SectionHead id="faq-heading" index="05" label="Questions">Quick <Em>answers.</Em></SectionHead>
        <div className="border-t border-line">
          {FAQ.map(item => (
            <details key={item.q} className="work-row group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium tracking-tight transition hover:text-accent sm:text-xl">
                {item.q}<Plus size={18} className="plus shrink-0 text-subtle transition-transform duration-300" aria-hidden="true" />
              </summary>
              <p className="max-w-3xl pb-6 text-[15px] leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ---------- 06 Contact ---------- */}
      <section id="contact" className="wrap reveal pb-24 pt-32" aria-labelledby="contact-heading">
        <div className="relative overflow-hidden rounded-3xl border border-line px-7 py-16 sm:px-14 sm:py-20">
          <div className="contact-bg" aria-hidden="true" />
          <p className="kicker relative"><span className="text-accent">06</span> Contact</p>
          <h2 id="contact-heading" className="relative mt-8 max-w-3xl text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
            Have a cloud to <Em>secure?</Em>
          </h2>
          <p className="relative mt-6 max-w-xl text-[15px] leading-relaxed text-muted">Landing zones, policy as code, identity, a new CCoE or AI governance: if it's on your roadmap, I'm happy to compare notes.</p>
          {email && <a href={PROFILE.links.email} className="relative mt-10 inline-block text-2xl font-medium tracking-tight underline decoration-accent/50 decoration-1 underline-offset-8 transition hover:decoration-accent sm:text-4xl">{email}</a>}
          <div className="relative mt-10 flex flex-wrap gap-3">
            {PROFILE.links.linkedin && <a href={PROFILE.links.linkedin} {...external} className="btn-ghost"><Linkedin size={15} />LinkedIn</a>}
            {PROFILE.links.github && <a href={PROFILE.links.github} {...external} className="btn-ghost"><Github size={15} />GitHub</a>}
            {PROFILE.links.blog && <a href={PROFILE.links.blog} {...external} className="btn-ghost">Blog<ArrowUpRight size={15} /></a>}
          </div>
        </div>
      </section>
    </main>

    <footer className="border-t border-dashed border-line">
      <div className="wrap flex flex-col gap-4 py-8 text-sm text-subtle md:flex-row md:items-start md:justify-between">
        <p className="max-w-xl leading-relaxed"><span className="text-muted">Why "{SITE_NAME}"?</span> In a threat model, a dashed line marks where trust changes: user to app, app to data, admin to cloud. That line is where I do my work.</p>
        <p className="shrink-0 font-mono text-xs">© {new Date().getFullYear()} {PROFILE.name} · <a href="#top" className="hover:text-fg">Top ↑</a></p>
      </div>
    </footer>
  </>;
}
