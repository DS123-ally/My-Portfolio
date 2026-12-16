'use client'

import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { site } from '@/lib/site'
import { SiteShell } from '@/components/site/SiteShell'

export default function BlogView() {
  return (
    <SiteShell>
      <main id="top" className="relative z-10">
        <section className="shell px-6 pb-10 pt-14 sm:px-8 sm:pt-20">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
          >
            <ArrowLeft className="size-3.5" />
            Home
          </Link>

          <div className="mt-8 flex flex-wrap items-baseline justify-between gap-4">
            <h1 className="font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">Blog</h1>
            <span className="font-mono text-xs text-[var(--soft)]">
              {site.posts.length} {site.posts.length === 1 ? 'post' : 'posts'}
            </span>
          </div>
          <p className="project-copy mt-4 max-w-xl text-base leading-7">
            Notes on AI systems, retrieval, agent harnesses, and software architecture.
          </p>
        </section>

        <section aria-label="Articles" className="shell px-6 py-4 sm:px-8">
          {site.posts.length > 0 ? (
            <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {site.posts.map((post) => (
                <li key={post.title}>
                  <a
                    href={post.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid gap-2 py-7 transition-colors hover:text-[var(--fg)] sm:grid-cols-[88px_1fr_auto] sm:items-baseline"
                  >
                    <p className="font-mono text-xs text-[var(--soft)]">{post.date}</p>
                    <div>
                      <h2 className="font-serif text-2xl transition-colors group-hover:text-[var(--fg)]">
                        {post.title}
                      </h2>
                      {post.blurb && (
                        <p className="project-copy mt-3 max-w-xl text-base leading-7">{post.blurb}</p>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)] group-hover:text-[var(--fg)]">
                      Read
                      <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="border-y border-[var(--line)] py-8 font-mono text-sm text-[var(--soft)]">
              No posts yet.
            </p>
          )}
        </section>
      </main>
    </SiteShell>
  )
}
