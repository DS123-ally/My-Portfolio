import type { Metadata } from 'next'
import BlogView from '@/components/site/BlogView'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Articles by Dinesh Seervi on AI systems, retrieval, agent harnesses, and software architecture.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Blog · Dinesh Seervi',
    description: 'Articles by Dinesh Seervi on AI systems, retrieval, agent harnesses, and software architecture.',
    type: 'website',
    url: '/blog',
  },
}

export default function BlogPage() {
  return <BlogView />
}
