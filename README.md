# Om Dahake — Portfolio

Personal portfolio website for **Om Dahake** (Backend Software Engineer & AWS Certified AI Practitioner), built with **React 18**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Vite**.

---

## Pages & Features

- **`/` (Home)**:
  - Minimal top navigation bar (`Home`, `Work`, `Projects`, `Blog`, `About`) with dark/light theme switcher (`ThemeSwitch`) and responsive mobile drawer (`MobileNavBar`).
  - Hero header with crosshair-framed portrait (`AvatarHairpin`), engineering bio, AWS AI Practitioner highlight, direct link to work experience, LinkedIn, and email.

- **`/work` (Experience, Education & Certifications)**:
  - Career summary and `View Resume` button opening `/resume.pdf`.
  - **Atobic** (`Associate Software Product Engineer | Hyderabad | Jan 2026 – Sep 2026`):
    - 6 independently deployed Java & Spring Boot microservices on AWS Lambda, API Gateway & CDK (3 owned end-to-end with React UIs).
    - Centralized Document Management Service (S3 presigned URLs, DynamoDB, IAM).
    - Centralized Cognito/JWT authentication & hierarchical `resource:action` RBAC (~68% login latency reduction, `3s` → `960ms`).
    - 6M+ record PostgreSQL-to-DynamoDB migration via Python & AWS Glue ETL in under 1 hour.
    - ~42% Lambda cold-start reduction (`4s` → `2.3s` max) with AWS SnapStart & CloudWatch tuning.
    - Quality ownership for DAG workflow engine (Strategy pattern, React Flow UI).
    - AI-assisted development workflows using Claude Code & Kiro.
  - **Education**:
    - Master of Computer Applications (MCA), Pune University (PUCSD) (`Sep 2024 – Jun 2026 | CGPA 8.98`).
    - Bachelor of Computer Applications (BCA), Prof. Ramkrishna More College, Akurdi, Pune (SPPU) (`Aug 2021 – Jun 2024 | CGPA 8.68`).
  - **Certification**: AWS Certified AI Practitioner (`AIF-C01`, `Jul 2026 – Jul 2029`).

- **`/projects` (Projects Showcase)**:
  - Browser-framed project cards arranged chronologically with tech tags, GitHub `Architecture` links, and interactive `Details` / `Hide Details` toggles:
    1. **AI Code Review & Generation** (`Feb 2026`) — Python, Claude API, RAG, Embeddings, GitHub Actions, GitHub REST API, Amazon Bedrock, Amazon S3 Vectors, pytest
    2. **Custom Virtual Filesystem in C** (`Nov 2025 – Dec 2025`) — C, FUSE, Linux, Bash, Makefile
    3. **EduLink – Multi-Channel Education Message System** (`May 2025 – Jul 2025`) — Bash, PostgreSQL, PL/pgSQL, Telegram Bot API, curl, QEMU, HTML/CSS, JavaScript
    4. **Block-Based Search Engine (Paging-Inspired Architecture)** (`Feb 2025 – Mar 2025`) — C, Make
    5. **English–Devanagari Transliteration Engine** (`Dec 2024 – Jan 2025`) — Bash, Awk, Sed, FastCGI, Apache, HTML/CSS

- **`/blog` (Blog)**:
  - Upcoming technical writing focus areas (distributed systems, AWS serverless, Spring Boot, Claude API & MCP) and LinkedIn connect link.

- **`/about` (About Me)**:
  - 3 tilted Polaroid cards (`Lost in the Horizon`, `Solitary Wanderer`, `Peace`) with grayscale-to-color hover reveal and personal bio.

---

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Framer Motion, Lucide React
- **Build & Tooling**: Vite 6, PostCSS, Autoprefixer
- **Testing**: Vitest, React Testing Library, jsdom
- **Fonts**: Inter, NeueMachina (`font-neu`), CATHSGBR (`font-cath`)

---

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD deployment
├── public/
│   ├── images/                    # Avatar, About photos, and project thumbnails
│   └── resume.pdf                 # Resume PDF linked from /work
├── src/
│   ├── __tests__/                 # Vitest + RTL component & routing tests
│   ├── assets/font/               # Bundled local display & Polaroid fonts
│   ├── components/                # UI, Nav, Layout, Home, Project, About, Shared
│   ├── context/                   # RouterContext (SPA + hash fallback) & ThemeContext
│   ├── lib/                       # Constants (navItems, topProjects), store, utils
│   ├── pages/                     # HomePage, WorkPage, ProjectsPage, BlogPage, AboutPage
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── tests/assets.test.ts           # Static asset existence checks
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── vitest.config.ts
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start development server (http://localhost:3000)
npm run dev

# Run tests
npm test

# Type-check and build production bundle (outputs to dist/)
npm run build

# Preview production build
npm run preview
```

---

## Deployment

Includes a preconfigured GitHub Actions workflow in `.github/workflows/deploy.yml` to build and deploy `dist/` to **GitHub Pages** on pushes to `main` or `master`.

---

## Contact

- **LinkedIn**: [linkedin.com/in/om-dahake](https://www.linkedin.com/in/om-dahake/)
- **GitHub**: [github.com/Omdahake](https://github.com/Omdahake)
- **Email**: [omdahake14@gmail.com](mailto:omdahake14@gmail.com)
