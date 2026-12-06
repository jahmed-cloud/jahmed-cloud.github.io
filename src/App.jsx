import { useEffect } from 'react';
import { Sun, Moon, ArrowUpRight, ArrowRight, Mail, Linkedin, Github, BookOpen, Download } from 'lucide-react';
import {
  PROFILE, SITE_NAME, AVAILABILITY, CURRENT_ROLE, HEADLINE, FOCUS, TOP_CERTS, MY_STATS, ARCHITECTURE_APPROACH, PRINCIPLES,
  FEATURED_PROJECTS, MORE_PROJECTS, MY_EXPERIENCE, MY_CERTIFICATIONS, MY_AWARD, TONES
} from './portfolio-data';
import { AI_GOVERNANCE, AI_REVIEW_NOTES } from './security-content';

const external = { target: '_blank', rel: 'noopener noreferrer' };
const NAV = [['work', 'Work'], ['experience', 'Experience'], ['approach', 'Approach'], ['contact', 'Contact']];
const email = PROFILE.links.email ? PROFILE.links.email.replace(/^mailto:/, '').split('?')[0] : '';
const initials = PROFILE.name.split(' ').map(part => part[0]).join('').slice(0, 2);

// Fade sections in as they scroll into view. The .js class is set in index.html, so
// without JavaScript (and for crawlers) everything is simply visible.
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

function useSystemTheme() {
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    function followSystem(event) {
      let saved;
      try { saved = localStorage.getItem('theme'); } catch { /* Storage may be unavailable. */ }
      if (!saved) document.documentElement.classList.toggle('dark', event.matches);
    }
    media.addEventListener('change', followSystem);
    return () => media.removeEventListener('change', followSystem);
  }, []);
}

function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle('dark');
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch { /* The theme still works without storage. */ }
  }
  return (
    <button type="button" onClick={toggle} aria-label="Switch between light and dark mode" title="Switch light / dark"
      className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-muted transition hover:bg-surface hover:text-fg">
      <Sun size={16} className="hidden dark:block" /><Moon size={16} className="dark:hidden" />
    </button>
  );
}

function SectionHeading({ id, index, label, title, children }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="font-mono text-xs text-accent">{index} / {label}</p>
        <h2 id={id} className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      </div>
      {children}
    </div>
  );
}

function statusDot(status) {
  if (status.startsWith('Open source')) return 'bg-ok';
  if (status === 'In development') return 'bg-amber-500';
  return 'bg-accent';
}

