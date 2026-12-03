# Project memory

## Product intent & audience

- Homepage for Spanish-language NGO "Elimu Ya Watoto" (swahili: "Educación para los niños") — education-focused nonprofit.
- Focus: universal right to education and future opportunities for vulnerable children; covers school fees, matrículas, ropa y material escolar.
- Context: region of Rutshuru, eastern DRC; children are mostly orphans of a conflict ongoing 30+ years.
- Founded 2018 after a conflict left several children orphaned and unable to afford school.
- Currently supports 100+ niños y niñas (real data, confirmed by user).
- Audience: Spanish-speaking visitors, donors, volunteers, potential partners.
- Production-ready, fully featured single-page homepage.

## Brand personality & voice

- Warm, earthy, human-centered; grassroots credibility over corporate polish.
- Spanish copy throughout; swahili org name featured prominently in "Quiénes somos" title.
- Storytelling tone: origin story (2018), growth per year, concrete impact numbers.
- Education framed as tool to break the cycle of poverty and rebuild hope.

## Visual design & UX direction

- Palette: warm earthy tones — sand, clay, forest green, ocean accents; deep green section for impact.
- Typography: Fraunces serif for headings, Nunito Sans for body (Google Fonts).
- Header: transparent over hero, solidifies on scroll; sticky.
- Hero: full-screen image with gentle Ken Burns zoom, single CTA.
- Scroll-reveal fade-up animations via custom `useScrollReveal` hook (IntersectionObserver).
- Impact counters animate count-up when scrolled into view.
- Testimonial carousel: arrow + dot navigation.
- Dark section for programs grid (photo + Lucide icon + results tag per card).
- Decorative blurred shapes for depth on colored sections.
- Donation section ("Apóyanos"): highlighted green panel with 45 € schooling message (amount in yellow, GraduationCap icon) above donation options.
- Fully responsive; mobile-first Tailwind breakpoints.
- "Quiénes somos" media: right-side collage removed and replaced by a single user-supplied photo (real org image, imported asset) showing full scene without cropping; styled with rounded corners, shadow, gradient overlay for legibility, subtle hover effect, and caption band with title "Entrega de material / Curso escolar 2026/2027". User prefers full-scene photos over cropped collages here.

## Decisions, constraints & rationale

- Stack: Vite + React, JSX, Tailwind CSS, Lucide React icons only — no extra UI/icon packages.
- Imports use `@/` path alias → `src/`.
- Sections as independent components in `src/components/`; wired in `App.tsx`.
- Build and typecheck pass cleanly.
- "Quiénes somos" section rewritten per user copy: title "ELIMU YA WATOTO – Educación para los niños y niñas", five-paragraph body (meaning of name, 2018 origin, program growth, current 100+ children status, education vision).
- User provides real photos (e.g., school-supplies delivery 2026/2027); prefer these over stock placeholders when available.
- Newsletter form and donation flow present but not wired to a backend.
- 45 € schooling figure kept as donation-impact anchor (plausible given context; still unconfirmed).

## Open questions & assumptions

- Other sections still use placeholder content: org story elsewhere, testimonials, hero/program images, contact details.
- 45 € figure not yet confirmed against real data.
- Backend for newsletter/donation (Supabase suggested) not yet requested or wired.
- Exact color/copy preferences beyond "Quiénes somos" pending user feedback.
- Remaining Unsplash images acceptable as placeholders until user supplies real photos.