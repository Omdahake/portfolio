import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Separator } from '../ui/Separator'
import { Link } from '@/context/RouterContext'

export const Intro = () => {
  return (
    <section className="mt-8 text-zinc-600 dark:text-zinc-400">
      <div className="space-y-5 text-left">
        <p>
          Hi, I&apos;m Om Dahake, a backend software engineer based in Pune,
          India. I build service-oriented APIs, microservices and serverless
          systems on{' '}
          <span className="bg-gradient-to-l from-purple-400 to-yellow-400 bg-clip-text text-transparent">
            AWS
          </span>{' '}
          with Java, Spring Boot and Python.
        </p>
        <p>
          I&apos;ve worked across the full delivery cycle: design, development,
          CI/CD deployment and production operation. My background covers
          distributed systems, data modeling in DynamoDB and PostgreSQL,
          authentication and authorization (Cognito, JWT, RBAC), and performance
          tuning.
        </p>
        <p>
          I&apos;m an{' '}
          <span className="font-medium text-zinc-800 dark:text-zinc-200">
            AWS Certified AI Practitioner
          </span>
          , and I use Claude Code, Kiro and the Claude API in my work, including
          an AI-powered code review project built on RAG and prompt engineering.
        </p>
        <p>
          I&apos;m open to Java Backend Developer roles in Pune, Bengaluru,
          Hyderabad or remote, and I can join immediately.
        </p>
        <div className="flex w-full items-center justify-center">
          <Separator className="w-14 bg-[#888]/40" />
        </div>
        <p className="flex flex-wrap items-center gap-x-1.5">
          <Link
            href="/work"
            className="group inline-flex items-center font-medium text-zinc-800 dark:text-zinc-200"
          >
            View my work
            <span className="relative ml-0.5 inline-block size-4 overflow-hidden">
              <ArrowUpRight className="size-4 transition-all duration-300 ease-in-out group-hover:-translate-y-full group-hover:translate-x-full" />
              <ArrowUpRight className="relative size-4 -translate-x-full transition-all duration-300 ease-in-out group-hover:-translate-y-full group-hover:translate-x-0" />
            </span>
          </Link>
          <span>·</span>
          <span>
            Connect with me on{' '}
            <a
              href="https://www.linkedin.com/in/om-dahake/"
              className="wavvy underline-offset-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>{' '}
            or drop an{' '}
            <a
              href="mailto:omdahake14@gmail.com"
              className="wavvy underline-offset-2"
            >
              email
            </a>
            .
          </span>
        </p>
      </div>
    </section>
  )
}

export default Intro