function ProjectCard({ project }) {
  const Icon = project.icon;
  const tone = TONES[project.tone] || TONES.blue;
  const link = project.github
    ? { href: project.github, text: 'Source on GitHub', ext: true }
    : project.demo ? { href: project.demo, text: 'Docker Hub', ext: true }
    : project.cta ? { href: project.cta.href, text: project.cta.text, ext: false } : null;
  return (
    <article className="card group flex flex-col p-6">
      <div className="flex items-start justify-between gap-3">
        <span className={`grid h-11 w-11 place-items-center rounded-xl ${tone.icon}`}><Icon size={20} aria-hidden="true" /></span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-xs text-muted">
          <span className={`h-1.5 w-1.5 rounded-full ${statusDot(project.status)}`} />{project.status}
        </span>
      </div>
      <h3 className="mt-5 text-lg font-semibold">{project.title}</h3>
      <p className="text-sm text-subtle">{project.tagline}</p>
      <p className="mt-3 text-[15px] leading-relaxed text-muted">{project.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
        {project.tech.slice(0, 5).map(t => <li key={t} className="rounded-md bg-surface px-2 py-0.5 font-mono text-[11px] text-muted">{t}</li>)}
      </ul>
      {link && (
        <a href={link.href} {...(link.ext ? external : {})} className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-medium text-accent">
          {link.text}<span className="sr-only"> for {project.title}</span>
          {link.ext ? <ArrowUpRight size={15} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /> : <ArrowRight size={15} className="transition group-hover:translate-x-0.5" />}
        </a>
      )}
    </article>
  );
}

export default function App() {
  useSystemTheme();
  useReveal();

  return <>
    <a className="skip-link" href="#main">Skip to content</a>

    <header className="sticky top-0 z-30 border-b border-line/70 bg-bg/80 backdrop-blur-md">
      <div className="wrap flex h-16 items-center gap-6">
        <a href="#top" className="flex items-center gap-2.5 font-semibold text-fg">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-fg font-mono text-xs text-bg">{initials}</span>
          <span className="hidden sm:inline">jahmed.cloud</span>
        </a>
        <nav aria-label="Main" className="ml-auto flex items-center gap-5 text-sm text-muted sm:gap-7">
          {NAV.map(([id, title]) => <a key={id} href={`#${id}`} className={`transition hover:text-fg ${id === 'approach' ? 'hidden sm:inline' : ''}`}>{title}</a>)}
        </nav>
        <ThemeToggle />
      </div>
    </header>

    <main id="main">
      {/* Intro */}
      <section id="top" className="relative overflow-hidden" aria-labelledby="profile-name">
        <div className="hero-glow" aria-hidden="true" />
        <div className="wrap relative grid gap-12 pb-16 pt-16 sm:pt-24 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-center">
          <div>
            <p className="enter inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 text-xs text-muted">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-60" /><span className="relative h-2 w-2 rounded-full bg-ok" /></span>
              {CURRENT_ROLE.title} · {CURRENT_ROLE.company}
            </p>
            <h1 id="profile-name" className="enter mt-6 text-5xl font-semibold tracking-tight sm:text-6xl">{PROFILE.name}</h1>
            <p className="enter mt-4 font-mono text-sm text-accent">{FOCUS}</p>
            <p className="enter mt-6 max-w-2xl text-lg leading-relaxed text-muted">{HEADLINE}</p>
            {AVAILABILITY && <p className="enter mt-4 text-sm text-ok">{AVAILABILITY}</p>}
            <div className="enter mt-8 flex flex-wrap items-center gap-3">
              {PROFILE.links.email && <a href={PROFILE.links.email} className="btn-primary"><Mail size={16} />Get in touch</a>}
              {PROFILE.links.linkedin && <a href={PROFILE.links.linkedin} {...external} className="btn-icon" aria-label="LinkedIn"><Linkedin size={17} /></a>}
              {PROFILE.links.github && <a href={PROFILE.links.github} {...external} className="btn-icon" aria-label="GitHub"><Github size={17} /></a>}
              {PROFILE.links.blog && <a href={PROFILE.links.blog} {...external} className="btn-icon" aria-label="Blog"><BookOpen size={17} /></a>}
              {PROFILE.links.resume && <a href={PROFILE.links.resume} download className="btn-secondary"><Download size={16} />Resume</a>}
            </div>
          </div>

          {/* At a glance, drawn as a dashed "trust boundary" */}
          <aside className="enter relative rounded-2xl border-2 border-dashed border-line bg-card/60 p-6 backdrop-blur-sm" aria-label="At a glance">
            <span className="absolute -top-2.5 left-5 bg-bg px-2 font-mono text-[11px] text-subtle">at a glance</span>
            <dl className="grid gap-4 text-sm sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-1">
              <div><dt className="glance-label">Role</dt><dd className="font-medium">{CURRENT_ROLE.title}</dd></div>
              <div><dt className="glance-label">Clouds</dt><dd className="flex gap-1.5">{['Azure', 'AWS', 'GCP'].map(c => <span key={c} className="rounded-md bg-surface px-2 py-0.5 font-mono text-xs">{c}</span>)}</dd></div>
              <div><dt className="glance-label">Certified</dt><dd className="font-mono text-xs leading-6 text-muted">{TOP_CERTS.join(' · ')}</dd></div>
              <div><dt className="glance-label">Based in</dt><dd>{CURRENT_ROLE.location}</dd></div>
            </dl>
          </aside>
        </div>

        {/* Key numbers */}
        <div className="wrap relative">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
            {MY_STATS.map(stat => (
              <div key={stat.label} className="flex flex-col-reverse justify-end bg-card px-6 py-6">
                <dt className="mt-1 text-sm text-muted">{stat.label}</dt>
                <dd className="text-3xl font-semibold tracking-tight">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="wrap reveal pt-28" aria-labelledby="work-heading">
        <SectionHeading id="work-heading" index="01" label="Work" title="Things I've built">
          {PROFILE.links.github && <a href={PROFILE.links.github} {...external} className="inline-flex items-center gap-1 text-sm font-medium text-accent">All repositories<ArrowUpRight size={15} /></a>}
        </SectionHeading>
        <div className="grid gap-5 md:grid-cols-2">{FEATURED_PROJECTS.map(p => <ProjectCard key={p.title} project={p} />)}</div>

        <h3 className="mb-4 mt-14 text-sm font-semibold uppercase tracking-wider text-subtle">Smaller tools</h3>
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {MORE_PROJECTS.map(p => {
            const Icon = p.icon;
            return (
              <li key={p.title} className="flex gap-3 border-t border-line py-4">
                <Icon size={18} className="mt-0.5 shrink-0 text-subtle" aria-hidden="true" />
                <div>
                  {p.link ? <a href={p.link} {...external} className="font-medium text-fg hover:text-accent">{p.title}</a> : <span className="font-medium">{p.title} <span className="text-xs font-normal text-subtle">· coming soon</span></span>}
                  <p className="mt-0.5 text-sm text-muted">{p.description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Experience */}
      <section id="experience" className="wrap reveal pt-28" aria-labelledby="experience-heading">
        <SectionHeading id="experience-heading" index="02" label="Experience" title="Where I've worked" />
        <ol className="relative ml-1.5 border-l border-line">
          {MY_EXPERIENCE.map((job, i) => (
            <li key={job.company} className="relative pb-12 pl-8 last:pb-0">
              <span className={`absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 border-bg ${i === 0 ? 'bg-accent ring-4 ring-accent/20' : 'bg-line'}`} aria-hidden="true" />
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="text-lg font-semibold">{job.role} <span className="font-normal text-muted">· {job.company}</span></h3>
                <p className="flex items-center gap-2 font-mono text-xs text-subtle">
                  {i === 0 && <span className="rounded-full bg-accent/10 px-2 py-0.5 font-sans font-medium text-accent">Now</span>}
                  {job.period}
                </p>
              </div>
              {job.team && <p className="mt-1 text-sm font-medium text-accent">{job.team}</p>}
              {job.previousRole && <p className="mt-1 text-sm text-subtle">Previously {job.previousRole}</p>}
              {job.description && <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted">{job.description}</p>}
              {job.highlights.length > 0 && (
                <ul className="mt-4 grid max-w-3xl gap-2 text-sm text-muted">
                  {job.highlights.map(item => <li key={item} className="tick">{item}</li>)}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* Approach */}
      <section id="approach" className="wrap reveal pt-28" aria-labelledby="approach-heading">
        <SectionHeading id="approach-heading" index="03" label="How I work" title="Rules I design by" />
        <div className="grid gap-5 sm:grid-cols-2">
          {PRINCIPLES.map((rule, i) => (
            <div key={rule.title} className="card p-6">
              <p className="font-mono text-xs text-accent">rule.{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-2 text-lg font-semibold">{rule.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{rule.text}</p>
            </div>
          ))}
        </div>
        <ol className="mt-12 grid gap-8 border-t border-line pt-10 md:grid-cols-3">
          {ARCHITECTURE_APPROACH.map((step, i) => (
            <li key={step.title}>
              <span className="grid h-8 w-8 place-items-center rounded-full border border-line font-mono text-xs text-accent">{i + 1}</span>
              <h3 className="mt-4 font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* AI governance */}
      <section id="ai-governance" className="wrap reveal pt-28" aria-labelledby="ai-heading">
        <SectionHeading id="ai-heading" index="04" label="AI governance" title="Making AI adoption accountable" />
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)]">
          <div>
            <p className="text-[15px] leading-relaxed text-muted">{AI_GOVERNANCE.intro}</p>
            <a href="/ai-governance-review.md" download className="btn-secondary mt-6"><Download size={16} />Review worksheet</a>
            <p className="mt-6 text-xs leading-relaxed text-subtle">
              Based on {AI_GOVERNANCE.references.map((ref, i) => <span key={ref.href}>{i > 0 && ' and '}<a href={ref.href} {...external} className="underline decoration-line underline-offset-2 hover:text-accent">{ref.label}</a></span>)}.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {AI_REVIEW_NOTES.map(note => (
              <div key={note.id} className="card p-5">
                <p className="font-mono text-xs uppercase tracking-wider text-accent">{note.label}</p>
                <h3 className="mt-2 font-semibold">{note.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{note.overview}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="credentials" className="wrap reveal pt-28" aria-labelledby="cert-heading">
        <SectionHeading id="cert-heading" index="05" label="Credentials" title="Certifications" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MY_CERTIFICATIONS.map(cert => (
            <li key={cert.code} className="card flex items-center gap-4 p-5">
              <span className="grid h-12 w-14 shrink-0 place-items-center rounded-lg bg-accent/10 font-mono text-xs font-medium text-accent">{cert.code}</span>
              <div><p className="text-sm font-medium leading-snug">{cert.name}</p><p className="text-xs text-subtle">{cert.issuer}</p></div>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-muted">{MY_AWARD}</p>
      </section>

      {/* Contact */}
      <section id="contact" className="wrap reveal pb-20 pt-28" aria-labelledby="contact-heading">
        <div className="relative overflow-hidden rounded-3xl bg-fg px-8 py-14 text-bg sm:px-14">
          <div className="contact-glow" aria-hidden="true" />
          <p className="relative font-mono text-xs opacity-70">06 / Contact</p>
          <h2 id="contact-heading" className="relative mt-3 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">Securing a cloud estate or setting up a CCoE?</h2>
          <p className="relative mt-4 max-w-xl opacity-75">Security architecture, landing zones, policy as code, identity or AI governance: if it's on your roadmap, I'm happy to compare notes.</p>
          <div className="relative mt-8 flex flex-wrap gap-3">
            {email && <a href={PROFILE.links.email} className="inline-flex items-center gap-2 rounded-full bg-bg px-5 py-2.5 text-sm font-medium text-fg transition hover:opacity-90"><Mail size={16} />{email}</a>}
            {PROFILE.links.linkedin && <a href={PROFILE.links.linkedin} {...external} className="inline-flex items-center gap-2 rounded-full border border-bg/30 px-5 py-2.5 text-sm font-medium transition hover:bg-bg/10"><Linkedin size={16} />LinkedIn</a>}
          </div>
          <p className="relative mt-10 text-sm opacity-60">Outside work: motorcycles and photography.</p>
        </div>
      </section>
    </main>

    <footer className="border-t border-dashed border-line">
      <div className="wrap flex flex-col gap-4 py-8 text-sm text-subtle md:flex-row md:items-start md:justify-between">
        <p className="max-w-xl leading-relaxed"><span className="font-medium text-muted">Why "{SITE_NAME}"?</span> In a threat model, a dashed line marks where trust changes: user to app, app to data, admin to cloud. That line is where I do my work.</p>
        <p className="shrink-0">© {new Date().getFullYear()} {PROFILE.name} · <a href="#top" className="hover:text-fg">Back to top</a></p>
      </div>
    </footer>
  </>;
}
