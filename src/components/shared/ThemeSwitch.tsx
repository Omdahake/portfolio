import React, { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/context/ThemeContext'

export const ThemeSwitch = () => {
  const { resolvedTheme, toggleTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="size-10" />
  }

  return (
    <div className="flex items-center justify-center">
      <button
        aria-label="Switch theme"
        type="button"
        onClick={toggleTheme}
        className="ml-1 flex size-10 flex-col items-center justify-center overflow-hidden rounded-md font-medium duration-200 ease-in-out hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50"
      >
        {resolvedTheme === 'light' && <Moon size={15} />}
        {resolvedTheme === 'dark' && <Sun size={15} />}
      </button>
    </div>
  )
}

export default ThemeSwitch
