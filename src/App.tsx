import React from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { RouterProvider, usePathname } from './context/RouterContext'
import { UIStoreProvider } from './lib/store'
import Header from './components/layouts/Header'
import Footer from './components/layouts/Footer'
import ScrollToTopButton from './components/shared/ScrollToTop'

import HomePage from './pages/HomePage'
import WorkPage from './pages/WorkPage'
import ProjectsPage from './pages/ProjectsPage'
import AboutPage from './pages/AboutPage'
import BlogPage from './pages/BlogPage'

const MainContent: React.FC = () => {
  const path = usePathname()

  const renderPage = () => {
    switch (path) {
      case '/work':
        return <WorkPage />
      case '/projects':
        return <ProjectsPage />
      case '/about':
        return <AboutPage />
      case '/blog':
        return <BlogPage />
      case '/':
      default:
        return <HomePage />
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground transition-colors duration-300">
      <Header />
      <main className="container mx-auto flex flex-1 max-w-3xl flex-col px-4 py-5 md:px-16">
        {renderPage()}
      </main>
      <ScrollToTopButton />
      <Footer />
    </div>
  )
}

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <RouterProvider>
        <UIStoreProvider>
          <MainContent />
        </UIStoreProvider>
      </RouterProvider>
    </ThemeProvider>
  )
}

export default App
