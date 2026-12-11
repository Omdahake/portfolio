import React, { createContext, useContext, useState, useEffect } from 'react'

interface RouterContextType {
  path: string
  navigate: (to: string) => void
}

const RouterContext = createContext<RouterContextType>({
  path: '/',
  navigate: () => {},
})

const KNOWN_ROUTES = ['/work', '/projects', '/about', '/blog']

function getPathFromLocation(): string {
  if (typeof window === 'undefined') return '/'
  
  // Check hash route first (e.g. #/work or #work)
  const hash = window.location.hash.replace('#', '')
  if (hash) {
    const normalizedHash = hash.startsWith('/') ? hash : `/${hash}`
    for (const r of KNOWN_ROUTES) {
      if (normalizedHash === r || normalizedHash.startsWith(r)) return r
    }
  }

  // Check pathname (e.g. /work or /repo-name/work)
  let pathname = window.location.pathname
  if (pathname.length > 1 && pathname.endsWith('/')) {
    pathname = pathname.slice(0, -1)
  }

  for (const r of KNOWN_ROUTES) {
    if (pathname === r || pathname.endsWith(r)) {
      return r
    }
  }

  return '/'
}

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [path, setPath] = useState<string>(getPathFromLocation)

  useEffect(() => {
    const handlePopState = () => {
      setPath(getPathFromLocation())
    }
    window.addEventListener('popstate', handlePopState)
    window.addEventListener('hashchange', handlePopState)
    return () => {
      window.removeEventListener('popstate', handlePopState)
      window.removeEventListener('hashchange', handlePopState)
    }
  }, [])

  const navigate = (to: string) => {
    if (
      to.startsWith('http://') ||
      to.startsWith('https://') ||
      to.startsWith('mailto:') ||
      to.startsWith('tel:') ||
      to.endsWith('.pdf')
    ) {
      window.open(to, '_blank')
      return
    }

    const normalized = to.startsWith('/') ? to : `/${to}`
    setPath(normalized)

    // For GitHub Pages subfolders, use hash navigation if we are in a subpath, or pushState
    const isSubfolder = window.location.pathname.split('/').filter(Boolean).length > 0 && !KNOWN_ROUTES.includes(window.location.pathname)
    if (isSubfolder) {
      window.location.hash = normalized
    } else {
      window.history.pushState({}, '', normalized)
    }

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  )
}

export const useRouter = () => useContext(RouterContext)
export const usePathname = () => useContext(RouterContext).path

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  children: React.ReactNode
  className?: string
}

export const Link: React.FC<LinkProps> = ({ href, children, className, onClick, ...props }) => {
  const { navigate } = useRouter()

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e)
    if (
      !href.startsWith('http://') &&
      !href.startsWith('https://') &&
      !href.startsWith('mailto:') &&
      !href.startsWith('tel:') &&
      !href.endsWith('.pdf') &&
      !props.target
    ) {
      e.preventDefault()
      navigate(href)
    }
  }

  return (
    <a href={href} onClick={handleClick} className={className} {...props}>
      {children}
    </a>
  )
}
