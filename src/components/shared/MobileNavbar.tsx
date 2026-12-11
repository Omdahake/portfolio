import React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useUIStore } from '@/lib/store'
import { navItems } from '@/lib/constants'
import { Link, usePathname } from '@/context/RouterContext'

export const MobileNavBar = () => {
  const path = usePathname()
  const { isMenuOpen, setMenuOpen } = useUIStore()

  return (
    <AnimatePresence mode="wait">
      {isMenuOpen && (
        <div className="absolute left-0 top-full w-full overflow-hidden py-2 z-50">
          <motion.nav
            initial={{
              y: '-100%',
              backdropFilter: 'blur(0px)',
            }}
            animate={{
              y: 0,
              backdropFilter: 'blur(10px)',
            }}
            exit={{
              y: '-100%',
              backdropFilter: 'blur(0px)',
              transition: { delay: 0.1, duration: 0.3 },
            }}
            transition={{ duration: 0.3 }}
            style={{ originY: 0 }}
            className="z-50 w-full rounded-b-2xl bg-white py-5 shadow-md dark:bg-black dark:shadow-emerald-900/30 md:hidden border-b border-border"
          >
            <div className="flex flex-col items-center justify-center space-y-5">
              {navItems.map(({ name, href }, index) => (
                <motion.div
                  key={name + href}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.1,
                      delay: 0.1 + 0.05 * (index + 1),
                    },
                  }}
                  exit={{
                    opacity: 0,
                    y: -10,
                  }}
                >
                  <Link
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className={`font-neu text-lg transition-all ${
                      path === href
                        ? 'font-bold text-black dark:text-white'
                        : 'text-neutral-500 hover:text-black dark:text-neutral-400 dark:hover:text-white'
                    }`}
                  >
                    {name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.nav>
        </div>
      )}
    </AnimatePresence>
  )
}

export default MobileNavBar
