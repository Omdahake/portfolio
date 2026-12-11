import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { topProjects } from '../src/lib/constants'

const rootDir = path.resolve(__dirname, '..')
const publicDir = path.join(rootDir, 'public')

describe('Active Assets Integrity', () => {
  it('verifies all project thumbnails referenced in topProjects exist in public/', () => {
    for (const project of topProjects) {
      const relative = project.imageSrc.replace(/^\//, '')
      const fullPath = path.join(publicDir, relative)
      expect(fs.existsSync(fullPath), `Missing image: ${fullPath}`).toBe(true)
    }
  })

  it('verifies active About, Avatar, Resume, Fonts, and Favicon files exist', () => {
    const requiredPublicFiles = [
      'images/avatar.jpg',
      'images/photo1.jpg',
      'images/photo2.jpg',
      'images/photo3.jpg',
      'resume.pdf',
      'font/CATHSGBR.ttf',
      'font/NeueMachina-Regular.otf',
      'font/NeueMachina-Ultrabold.otf',
    ]

    for (const rel of requiredPublicFiles) {
      const fullPath = path.join(publicDir, rel)
      expect(fs.existsSync(fullPath), `Missing public asset: ${fullPath}`).toBe(true)
    }

    // Favicon referenced by index.html (served from root or public)
    const faviconExists =
      fs.existsSync(path.join(rootDir, 'pucsdlogo.svg')) ||
      fs.existsSync(path.join(publicDir, 'pucsdlogo.svg'))
    expect(faviconExists).toBe(true)
  })
})
