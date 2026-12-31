'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Search } from 'lucide-react'
import { site } from '@/lib/site'
import { GithubHeatmap } from '@/components/site/GithubHeatmap'
import { SiteShell, useSiteShell } from '@/components/site/SiteShell'

const SKILL_TABS = ['All', 'Languages', 'Frontend', 'Backend', 'AI & Data', 'Cloud']

export default function SiteFrame() {
  return (
    <SiteShell>
      <HomeContent />
    </SiteShell>
  )
}

function HomeContent() {
  const { openPalette } = useSiteShell()
  const [skillTab, setSkillTab] = useState('All')
  const [activeTech, setActiveTech] = useState<string | null>(null)

  const skills = useMemo(() => {
    if (skillTab === 'All') return site.skills
    return site.skillGroups[skillTab] ?? []
  }, [skillTab])

  const contacts = [
    { label: 'GitHub', href: site.socials.github },
    { label: 'LinkedIn', href: site.socials.linkedin },
    { label: 'Mail', href: site.socials.email },
    { label: 'Phone', href: site.phoneHref },
    { label: 'Resume', href: site.resume },
    { label: 'Buy Me a Coffee', href: site.socials.buymeacoffee },
  ]

  return (
    <main id="top" className="relative z-10">
        <section className="shell px-6 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-24">
          <div className="flex flex-col-reverse items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="hero-title font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
                Hi, <span className="hero-name italic">{site.firstName}</span> Here
              </h1>
              <p className="mt-3 font-mono text-sm tracking-[0.12em] text-[var(--muted)]">{site.location}</p>
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={openPalette}
                  className="inline-flex items-center gap-2 font-mono text-xs text-[var(--muted)] hover:text-[var(--fg)]"
                >
                  <Search size={14} />
                  Explore the site
                  <span className="text-[var(--soft)]">Ctrl K</span>
                </button>
                <a
                  href={site.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)] hover:text-[var(--fg)]"
                >
                  Resume
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>
            <div className="relative size-28 shrink-0 overflow-hidden rounded-full border border-[var(--line)] bg-[var(--card)] sm:size-36">
              <Image
                src={site.photo}
                alt={site.name}
                fill
                priority
                sizes="144px"
                className="object-cover object-[center_18%]"
              />
            </div>
          </div>
        </section>

        <section id="about">
          <SectionTitle href="#about">About</SectionTitle>
          <div className="shell min-h-24 px-6 py-7 sm:px-8">
            <ul className="max-w-2xl space-y-5">
              {site.about.map((line) => (
                <li key={line} className="flex gap-3">
                  <span aria-hidden="true" className="text-[var(--soft)]">•</span>
                  <p className="project-copy text-base leading-7">{line}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="projects">
          <SectionTitle href="#projects" aside="( selected systems )">Projects</SectionTitle>
          <div className="shell px-6 pb-8 pt-2 sm:px-8">
            <div className="grid gap-4 md:grid-cols-2">
              {site.projects.map((project) => (
                <article key={project.title} className="group overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--card)] transition-colors hover:border-[var(--soft)]">
                  <div className="relative aspect-[16/9] overflow-hidden border-b border-[var(--line)] bg-[var(--chip)]">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={`${project.title} screenshot`}
                        width={1600}
                        height={748}
                        sizes="(min-width: 768px) 360px, 100vw"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                      />
                    ) : (
                      <div className="flex h-full items-end p-5">
                        <span className="font-serif text-3xl text-[var(--soft)]">{project.title}</span>
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                      <h4 className="font-serif text-xl sm:text-2xl">{project.title}</h4>
                      <span className="font-mono text-[11px] text-[var(--soft)]">{project.year}</span>
                    </div>
                    <p className="project-copy mt-2 text-sm leading-6">{project.blurb}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[10px]">
                      {project.stack.map((tech) => (
                        <button
                          key={tech}
                          type="button"
                          onClick={() => setActiveTech(activeTech === tech ? null : tech)}
                          className={`rounded border px-2 py-1 transition-colors ${activeTech === tech ? 'border-[var(--fg)] text-[var(--fg)]' : 'border-[var(--line)] text-[var(--muted)] hover:border-[var(--soft)] hover:text-[var(--fg)]'}`}
                        >
                          {tech}
                        </button>
                      ))}
                    </div>
                    {(project.links.live || project.links.source) && (
                      <div className="mt-4 flex flex-wrap gap-4 border-t border-[var(--line)] pt-3">
                        {project.links.live && (
                          <a
                            href={project.links.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)] hover:text-[var(--fg)]"
                          >
                            Live
                            <ArrowUpRight className="size-3.5" />
                          </a>
                        )}
                        {project.links.source && (
                          <a
                            href={project.links.source}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)] hover:text-[var(--fg)]"
                          >
                            GitHub
                            <ArrowUpRight className="size-3.5" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills">
          <SectionTitle href="#skills" aside="( select tab to filter )">Tech Stack</SectionTitle>
          <div className="shell px-6 py-6 sm:px-8">
            <div className="flex flex-wrap gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--chip)] p-1">
              {SKILL_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSkillTab(tab)}
                  className={`rounded-md px-3 py-1.5 text-[12px] ${
                    skillTab === tab ? 'bg-[var(--fg)] font-semibold text-[var(--bg)]' : 'text-[var(--muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-[var(--line)] bg-[var(--card)] px-3 py-1.5 font-mono text-[12px] text-[var(--muted)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="experience">
          <SectionTitle href="#experience">Experience</SectionTitle>
          <div className="shell px-6 py-6 sm:px-8">
            <ul className="divide-y divide-[var(--line)]">
              {site.experience.map((item) => (
                <li key={item.role + item.org} className="grid gap-2 py-6 sm:grid-cols-[160px_1fr]">
                  <p className="font-mono text-xs text-[var(--soft)]">{item.period}</p>
                  <div>
                    <h3 className="font-serif text-2xl">{item.role}</h3>
                    <p className="mt-1 font-mono text-xs text-[var(--muted)]">{item.org}</p>
                    <p className="project-copy mt-3 max-w-xl text-base leading-7">{item.blurb}</p>
                  </div>
                </li>
              ))}
            </ul>
            <h3 className="mb-4 mt-10 font-mono text-sm uppercase tracking-[0.12em] text-[var(--soft)]">Recognition</h3>
            <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {site.recognition.map((item) => {
                const inner = (
                  <>
                    <span className="shrink-0 font-serif text-xl">{item.label}</span>
                    <span className="project-copy text-sm sm:text-right">{item.detail}</span>
                  </>
                )
                return (
                  <li key={item.label}>
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className="flex flex-col gap-1 py-4 hover:text-[var(--fg)] sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                        {inner}
                      </a>
                    ) : (
                      <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">{inner}</div>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        <GithubHeatmap />

        <section id="contact">
          <SectionTitle href="#contact">Contact</SectionTitle>
          <div className="shell">
            <div className="grid grid-cols-2 border-b border-[var(--line)] sm:grid-cols-6 sm:border-b-0">
              {contacts.map((item, index) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') || item.href.endsWith('.pdf') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className={`flex items-center justify-center gap-2 border-[var(--line)] px-3 py-4 text-[13px] text-[var(--muted)] hover:bg-[var(--hover)] hover:text-[var(--fg)] ${
                    index < contacts.length - 1 ? 'sm:border-r' : ''
                  } ${index % 2 === 0 ? 'border-r sm:border-r' : ''} border-b sm:border-b-0`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="size-3.5" />
                </a>
              ))}
            </div>
          </div>
        </section>
    </main>
  )
}

function SectionTitle({
  href,
  children,
  aside,
  className = 'shell',
}: {
  href: string
  children: string
  aside?: string
  className?: string
}) {
  return (
    <div className={`${className} bg-[var(--bg)] px-6 py-3 sm:px-8`}>
      <div className="flex items-center justify-between gap-4">
        <a href={href} className="section-link font-serif text-2xl tracking-wide">
          {children}
        </a>
        {aside && <span className="hidden font-mono text-[10px] tracking-wider text-[var(--soft)] sm:inline">{aside}</span>}
      </div>
    </div>
  )
}
