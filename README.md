# Personal Profile React WebApp (MOBPROG Midterm)

> Single-page React developer portfolio built with React 19, Vite, Tailwind CSS, Sass, CSS Modules, and React Router, deployed via GitHub Pages.

- **Live GitHub Pages URL:** [https://rpprudenciado.github.io/MOBPROG-IT252-REACT-W3SCHOOLS/](https://rpprudenciado.github.io/MOBPROG-IT252-REACT-W3SCHOOLS/)
- **Working Branch:** [`feature/2_RMP_customize_my_website`](https://github.com/rpprudenciado/MOBPROG-IT252-REACT-W3SCHOOLS/tree/feature/2_RMP_customize_my_website)
- **Vercel Preview:** [https://mobprog-it-252-react-w3-schools.vercel.app/](https://mobprog-it-252-react-w3-schools.vercel.app/)

---

## Overview

Personal developer portfolio showcasing coursework, embedded Arduino Uno hardware lab captures, verified completion certificates, and a printable monochrome Curriculum Vitae (`/cv`) built for mobile, tablet, and desktop viewports.

## Technical Stack

- **Core:** React 19 (`useState`, `useEffect`, `useContext`, `useRef`, `useReducer`, `useCallback`, `useMemo`), Vite 8, ES6+ JavaScript Modules
- **Routing & Patterns:** `HashRouter` (`react-router-dom`), `ReactDOM.createPortal`, `React.lazy` & `Suspense`, `useTransition`, `forwardRef`, Class Component (`LegacyBadge`), Higher-Order Component (`withLogger`)
- **Styling:** Tailwind CSS v4, custom responsive CSS (`global.css`), CSS Modules (`Header.module.css`), CSS-in-JS (`ProjectCard.jsx`), Sass (`variables.scss`)
- **CI / Hosting:** GitHub Actions (`deploy-pages.yml`) targeting GitHub Pages (`./` Vite base path)

## Key Features

- **Responsive Floating Header & Drawer:** Adaptive navigation bar (`Header.jsx`, `Header.module.css`) with a non-shifting floating mobile overlay menu, section scroll clearance (`scroll-mt-28 md:scroll-mt-32`), and persistent Dark/Light mode (`ThemeContext.jsx` with `localStorage`).
- **Projects Spotlight & Searchable Archive:** Interactive engineering layer filtering via `useTransition` and `useMemo`, search filtering on `/projects`, and detailed architecture case studies in a Portal modal (`Modal.jsx`).
- **Hardware Gallery & Certificate Lightbox:** Reusable picture gallery (`Gallery.jsx`) for Arduino breadboard builds plus certificate card thumbnails (`Home.jsx`) expanding into a wide borderless image modal on a blurred backdrop.
- **Guestbook & Inquiry Form:** Lazy-loaded form (`ContactForm.jsx`) using `CustomInput` (`forwardRef`), `useRef` programmatic focus, Text, Email, Select, Radio, Textarea, Checkbox controls, validation, and a confirmation alert without storing external data.
- **Printable CV & Attributions:** Dedicated monochrome print-ready route (`/cv` via `CvPage.jsx`) and resource credits (`/resources` via `Resources.jsx`).

## Folder Structure

```text
MOBPROG-IT252-REACT-W3SCHOOLS/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml
├── my-react-app/
│   ├── src/
│   │   ├── assets/               # Portrait, hardware captures & certificate PNGs
│   │   ├── components/           # Header, Footer, ProjectCard, Gallery, Modal, ContactForm, LegacyBadge
│   │   ├── context/              # ThemeContext & reducer
│   │   ├── data/                 # portfolioData.js
│   │   ├── hoc/                  # withLogger.jsx
│   │   ├── pages/                # Home, Projects, Labs, CvPage, Resources
│   │   ├── styles/               # global.css & variables.scss
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── MOBPROG APC_React_Portfolio_Checklist and Rubric.xlsx
└── README.md
```

## Getting Started

```bash
# 1. Clone the repository and check out the working branch
git clone https://github.com/rpprudenciado/MOBPROG-IT252-REACT-W3SCHOOLS.git
cd MOBPROG-IT252-REACT-W3SCHOOLS
git checkout feature/2_RMP_customize_my_website

# 2. Install dependencies and run locally
cd my-react-app
npm install
npm run dev

# 3. Run linter and production build check
npm run lint
npm run build
```

## Security & Privacy

- All data lives in static client-side modules; the inquiry/guestbook form runs client-side validation only and stores no user submissions.
- No private API keys, environment secrets, or sensitive personal records are stored in the repository.

## Attribution

- **Proponent:** Rhona-Mae P. Prudenciado
- **Degree / Course:** Bachelor of Science in Information Technology (`BSIT`) — Mobile Programming (`MOBPROG`)
- **Institution:** Asia Pacific College (APC)
- **External Resources:** W3Schools (React, ES6+, HTML5, CSS3, Sass), React Official Docs (`react.dev`), Vite, React Router, Tailwind CSS, Lucide Icons, Google Fonts (`Plus Jakarta Sans`, `JetBrains Mono`)

## License

This project is maintained for academic coursework and personal developer portfolio presentation.
