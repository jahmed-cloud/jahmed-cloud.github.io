// Runs after `vite build`:
// 1. injects the server-rendered App into dist/index.html
// 2. writes dist/llms-full.txt, the complete site content as plain Markdown for AI tools
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const indexPath = resolve(root, 'dist/index.html')
const ssrDir = resolve(root, 'dist-ssr')

const { render, data } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href)
const appHtml = render()

const template = readFileSync(indexPath, 'utf-8')
const placeholder = '<div id="root"></div>'
if (!template.includes(placeholder)) {
  throw new Error(`prerender: ${placeholder} not found in dist/index.html`)
}
// Questions and answers as FAQPage structured data, generated from the same content as the page
const faqLd = data.FAQ ? `<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org', '@type': 'FAQPage', '@id': 'https://jahmed.cloud/#faq',
  mainEntity: data.FAQ.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
}).split('<').join(String.fromCharCode(92) + 'u003c')}</script>
  </head>` : '</head>'
writeFileSync(indexPath, template.replace(placeholder, `<div id="root">${appHtml}</div>`).replace('</head>', faqLd))

const llmsFull = buildLlmsFull(data)
writeFileSync(resolve(root, 'dist/llms-full.txt'), llmsFull)
rmSync(ssrDir, { recursive: true, force: true })

console.log(`prerender: wrote ${appHtml.length} characters of HTML into dist/index.html`)
console.log(`prerender: wrote ${llmsFull.length} characters into dist/llms-full.txt`)

function buildLlmsFull(d) {
  const { PROFILE, SITE_NAME, CURRENT_ROLE, HEADLINE, POSITIONING, MY_STATS, FEATURED_PROJECTS, PROJECT_PROBLEMS,
    MORE_PROJECTS, PRINCIPLES, MY_EXPERIENCE, MY_CERTIFICATIONS, MY_AWARD, SKILL_GROUPS } = d
  const email = PROFILE.links.email ? PROFILE.links.email.replace(/^mailto:/, '') : ''
  const lines = []
  const add = (...l) => lines.push(...l)

  add(`# ${PROFILE.name} - ${PROFILE.tagline}`, '')
  add(`> ${HEADLINE}`, '')
  add(`${SITE_NAME} is the personal site of ${PROFILE.name} at https://jahmed.cloud/. This file contains the full site content in plain text.`, '')
  add(`- Current role: ${CURRENT_ROLE.title}${CURRENT_ROLE.team ? `, ${CURRENT_ROLE.team}` : ''}, ${CURRENT_ROLE.company}`)
  add(`- Location: ${CURRENT_ROLE.location}`)
  if (email) add(`- Email: ${email}`)
  for (const [name, url] of [['LinkedIn', PROFILE.links.linkedin], ['GitHub', PROFILE.links.github], ['Blog', PROFILE.links.blog]]) {
    if (url) add(`- ${name}: ${url}`)
  }
  add('', `## In one line`, '', POSITIONING, '')

  add('## Key numbers', '')
  for (const s of MY_STATS) add(`- ${s.value}: ${s.label}`)
  add('')

  add('## Flagship projects', '')
  for (const p of FEATURED_PROJECTS) {
    add(`### ${p.title} - ${p.tagline}`, '')
    add(`Status: ${p.status}`)
    if (p.github) add(`Source: ${p.github}`)
    if (p.demo) add(`Also: ${p.demo}`)
    add('')
    if (PROJECT_PROBLEMS[p.title]) add(`Problem: ${PROJECT_PROBLEMS[p.title]}`, '')
    add(`What it does: ${p.summary}`, '')
    for (const item of [...p.metrics, ...p.highlights]) add(`- ${item}`)
    add('', `Stack: ${p.tech.join(', ')}`, '')
  }

  if (d.SELECTED_WORK) {
    add('## Selected work', '')
    for (const w of d.SELECTED_WORK) {
      add(`### ${w.title} - ${w.summary}`, '', `${w.role} · ${w.at} · ${w.period}`, '')
      for (const p of w.points) add(`- ${p}`)
      add('', `Stack: ${w.stack.join(', ')}`, '')
    }
  }

  add('## More tools', '')
  for (const p of MORE_PROJECTS) add(`- ${p.title}${p.link ? ` (${p.link})` : ' (coming soon)'}: ${p.description}`)
  add('')

  add('## How I work', '')
  PRINCIPLES.forEach((p, i) => add(`${i + 1}. **${p.title}.** ${p.text} Seen in: ${p.seenIn.join(', ')}.`))
  add('')

  add('## Experience', '')
  for (const job of MY_EXPERIENCE) {
    add(`### ${job.role} - ${job.company}`, '', `${job.period} · ${job.location}`, '')
    if (job.team) add(`Team: ${job.team}`, '')
    if (job.previousRole) add(`Previously: ${job.previousRole}`, '')
    if (job.description) add(job.description)
    for (const h of job.highlights) add(`- ${h}`)
    add('')
  }

  add('## Certifications', '')
  for (const c of MY_CERTIFICATIONS) add(`- ${c.code}: ${c.name} (${c.issuer})`)
  add(`- ${MY_AWARD}`, '')

  if (d.TOOLKIT) {
    add('## Toolkit', '')
    for (const g of d.TOOLKIT) add(`- ${g.label}: ${g.items.join(', ')}`)
    add('')
  }

  if (d.FAQ) {
    add('## Questions and answers', '')
    for (const f of d.FAQ) add(`### ${f.q}`, '', f.a, '')
  }

  add('## Skills', '')
  for (const g of SKILL_GROUPS) add(`- ${g.title}: ${g.skills.join(', ')}`)
  add('')

  return lines.join('\n')
}
