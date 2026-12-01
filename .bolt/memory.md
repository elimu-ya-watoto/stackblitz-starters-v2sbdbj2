# Project memory

## Product intent & audience

- Homepage for a Spanish-language NGO, inspired by Barefoot Initiative (barefootinitiative.org).
- Placeholder org used: "Fundación Raíces Vivas" — grassroots, community empowerment focus.
- Core themes: agua segura, educación comunitaria, energía solar, soberanía alimentaria, acompañamiento.
- Audience: Spanish-speaking visitors, donors, volunteers, potential partners.
- Production-ready, fully featured single-page homepage.
- Location reference introduced: Rutshuru (used in donation impact message).

## Brand personality & voice

- Warm, earthy, human-centered; grassroots credibility over corporate polish.
- Spanish copy throughout; philosophy framed as "caminar con" / acompañamiento.
- Storytelling tone: community voices, years-of-impact framing (placeholder: 26 years).
- Concrete impact framing: "45 € cubren la escolarización anual de un niño/a en Rutshuru."

## Visual design & UX direction

- Palette: warm earthy tones — sand, clay, forest green, ocean accents; deep green section for impact.
- Typography: Fraunces serif for headings, Nunito Sans for body (loaded via Google Fonts).
- Header: transparent over hero, solidifies on scroll; sticky.
- Hero: full-screen image with gentle Ken Burns zoom, single CTA.
- Scroll-reveal fade-up animations via custom `useScrollReveal` hook (IntersectionObserver).
- Impact counters animate count-up when scrolled into view.
- Testimonial carousel: arrow + dot navigation, community voices.
- Dark section for programs grid (photo + Lucide icon + results tag per card).
- Decorative blurred shapes for depth on colored sections.
- Donation section ("Apóyanos"): highlighted green panel at top with 45 € schooling message — amount in yellow, GraduationCap icon — placed above donation options for immediate visibility.
- Fully responsive; mobile-first breakpoints via Tailwind.
- Images sourced from Unsplash (Pexels was unavailable at build time).

## Decisions, constraints & rationale

- Stack: Vite + React, JSX, Tailwind CSS, Lucide React icons only — no extra UI/icon packages.
- Imports use `@/` path alias → `src/`.
- Sections built as independent components in `src/components/`; wired in `App.tsx`.
- Build and typecheck pass cleanly.
- Placeholder content (org name, stories, images, contact info) intentionally used until real NGO details provided.
- Newsletter form and donation flow are present but not wired to a backend.
- 45 € / Rutshuru schooling figure added as concrete donation-impact anchor; treated as placeholder data until confirmed.

## Open questions & assumptions

- Real NGO name, stories, images, and contact details still needed to replace placeholders.
- Rutshuru location and 45 € figure need confirmation against real NGO data.
- Backend for newsletter/donation (Supabase suggested) not yet requested or wired.
- Exact color/copy preferences pending user feedback.
- Assumed Unsplash images are acceptable for placeholder use; final imagery TBD.