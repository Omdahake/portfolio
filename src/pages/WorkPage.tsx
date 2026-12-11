import React from 'react'
import CdBack from '@/components/shared/CdBack'
import { ArrowUpRight, Award, ChevronRight, GraduationCap } from 'lucide-react'

export const WorkPage: React.FC = () => {
  return (
    <section className="py-5 dark:text-zinc-200 md:mt-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">my work</h1>

        <a
          href="./resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-around gap-3 rounded-xl border-2 border-dashed border-black bg-white px-4 py-2 text-sm font-semibold text-black transition-all duration-300 hover:translate-x-[-4px] hover:translate-y-[-4px] hover:rounded-none hover:shadow-[4px_4px_0px_black] active:translate-x-0 active:translate-y-0 active:rounded-2xl active:shadow-none dark:border-white dark:bg-black dark:text-gray-400 dark:hover:shadow-[4px_4px_0px_white]"
        >
          View Resume
          <ChevronRight className="size-5 stroke-black dark:stroke-gray-400" />
        </a>
      </div>
      <div className="space-y-4">
        <p>
          Backend engineer with about 1 year of experience building
          service-oriented APIs, event-driven microservices and serverless
          systems on AWS. Open to Java Backend Developer roles in Pune,
          Bengaluru, Hyderabad or remote, and available to join immediately.
        </p>
        <p>
          I&apos;ve worked across the full delivery cycle (design, development,
          CI/CD deployment and production operation) with Java, Spring Boot and
          Python.
        </p>
      </div>

      <hr className="my-6 border-neutral-100 dark:border-neutral-800" />

      {/* Experience */}
      <div className="space-y-8 text-sm">
        <div className="space-y-2">
          <div className="group flex items-center justify-start gap-3 overflow-hidden">
            <h2 className="text-2xl font-semibold">Atobic .</h2>
            <div className="relative size-5 -translate-x-4 -translate-y-1 overflow-hidden">
              <ArrowUpRight className="size-5 transition-all duration-300 ease-in-out group-hover:-translate-y-full group-hover:translate-x-full" />
              <ArrowUpRight className="relative size-5 -translate-x-full transition-all duration-300 ease-in-out group-hover:-translate-y-full group-hover:translate-x-0" />
            </div>
          </div>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Associate Software Product Engineer | Hyderabad | Jan 2026 – Sep 2026
          </p>
        </div>

        <p className="leading-relaxed">
          At Atobic, I built and operated distributed backend services,
          serverless systems, and cloud-native architectures:
        </p>
        <ul className="list-inside list-disc space-y-2.5 leading-relaxed">
          <li>
            <strong className="text-zinc-900 dark:text-zinc-100">
              Microservices:
            </strong>{' '}
            Built server-side business logic and REST APIs, with unit tests, for
            6 independently deployed Java and Spring Boot microservices, each on
            its own AWS Lambda, API Gateway and CDK stack. Owned 3 of them end
            to end from team designs, including React UIs and frontend–backend
            integration, and shipped through AWS beta to production.
          </li>
          <li>
            <strong className="text-zinc-900 dark:text-zinc-100">
              Document Management Service:
            </strong>{' '}
            Built a centralized service to standardize file handling across
            microservices, with reusable uploads, version management, deletion
            and automated cleanup of incomplete uploads, using S3 presigned URLs,
            DynamoDB and IAM role-based access.
          </li>
          <li>
            <strong className="text-zinc-900 dark:text-zinc-100">
              Authentication &amp; RBAC:
            </strong>{' '}
            Designed and built a centralized Cognito/JWT authentication and RBAC
            system. It replaced flat token-embedded permissions with a
            hierarchical resource:action model resolved server-side, and cut
            login latency by about 68% (3s to 960ms) by parallelizing
            independent calls.
          </li>
          <li>
            <strong className="text-zinc-900 dark:text-zinc-100">
              Data Migration:
            </strong>{' '}
            Migrated 6M+ legacy client records from PostgreSQL on Amazon EC2/EBS
            to DynamoDB in under 1 hour, designing a NoSQL-native schema and
            building a Python and AWS Glue ETL pipeline.
          </li>
          <li>
            <strong className="text-zinc-900 dark:text-zinc-100">
              Lambda Cold Starts:
            </strong>{' '}
            Reduced cold-start latency by about 42% (4s to a 2.3s maximum) by
            analyzing CloudWatch logs and tuning Spring Bean initialization and
            startup configuration with AWS SnapStart.
          </li>
          <li>
            <strong className="text-zinc-900 dark:text-zinc-100">
              Workflow Engine:
            </strong>{' '}
            Owned quality for a DAG-based workflow engine (Strategy pattern,
            dependency resolution, React Flow UI), finding and fixing failure
            cases before production release, including a concurrency race
            condition.
          </li>
          <li>
            <strong className="text-zinc-900 dark:text-zinc-100">
              AI-Assisted Development:
            </strong>{' '}
            Used Claude Code and Kiro for code generation, context lookup and
            refactoring, and set up Kiro steering files, skills and hooks to
            keep generated code to team standards.
          </li>
        </ul>
      </div>

      <hr className="my-8 border-neutral-100 dark:border-neutral-800" />

      {/* Education & Certifications */}
      <div className="space-y-6 text-sm">
        <h2 className="text-2xl font-semibold">education &amp; certifications</h2>

        <div className="space-y-4">
          <div className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
            <div className="flex items-center gap-2">
              <GraduationCap className="size-5 text-neutral-700 dark:text-neutral-300" />
              <h3 className="text-base font-semibold">
                Master of Computer Applications (MCA)
              </h3>
            </div>
            <p className="mt-1 text-neutral-600 dark:text-neutral-400">
              Department of Computer Science, Pune University (PUCSD)
            </p>
            <p className="text-xs text-neutral-500">
              Sep 2024 – Jun 2026 | CGPA 8.98
            </p>
          </div>

          <div className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
            <div className="flex items-center gap-2">
              <GraduationCap className="size-5 text-neutral-700 dark:text-neutral-300" />
              <h3 className="text-base font-semibold">
                Bachelor of Computer Applications (BCA)
              </h3>
            </div>
            <p className="mt-1 text-neutral-600 dark:text-neutral-400">
              Prof. Ramkrishna More Arts, Commerce &amp; Science College,
              Akurdi, Pune (Savitribai Phule Pune University)
            </p>
            <p className="text-xs text-neutral-500">
              Aug 2021 – Jun 2024 | CGPA 8.68
            </p>
          </div>

          <div className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-800">
            <div className="flex items-center gap-2">
              <Award className="size-5 text-amber-500" />
              <h3 className="text-base font-semibold">
                AWS Certified AI Practitioner (AIF-C01)
              </h3>
            </div>
            <p className="mt-1 text-neutral-600 dark:text-neutral-400">
              Amazon Web Services
            </p>
            <p className="text-xs text-neutral-500">Jul 2026 – Jul 2029</p>
          </div>
        </div>
      </div>

      <hr className="my-8 border-neutral-100 dark:border-neutral-800" />

      <p className="leading-relaxed">
        Passionate about distributed systems, serverless infrastructure, and
        high-performance engineering.
      </p>

      <CdBack />
    </section>
  )
}

export default WorkPage
