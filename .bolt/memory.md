# Project memory

## Product intent & audience

- Homepage for Spanish-language NGO "Elimu Ya Watoto" ("Educación para los niños") — education-focused nonprofit.
- Focus: universal right to education and future opportunities for vulnerable children; covers school fees, matrículas, ropa y material escolar.
- Context: region of Rutshuru, eastern DRC; children mostly orphans of a conflict ongoing 30+ years.
- Founded 2018; currently supports 100+ niños y niñas.
- Audience: Spanish-speaking visitors, donors, volunteers, potential partners.
- Production-ready, fully featured single-page homepage.

## Brand personality & voice

- Warm, earthy, human-centered; grassroots credibility over corporate polish.
- Spanish copy throughout; swahili org name featured in "Quiénes somos" title.
- Storytelling tone: origin story (2018), growth per year, concrete impact numbers.
- Education framed as tool to break the cycle of poverty and rebuild hope.

## Visual design & UX direction

- Palette: warm earthy tones — sand, clay, forest green, ocean accents; deep green section for impact.
- Typography: Fraunces serif for headings, Nunito Sans for body (Google Fonts).
- Header: transparent over hero, solidifies on scroll; sticky.
- Hero: full-screen image with gentle Ken Burns zoom, single CTA.
- Scroll-reveal fade-up animations via custom `useScrollReveal` hook (IntersectionObserver).
- Impact counters animate count-up on scroll into view.
- Dark section for programs grid (photo + Lucide icon + results tag per card).
- Decorative blurred shapes for depth on colored sections.
- Donation section ("Apóyanos"): green panel with 45 € schooling message (yellow amount, GraduationCap icon) above donation options.
- Fully responsive; mobile-first Tailwind breakpoints.
- "Galería" section: responsive card grid with featured first image, gradient overlays, Spanish captions, subtle hover.
- "Quiénes somos" media: real org photos with rounded corners, shadow, gradient overlay, caption band. Note: framing preference is context-dependent — team cards use full-bleed cropped images (object-cover), while org photos elsewhere remain full-scene without cropping.
- Carousels pattern (user-requested, established) — three carousels in Galería, in order:
  1. "Curso escolar 2026/2027" gallery photos.
  2. "Curso escolar 2023/2024" — four user-supplied photos, each with its own title.
  3. Kicker "Iniciativa" + title "Kilómetros por la educación", five marathon photos (Marathon Madrid 2024–2022).
  - Independent navigation per carousel: own arrows and dot indicators; images served from `public/` folder paths.
- "Equipo Humano" subsection in "Quiénes somos" right after the descriptive text: photo cards where images fill the entire frame (cropped, object-cover) with rounded top corners; name + cargo per person.

## Decisions, constraints & rationale

- Stack: Vite + React, JSX, Tailwind CSS, Lucide React icons only — no extra UI/icon packages.
- Imports use `@/` path alias → `src/`; components in `src/components/` wired in `App.tsx`.
- Build and typecheck pass cleanly.
- "Quiénes somos" intro includes a "Rutshuru (Google Maps)" inline link, opening in a new tab.
- Impact stats updated per user data: registration number removed; "9 años apoyando a la infancia de Rutshuru" and "8 Centros escolares".
- "Quiénes somos" section uses user copy: title "ELIMU YA WATOTO – Educación para los niños y niñas", five-paragraph body.
- Team roster (user-provided): Federico Navarro (Secretario), David Sáez (Presidente), Papias Segihobe (Representante en Rutshuru), Javier Blázquez (Tesorero) — rendered as four distinct people.
- David Sáez and Papias Segihobe now share one user-supplied photo (a joint image), replacing their previous individual photos.
- Team card images updated to fill the whole frame with rounded top borders per user request — supersedes earlier full-scene/no-crop preference for these cards.
- User provides real photos; prefer these over stock placeholders when available.
- Newsletter form and donation flow present but not wired to a backend.
- 45 € schooling figure kept as donation-impact anchor (plausible; still unconfirmed).

## Open questions & assumptions

- Remaining placeholder content: testimonials/hero/program images, contact details, and team photos for Federico and Javier.
- 45 € figure not yet confirmed against real data.
- Backend for newsletter/donation (Supabase suggested) not yet requested or wired.
- Remaining Unsplash images acceptable as placeholders until user supplies real photos.
- Carousel photos live in `public/` — verify deployment handles public folder assets as expected.