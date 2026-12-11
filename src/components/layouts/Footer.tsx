import React from 'react'
import { cn } from '@/lib/utils'
import { Separator } from '../ui/Separator'

export const Footer = ({ footerWidth = 'max-w-3xl' }: { footerWidth?: string }) => {
  const year = String(new Date().getFullYear())

  return (
    <footer
      className={cn(
        'container mx-auto flex flex-col py-5 px-4 md:px-16 mt-auto',
        footerWidth
      )}
    >
      <Separator className="h-[0.5px] bg-emerald-900/60" />
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 py-4 text-sm font-semibold text-[#4B4B4B] dark:text-[#888]">
        <div className="flex items-center gap-1.5">
          <time dateTime={String(year)}>{year}</time>
          <span>©</span>
          <p>Om Dahake</p>
        </div>
        <p className="text-xs text-neutral-500 text-center sm:text-right">
          Backend Software Engineer · AWS Certified AI Practitioner
        </p>
      </div>
    </footer>
  )
}

export default Footer
