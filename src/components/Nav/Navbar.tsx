import React from 'react'
import { navItems } from '@/lib/constants'
import { Link, usePathname } from '@/context/RouterContext'
import ThemeSwitch from '../shared/ThemeSwitch'
import MobileNavBar from '../shared/MobileNavbar'
import HamburgerMenu from '../shared/HamburgerMenu'

export const NavBar = () => {
  const path = usePathname()

  const getTabClass = (isActive: boolean) =>
    `relative w-fit overflow-hidden rounded-full px-3 py-2 text-sm transition-all ${
      isActive
        ? 'font-semibold text-black dark:text-white opacity-100'
        : 'text-neutral-500 hover:text-black dark:text-neutral-400 dark:hover:text-white opacity-75 hover:opacity-100'
    }`

  return (
    <div className="flex w-full flex-col justify-between p-4 md:px-10">
      <div className="flex w-full items-center justify-between">
        <Link href="/" className={getTabClass(path === '/')}>
          <span className="relative z-10">Home</span>
        </Link>
        <div className="flex flex-row-reverse items-center justify-between md:flex-row">
          <nav className="hidden gap-1 px-1 py-5 md:flex">
            {navItems.map(({ name, href }) => (
              <div key={name + href}>
                <Link className={getTabClass(path === href)} href={href}>
                  <span className="relative z-10">{name}</span>
                </Link>
              </div>
            ))}
          </nav>
          <HamburgerMenu />
          <ThemeSwitch />
        </div>
      </div>
      <MobileNavBar />
    </div>
  )
}

export default NavBar
