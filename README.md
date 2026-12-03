# Portfolio: Muhammad Fachri Wiryansyah

Personal portfolio for internship and junior backend applications. Single page,
anchor navigation, dark navy theme, scroll and cursor motion.

## Tech stack

| Layer | Choice |
| --- | --- |
| Build tool | Vite 8 + `@vitejs/plugin-react` |
| UI | React 19 |
| Styling | Tailwind CSS v4 (CSS-first `@theme`, no `tailwind.config.js`) |
| Animation | Framer Motion 12 |
| Icons | react-icons |
| Lint | ESLint 10 (flat config) |

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to dist/
npm run preview  # serve the production build
npm run lint     # eslint .
```

## Project structure

```
index.html                 Vite entry, meta tags, font preconnect, portrait preload
src/
  main.jsx                 React root + StrictMode
  index.css                @theme tokens, base styles, background texture, reduced-motion
  App.jsx                  Section composition, backdrop layers, skip link
  lib/motion.js            Shared easing, variants, viewport tokens
  data/
    contacts.js            Identity, socials, resume path, factual stats
    projects.js            Featured project, six own repos, two team forks
    skills.js              Skill groups, "exploring" list, per-group accent
  components/
    Backdrop               Two slow parallax light sources
    Navbar                 Pill nav, mobile menu, scroll progress, section rail
    Hero                   Intro, typewriter, portrait card with tilt and drift
    About                  Bio, factual stats, request-flow diagram
    RequestFlow            SVG client to gateway to service to database
    Skills                 Spec-sheet layout grouped by system layer
    FeaturedProject        Deep dive with scroll-linked timeline
    ProjectGallery         Own repositories plus a team-fork list
    Contact                Split card with email CTA and social rows
    Footer                 Identity, tech line, social icons
    SectionHeader          Numbered mono eyebrow plus display heading
    SpotlightCard          Panel with top highlight and cursor spotlight
    Reveal                 Shared scroll-reveal wrapper
```

## Editing content

- **Identity, email, socials, stats:** `src/data/contacts.js`
- **Resume:** set `resume: "/resume.pdf"` in `contacts.js` after placing the file
  in `public/`. While it is `null`, the Download CV button stays hidden.
- **Projects:** `src/data/projects.js`. Descriptions are derived from each repo
  description and primary language. `featured.repo` stays `null` until the team
  repository is public.
- **Skills:** `src/data/skills.js`. `iconId` must match a key in the `icons` map
  inside `src/components/Skills.jsx`; unknown ids fall back to a server icon.
- **Colors and fonts:** the `@theme` block in `src/index.css`.

## Design tokens

| Token | Value | Contrast on `--color-bg` |
| --- | --- | --- |
| `--color-ink` | `#e8effb` | 16.31:1 (AAA) |
| `--color-mute` | `#94a6c4` | 7.64:1 (AAA) |
| `--color-faint` | `#7d90ad` | 5.80:1 (AA), 5.22:1 on cards |
| `--color-accent` | `#5584ff` | 5.50:1 (AA), 4.57:1 on `panel-2` |
| `--color-accent-strong` | `#2f5bff` | white text on it: 5.17:1 (AA) |
| `--color-accent-deep` | `#2447cc` | white on it: 7.37:1 (AA/AAA) |
| `--color-teal` | `#2fd3c0` | 10.05:1 (AAA) |
| `--color-violet` | `#a78bfa` | 6.93:1 (AAA) |
| `--color-glow` | `#86a6ff` | 8.00:1 (AAA) |
| `--color-signal` | `#ff8a5b` | 8.11:1 (AAA) |

## Accessibility and motion

- All animation is opt-out through `prefers-reduced-motion`, using
  `useReducedMotion` in Framer Motion plus CSS rules in `index.css`.
- Hover states change transform, colour, and border, with no cursor-tracking light.
- Sections alternate a very faint background wash (`.section-alt`) so boundaries read.
- A "Skip to content" link is the first focusable element.
- Navigation marks the active section with `aria-current="location"`. The mobile
  menu exposes `aria-expanded` and `aria-controls`, and closes on `Escape`.
