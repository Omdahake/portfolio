import React from 'react'
import { useUIStore } from '@/lib/store'
import { Hamburger } from '../Icons/Hamburger'

export const HamburgerMenu = ({ className }: { className?: string }) => {
  const { isMenuOpen, toggleMenu } = useUIStore()

  return (
    <button
      className={`bg-transparent outline-none md:hidden ${className || ''}`}
      onClick={toggleMenu}
      aria-label="Toggle mobile menu"
    >
      <div className={`hamburger-icon pl-5 ${isMenuOpen ? 'open' : ''}`}>
        <Hamburger
          className="size-5 stroke-black dark:stroke-white"
          isOpen={isMenuOpen}
        />
      </div>
    </button>
  )
}

export default HamburgerMenu
