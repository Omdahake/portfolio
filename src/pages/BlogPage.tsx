import React from 'react'
import CdBack from '@/components/shared/CdBack'

export const BlogPage: React.FC = () => {
  return (
    <section className="space-y-2 py-5 md:mt-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">read my blogs</h1>
      </div>
      <p className="text-neutral-700 dark:text-neutral-300">
        I’ll be writing about topics like distributed systems, AWS serverless
        architectures, Spring Boot microservices, and AI systems with Claude API
        &amp; MCP.
      </p>
      <p className="text-neutral-700 dark:text-neutral-300">
        While I craft these posts, let’s connect—find me on{' '}
        <a
          href="https://www.linkedin.com/in/om-dahake/"
          className="wavvy underline-offset-2"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>{' '}
        for updates and insights!
      </p>
      <div className="mt-12">
        <CdBack />
      </div>
    </section>
  )
}

export default BlogPage
