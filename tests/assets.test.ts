import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { topProjects } from '../src/lib/constants'

const rootDir = path.resolve(__dirname, '..')
const publicDir = path.join(rootDir, 'public')
const srcDir = path.join(rootDir, 'src')

describe('Active Assets Integrity', () => {
  it('verifies all project thumbnails use relative paths and exist in public/', () => {
    for (const project of topProjects) {
      expect(project.imageSrc.startsWith('./')).toBe(true)
      const relative = project.imageSrc.replace(/^\.?\//, '')
      const fullPath = path.join(publicDir, relative)
      expect(fs.existsSync(fullPath), `Missing image: ${fullPath}`).toBe(true)
    }
  })

  it('verifies active About, Avatar, Resume, and bundled Font files exist', () => {
    const requiredPublicFiles = [
      'images/avatar.jpg',
      'images/photo1.jpg',
      'images/photo2.jpg',
      'images/photo3.jpg',
      'resume.pdf',
    ]

    for (const rel of requiredPublicFiles) {
      const fullPath = path.join(publicDir, rel)
      expect(fs.existsSync(fullPath), `Missing public asset: ${fullPath}`).toBe(true)
    }

    const requiredFontFiles = [
      'assets/font/CATHSGBR.ttf',
      'assets/font/NeueMachina-Regular.otf',
      'assets/font/NeueMachina-Ultrabold.otf',
    ]

    for (const rel of requiredFontFiles) {
      const fullPath = path.join(srcDir, rel)
      expect(fs.existsSync(fullPath), `Missing bundled font: ${fullPath}`).toBe(true)
    }
  })
})
