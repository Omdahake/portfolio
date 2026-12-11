import React from 'react'
import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import App from '@/App'
import { topProjects, navItems } from '@/lib/constants'

function renderAtPath(pathname = '/') {
  window.history.pushState({}, '', pathname)
  window.location.hash = ''
  return render(<App />)
}

describe('Portfolio Application', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.className = 'dark'
    window.history.pushState({}, '', '/')
    window.location.hash = ''
  })

  describe('Header & Navigation', () => {
    it('renders Home tab on the left and Work, Projects, Blog, About tabs without Playground or Logo', () => {
      renderAtPath('/')

      const homeLink = screen.getByRole('link', { name: 'Home' })
      expect(homeLink).toHaveAttribute('href', '/')

      for (const item of navItems) {
        const link = screen.getByRole('link', { name: item.name })
        expect(link).toHaveAttribute('href', item.href)
      }

      expect(screen.queryByRole('link', { name: 'Playground' })).not.toBeInTheDocument()
    })

    it('navigates between all tabs and back to Home', () => {
      renderAtPath('/')

      // Navigate to Work
      fireEvent.click(screen.getByRole('link', { name: 'Work' }))
      expect(screen.getByRole('heading', { name: 'my work' })).toBeInTheDocument()

      // Navigate to Projects
      fireEvent.click(screen.getByRole('link', { name: 'Projects' }))
      expect(screen.getByRole('heading', { name: 'Projects' })).toBeInTheDocument()

      // Navigate to Blog
      fireEvent.click(screen.getByRole('link', { name: 'Blog' }))
      expect(screen.getByRole('heading', { name: 'read my blogs' })).toBeInTheDocument()

      // Navigate to About
      fireEvent.click(screen.getByRole('link', { name: 'About' }))
      expect(screen.getByRole('heading', { name: 'about me' })).toBeInTheDocument()

      // Navigate back to Home via Home tab
      fireEvent.click(screen.getByRole('link', { name: 'Home' }))
      expect(screen.getByRole('heading', { name: 'Om Dahake' })).toBeInTheDocument()
    })

    it('opens mobile navigation menu via HamburgerMenu', () => {
      renderAtPath('/')
      const menuBtn = screen.getByRole('button', { name: /toggle mobile menu/i })
      fireEvent.click(menuBtn)

      // Mobile menu duplicates navItems links
      const workLinks = screen.getAllByRole('link', { name: 'Work' })
      expect(workLinks.length).toBeGreaterThanOrEqual(2)
    })
  })

  describe('Home Page', () => {
    it('renders updated hero heading, bio, links, and has no Bento section', () => {
      renderAtPath('/')

      expect(screen.getByRole('heading', { name: 'Om Dahake' })).toBeInTheDocument()
      expect(
        screen.getByText('Backend Software Engineer | AWS Certified AI Practitioner')
      ).toBeInTheDocument()
      expect(
        screen.getByText(/backend software engineer based in Pune, India/i)
      ).toBeInTheDocument()
      expect(
        screen.getByText(/Claude Code, Kiro and the Claude API/i)
      ).toBeInTheDocument()
      expect(
        screen.getByText(/open to Java Backend Developer roles in Pune, Bengaluru, Hyderabad or remote/i)
      ).toBeInTheDocument()

      expect(screen.getByRole('link', { name: /view my work/i })).toHaveAttribute('href', '/work')
      expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
        'href',
        'https://www.linkedin.com/in/om-dahake/'
      )
      expect(screen.getByRole('link', { name: 'email' })).toHaveAttribute(
        'href',
        'mailto:omdahake14@gmail.com'
      )

      // Bento removed
      expect(screen.queryByText('Highlights & Impact')).not.toBeInTheDocument()
      expect(screen.queryByText('Anthropic')).not.toBeInTheDocument()
    })
  })

  describe('Work Page', () => {
    it('renders updated work summary, Atobic experience, education CGPAs, and AWS certification', () => {
      renderAtPath('/work')

      expect(screen.getByRole('heading', { name: 'my work' })).toBeInTheDocument()
      expect(screen.getByRole('link', { name: /view resume/i })).toHaveAttribute(
        'href',
        './resume.pdf'
      )

      expect(
        screen.getByText(/Backend engineer with about 1 year of experience/i)
      ).toBeInTheDocument()
      expect(
        screen.getByText('Associate Software Product Engineer | Hyderabad | Jan 2026 – Sep 2026')
      ).toBeInTheDocument()

      expect(screen.getByText(/Document Management Service:/i)).toBeInTheDocument()
      expect(screen.getByText(/Authentication & RBAC:/i)).toBeInTheDocument()
      expect(screen.getByText(/AI-Assisted Development:/i)).toBeInTheDocument()

      // Education & CGPAs
      expect(
        screen.getByText('Master of Computer Applications (MCA)')
      ).toBeInTheDocument()
      expect(screen.getByText('Sep 2024 – Jun 2026 | CGPA 8.98')).toBeInTheDocument()
      expect(
        screen.getByText('Bachelor of Computer Applications (BCA)')
      ).toBeInTheDocument()
      expect(screen.getByText('Aug 2021 – Jun 2024 | CGPA 8.68')).toBeInTheDocument()

      // Certification without Anthropic
      expect(
        screen.getByText('AWS Certified AI Practitioner (AIF-C01)')
      ).toBeInTheDocument()
      expect(screen.queryByText(/Anthropic/i)).not.toBeInTheDocument()
    })
  })

  describe('Projects Page', () => {
    it('renders all 5 projects in timeline order with Architecture links and toggles Details on click', async () => {
      renderAtPath('/projects')

      expect(screen.getByRole('heading', { name: 'Projects' })).toBeInTheDocument()
      expect(screen.queryByText('Shipping More Soon')).not.toBeInTheDocument()

      const headings = screen.getAllByRole('heading', { level: 2 }).map((el) => el.textContent)
      expect(headings).toEqual([
        "Projects I've crafted.",
        'Top Projects',
        'AI Code Review & Generation',
        'Custom Virtual Filesystem in C',
        'EduLink – Multi-Channel Education Message System',
        'Block-Based Search Engine (Paging-Inspired Architecture)',
        'English–Devanagari Transliteration Engine',
      ])

      // Verify Architecture links point to expected GitHub repositories
      expect(
        screen.getByRole('link', { name: 'Custom Virtual Filesystem in C architecture link' })
      ).toHaveAttribute('href', 'https://github.com/Omdahake/filesystem')
      expect(
        screen.getByRole('link', {
          name: 'EduLink – Multi-Channel Education Message System architecture link',
        })
      ).toHaveAttribute('href', 'https://github.com/Omdahake/Telegram_bot----web-interface')
      expect(
        screen.getByRole('link', {
          name: 'Block-Based Search Engine (Paging-Inspired Architecture) architecture link',
        })
      ).toHaveAttribute('href', 'https://github.com/Omdahake/M1_M2_block_search')
      expect(
        screen.getByRole('link', {
          name: 'English–Devanagari Transliteration Engine architecture link',
        })
      ).toHaveAttribute('href', 'https://github.com/Omdahake/Transliteration_engine')

      // Bullet details must be hidden initially
      expect(
        screen.queryByText(/Wrote structured SKILL\.md standards/i)
      ).not.toBeInTheDocument()
      expect(
        screen.queryByText(/Exposed it through a CLI and a FUSE bridge/i)
      ).not.toBeInTheDocument()

      // Tap Details on AI Code Review & Generation
      const aiDetailsBtn = screen.getByRole('button', {
        name: 'Toggle AI Code Review & Generation details',
      })
      fireEvent.click(aiDetailsBtn)
      expect(
        await screen.findByText(/Wrote structured SKILL\.md standards/i)
      ).toBeInTheDocument()
      expect(aiDetailsBtn).toHaveTextContent('Hide Details')

      // Tap Hide Details to collapse
      fireEvent.click(aiDetailsBtn)
      await waitFor(() => {
        expect(
          screen.queryByText(/Wrote structured SKILL\.md standards/i)
        ).not.toBeInTheDocument()
      })

      // Verify all project thumbnails in constants match rendered img srcs
      for (const project of topProjects) {
        const img = screen.getByAltText(`${project.title} project preview`)
        expect(img).toHaveAttribute('src', project.imageSrc)
      }
    })
  })

  describe('Blog Page', () => {
    it('renders blog intro without COMING SOON banner', () => {
      renderAtPath('/blog')

      expect(screen.getByRole('heading', { name: 'read my blogs' })).toBeInTheDocument()
      expect(screen.queryByText('COMING SOON')).not.toBeInTheDocument()
    })
  })

  describe('About Page', () => {
    it('renders Polaroids, updated bio, and excludes removed sections', () => {
      renderAtPath('/about')

      expect(screen.getByRole('heading', { name: 'about me' })).toBeInTheDocument()
      expect(screen.getByText('Lost in the Horizon')).toBeInTheDocument()
      expect(screen.getByText('Solitary Wanderer')).toBeInTheDocument()
      expect(screen.getByText('Peace')).toBeInTheDocument()

      expect(screen.getByText(/Demon Slayer/i)).toBeInTheDocument()
      expect(screen.getByText(/Classroom of the Elite/i)).toBeInTheDocument()
      expect(screen.getByText(/mix of code, late-night talks and a lot of chai/i)).toBeInTheDocument()

      expect(screen.queryByText('About this site')).not.toBeInTheDocument()
      expect(screen.queryByText('Inspiration')).not.toBeInTheDocument()
      expect(screen.queryByText('Typography')).not.toBeInTheDocument()
      expect(screen.queryByText('Tech stack')).not.toBeInTheDocument()
    })
  })

  describe('Theme & Footer', () => {
    it('toggles dark/light theme and renders footer', () => {
      renderAtPath('/')

      expect(document.documentElement.classList.contains('dark')).toBe(true)
      const themeBtn = screen.getByRole('button', { name: 'Switch theme' })
      fireEvent.click(themeBtn)

      expect(document.documentElement.classList.contains('dark')).toBe(false)
      expect(localStorage.getItem('theme')).toBe('light')

      expect(
        screen.getByText('Backend Software Engineer · AWS Certified AI Practitioner')
      ).toBeInTheDocument()
    })
  })
})
