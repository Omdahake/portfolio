export interface NavItem {
  name: string
  href: string
}

export const navItems: NavItem[] = [
  { name: 'Work', href: '/work' },
  { name: 'Projects', href: '/projects' },
  { name: 'Blog', href: '/blog' },
  { name: 'About', href: '/about' },
]

export interface Project {
  imageSrc: string
  title: string
  tags: string[]
  timeline: string
  tagline: string
  bullets?: string[]
  sourceCodeHref: string
  liveDemoHref: string
}

export const topProjects: Project[] = [
  {
    imageSrc: './images/project/Ai_code_reviwer.png',
    title: 'AI Code Review & Generation',
    tags: [
      'Python',
      'Claude API',
      'RAG',
      'Embeddings',
      'GitHub Actions',
      'GitHub REST API',
      'Amazon Bedrock',
      'Amazon S3 Vectors',
      'pytest',
    ],
    timeline: 'Feb 2026',
    tagline:
      "Developed an AI-powered pull request reviewer that checks code changes against a team's own coding standards and posts rule-based comments on the exact lines that break them, running automatically in CI without blocking merges.",
    bullets: [
      "Wrote structured SKILL.md standards for frontend and backend (rule IDs, examples, reasons), and built prompt templates and a retrieval layer so the Claude API's review comments cite the exact rule a change breaks.",
      'Set it up as an advisory LLM-powered CI step on pull requests, running ahead of human review.',
    ],
    sourceCodeHref: '/work',
    liveDemoHref: 'https://www.linkedin.com/in/om-dahake/',
  },
  {
    imageSrc: './images/project/custome filesystem.png',
    title: 'Custom Virtual Filesystem in C',
    tags: ['C', 'FUSE', 'Linux', 'Bash', 'Makefile'],
    timeline: 'Nov 2025 – Dec 2025',
    tagline:
      'Built an ext2-inspired filesystem from scratch in C, stored in a single 8 MB disk image and mountable as a real Linux directory through FUSE.',
    bullets: [
      'Designed the on-disk layout (superblock, inode table, block bitmap, 1 KB data blocks) and implemented allocation, directories, path resolution, read, write, rename and recursive delete.',
      'Exposed it through a CLI and a FUSE bridge, so the mounted filesystem works with standard Linux commands such as ls, cd, cp and rm.',
    ],
    sourceCodeHref: 'https://github.com/Omdahake/filesystem',
    liveDemoHref: 'https://www.linkedin.com/in/om-dahake/',
  },
  {
    imageSrc: './images/project/edulink_image.png',
    title: 'EduLink – Multi-Channel Education Message System',
    tags: [
      'Bash',
      'PostgreSQL',
      'PL/pgSQL',
      'Telegram Bot API',
      'curl',
      'QEMU',
      'HTML/CSS',
      'JavaScript',
    ],
    timeline: 'May 2025 – Jul 2025',
    tagline:
      'Built a database-native Telegram bot framework in PostgreSQL (PL/pgSQL) and Bash, where the database holds the bot logic and no external web backend is needed.',
    bullets: [
      'Wrote 25+ stored functions and procedures and 6+ triggers that handle incoming user messages, documents and commands directly in SQL.',
      "Designed a virtual group system that syncs messages across multiple users' chat sessions.",
      'Generated Telegram API curl requests inside SQL, with a Bash layer running them asynchronously outside the database, so slow network calls never block database work.',
    ],
    sourceCodeHref: 'https://github.com/Omdahake/Telegram_bot----web-interface',
    liveDemoHref: 'https://www.linkedin.com/in/om-dahake/',
  },
  {
    imageSrc: './images/project/block_search_image.png',
    title: 'Block-Based Search Engine (Paging-Inspired Architecture)',
    tags: ['C', 'Make'],
    timeline: 'Feb 2025 – Mar 2025',
    tagline:
      'Developed a hierarchical search framework over a two-tier memory model (M1 RAM, M2 block-access) dynamically adapting to data, element, and block size configurations.',
    bullets: [
      'Implemented multi-level min/max abstraction achieving logarithmic-time lookup with fewer block fetches and up to 50× faster performance under tight memory constraints.',
      'Fully written in C with manual memory layout and file-backed structures, scaling seamlessly from thousands to 10⁸+ records.',
    ],
    sourceCodeHref: 'https://github.com/Omdahake/M1_M2_block_search',
    liveDemoHref: 'https://www.linkedin.com/in/om-dahake/',
  },
  {
    imageSrc: './images/project/eglish_devnagiri_image.png',
    title: 'English–Devanagari Transliteration Engine',
    tags: ['Bash', 'Awk', 'Sed', 'FastCGI', 'Apache', 'HTML/CSS'],
    timeline: 'Dec 2024 – Jan 2025',
    tagline:
      'Built a script-only transliteration engine processing 5,000+ words/sec for real-time Roman–Devanagari conversion using pure Bash, Awk, and Sed.',
    bullets: [
      'Implemented modes: (1) --r2d, (2) --d2r, and (3) Unicode–ASCII transformations for Hindi and Marathi, with a web UI toggle for instant bidirectional conversion.',
      'Integrated a lightweight FastCGI module on Apache enabling live, on-the-fly Unicode transliteration through Linux pipelines.',
    ],
    sourceCodeHref: 'https://github.com/Omdahake/Transliteration_engine',
    liveDemoHref: 'https://www.linkedin.com/in/om-dahake/',
  },
]
