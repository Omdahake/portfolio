import React, { useState } from 'react'
import { ArrowRight, ChevronDown, Code2 } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import BlurFade from '../ui/BlurFade'
import { Link } from '@/context/RouterContext'

interface ProjectCardProps {
  imageSrc: string
  title: string
  tags: string[]
  timeline: string
  tagline: string
  bullets?: string[]
  delay: number
  sourceCodeHref: string
  liveDemoHref: string
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  imageSrc,
  title,
  tags,
  timeline,
  delay,
  tagline,
  bullets,
  sourceCodeHref,
  liveDemoHref,
}) => {
  const [showDetails, setShowDetails] = useState(false)
  const hasBullets = Boolean(bullets && bullets.length > 0)

  return (
    <BlurFade delay={delay}>
      <div className="flex flex-col gap-10 sm:flex-row">
        <a
          className="flex-1"
          href={liveDemoHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${title} project link`}
        >
          <div className="group relative flex cursor-pointer flex-col gap-1 rounded-lg border border-gray-400/50 bg-[#e8e4e7]/70 p-1 shadow-2xl backdrop-blur-sm dark:border-white/10 dark:bg-[#121212] dark:shadow-[#121212]/50">
            <div className="flex items-center justify-start">
              <div className="flex gap-1 px-1 py-[2px]">
                <div className="size-2 rounded-full bg-red-500/90 transition-all duration-300 group-hover:bg-red-500/90 sm:bg-zinc-300 dark:sm:bg-white/10" />
                <div className="size-2 rounded-full bg-yellow-500/90 transition-all duration-300 group-hover:bg-yellow-500/90 sm:bg-zinc-300 dark:sm:bg-white/10" />
                <div className="size-2 rounded-full bg-green-500/90 transition-all duration-300 group-hover:bg-green-500/90 sm:bg-zinc-300 dark:sm:bg-white/10" />
              </div>
              <div className="flex flex-1 justify-center">
                <div className="w-36 -translate-x-3 overflow-hidden truncate rounded bg-[#cfccce] text-center text-[8px] text-[#707070] backdrop-blur-3xl dark:bg-[#1b1b1b]">
                  {title}
                </div>
              </div>
            </div>

            <div className="flex h-56 justify-center overflow-hidden rounded-lg">
              <img
                alt={`${title} project preview`}
                className="size-full rounded-lg object-cover transition-all duration-300 hover:scale-105"
                src={imageSrc}
              />
            </div>
          </div>
        </a>
        <div className="flex-1 space-y-3 p-4">
          <h2 className="mb-2 text-xl font-semibold dark:text-white">
            {title}
          </h2>
          <p className="mb-2 text-xs text-gray-800 dark:text-gray-50">
            {timeline}
          </p>
          <p className="mb-4 text-xs leading-relaxed dark:text-slate-300">
            {tagline}
          </p>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <div
                className="rounded-lg bg-[#EBEBEB]/60 p-2 py-1 text-xs font-medium text-black before:mr-2 before:h-[90%] before:w-1 before:-translate-x-1 before:rounded-xl before:bg-zinc-800/90 before:text-transparent before:content-['f'] dark:bg-zinc-900/90 dark:text-white dark:before:bg-white"
                key={index}
              >
                {tag}
              </div>
            ))}
          </div>
          <div className="flex gap-4 pt-1">
            <Link
              href={sourceCodeHref}
              target={sourceCodeHref.startsWith('http') ? '_blank' : undefined}
              rel={sourceCodeHref.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={`${title} architecture link`}
              className="flex items-center justify-around gap-2 rounded-md bg-black/85 px-3 py-2 text-xs font-semibold text-white dark:bg-white dark:text-black hover:opacity-90 transition-opacity"
            >
              <Code2 className="inline-block size-4" />
              Architecture
            </Link>
            {hasBullets ? (
              <button
                type="button"
                onClick={() => setShowDetails((prev) => !prev)}
                aria-expanded={showDetails}
                aria-label={`Toggle ${title} details`}
                className="group flex items-center justify-around gap-2 rounded-md bg-black/85 px-3 py-2 text-xs font-semibold text-white dark:bg-white dark:text-black hover:opacity-90 transition-opacity"
              >
                {showDetails ? 'Hide Details' : 'Details'}
                <ChevronDown
                  className={`size-4 transition-transform duration-300 ${
                    showDetails ? 'rotate-180' : ''
                  }`}
                />
              </button>
            ) : (
              <a
                href={liveDemoHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title} details link`}
                className="group flex items-center justify-around gap-2 rounded-md bg-black/85 px-3 py-2 text-xs font-semibold text-white dark:bg-white dark:text-black hover:opacity-90 transition-opacity"
              >
                Details
                <ArrowRight className="size-4 rounded-full border border-transparent stroke-1 transition-all duration-300 ease-linear group-hover:-rotate-45 group-hover:border-slate-50 group-hover:stroke-[2px] dark:group-hover:border-slate-950" />
              </a>
            )}
          </div>
          <AnimatePresence initial={false}>
            {hasBullets && showDetails && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <ul className="mt-2 list-disc space-y-1.5 rounded-lg border border-zinc-200/80 bg-zinc-100/70 py-3 pl-7 pr-3 text-xs leading-relaxed text-zinc-700 dark:border-white/10 dark:bg-zinc-900/70 dark:text-slate-300">
                  {bullets!.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </BlurFade>
  )
}

export default ProjectCard
