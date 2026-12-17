import { Sun, Moon, Mail, Linkedin, Github, ArrowUpRight } from 'lucide-react';
import {
  PROFILE, PAGE_TITLE, HEADLINE, MY_PATH, WHAT_I_BRING, ABOUT_CLOSE, FEATURED_PROJECTS, MY_EXPERIENCE, MY_CERTIFICATIONS
} from './portfolio-data';

const external = { target: '_blank', rel: 'noopener noreferrer' };
const email = PROFILE.links.email ? PROFILE.links.email.replace(/^mailto:/, '').split('?')[0] : '';
const PROJECTS = FEATURED_PROJECTS.filter(p => p.title !== 'Privileged Access Workstations');

function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle('dark');
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch { /* The theme still works without storage. */ }
  }
  return (
    <button type="button" onClick={toggle} aria-label="Switch between light and dark mode" title="Switch light / dark"
      className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition hover:text-fg">
      <Sun size={15} className="hidden dark:block" /><Moon size={15} className="dark:hidden" />
    </button>
  );
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="border-t border-line py-12" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className="mb-6 text-sm font-semibold uppercase tracking-wider text-subtle">{title}</h2>
      {children}
    </section>
  );
}

export default function App() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>

    <header className="wrap flex h-16 items-center gap-6">
      <a href="#top" className="font-semibold text-fg">{PROFILE.name}</a>
      <nav aria-label="Sections" className="ml-auto hidden gap-6 text-sm text-muted sm:flex">
        <a href="#experience" className="hover:text-fg">Experience</a>
        <a href="#projects" className="hover:text-fg">Projects</a>
        <a href="#contact" className="hover:text-fg">Contact</a>
      </nav>
      <span className="ml-auto sm:ml-0"><ThemeToggle /></span>
    </header>

    <main id="main" className="wrap">
      {/* About */}
      <section id="top" className="pb-12 pt-10 sm:pt-16" aria-labelledby="name">
        <h1 id="name" className="text-4xl font-semibold tracking-tight sm:text-5xl">{PROFILE.name}</h1>
        <p className="mt-2 text-lg font-medium text-accent">{PAGE_TITLE}</p>
        <p className="mt-6 text-lg leading-relaxed">{HEADLINE}</p>
        <p className="mt-4 leading-relaxed text-muted">{MY_PATH}</p>

        <h2 className="mt-8 font-semibold">What I bring</h2>
        <ul className="mt-3 grid gap-2.5 text-muted">
          {WHAT_I_BRING.map(item => (
            <li key={item.label} className="flex gap-3">
              <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <span><strong className="font-medium text-fg">{item.label}:</strong> {item.text}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 leading-relaxed text-muted">{ABOUT_CLOSE}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          {email && <a href={PROFILE.links.email} className="btn-primary"><Mail size={16} />Email me</a>}
          {PROFILE.links.linkedin && <a href={PROFILE.links.linkedin} {...external} className="btn-ghost"><Linkedin size={16} />LinkedIn</a>}
          {PROFILE.links.github && <a href={PROFILE.links.github} {...external} className="btn-ghost"><Github size={16} />GitHub</a>}
        </div>
      </section>

      {/* Experience */}
      <Section id="experience" title="Experience">
        <ol className="grid gap-10">
          {MY_EXPERIENCE.map(job => (
            <li key={job.company}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-lg font-semibold">{job.role}</h3>
                <p className="text-sm text-subtle">{job.period}</p>
              </div>
              <p className="text-muted">{job.company}</p>
              {job.previousRole && <p className="mt-1 text-sm text-subtle">Promoted from {job.previousRole}</p>}
              {job.description && <p className="mt-3 leading-relaxed text-muted">{job.description}</p>}
              {job.highlights.length > 0 && (
                <ul className="mt-3 grid list-disc gap-1.5 pl-5 text-[15px] text-muted marker:text-accent">
                  {job.highlights.map(item => <li key={item}>{item}</li>)}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </Section>

      {/* Open-source projects */}
      <Section id="projects" title="Open-source projects">
        <ul className="grid gap-6">
          {PROJECTS.map(p => (
            <li key={p.title}>
              <h3 className="font-semibold">
                {p.github
                  ? <a href={p.github} {...external} className="inline-flex items-center gap-1 text-fg hover:text-accent">{p.title}<ArrowUpRight size={15} className="text-subtle" /></a>
                  : p.title}
                {p.status === 'In development' && <span className="ml-2 text-xs font-normal text-subtle">In development</span>}
              </h3>
              <p className="mt-1 leading-relaxed text-muted">{p.summary}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Certifications */}
      <Section id="certifications" title="Certifications">
        <ul className="grid gap-2 sm:grid-cols-2">
          {MY_CERTIFICATIONS.map(c => (
            <li key={c.code} className="flex gap-3"><span className="w-16 shrink-0 whitespace-nowrap font-semibold text-accent">{c.code}</span><span className="text-muted">{c.name}</span></li>
          ))}
        </ul>
      </Section>

      {/* Contact */}
      <Section id="contact" title="Contact">
        <p className="text-muted">Email <a href={PROFILE.links.email} className="font-medium text-accent hover:underline">{email}</a> or connect on <a href={PROFILE.links.linkedin} {...external} className="font-medium text-accent hover:underline">LinkedIn</a>.</p>
      </Section>
    </main>

    <footer className="wrap border-t border-line py-8 text-sm text-subtle">© {new Date().getFullYear()} {PROFILE.name}</footer>
  </>;
}
