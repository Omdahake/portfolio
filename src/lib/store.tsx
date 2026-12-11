import React, { createContext, useContext, useState } from 'react'

interface UIStoreContextType {
  isMenuOpen: boolean
  setMenuOpen: (open: boolean | ((prev: boolean) => boolean)) => void
  toggleMenu: () => void
}

const UIStoreContext = createContext<UIStoreContextType>({
  isMenuOpen: false,
  setMenuOpen: () => {},
  toggleMenu: () => {},
})

export const UIStoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev)
  }

  const setMenuOpen = (val: boolean | ((prev: boolean) => boolean)) => {
    setIsMenuOpen(val)
  }

  return (
    <UIStoreContext.Provider
      value={{ isMenuOpen, setMenuOpen, toggleMenu }}
    >
      {children}
    </UIStoreContext.Provider>
  )
}

export const useUIStore = () => useContext(UIStoreContext)
