# FM Dictionary Landing Page — AI Agent Guidelines & Architecture

Welcome AI Agent! This repository hosts the official standalone landing page website for **FM Dictionary** (Facility Management English Terminology Platform).

---

## 1. Guides

* [`DESIGN.md`](DESIGN.md): The design system. It overrides any design skill.
* [`HANDOFF.md`](HANDOFF.md): Notes from the last session.
* General rules and skills come from the maintainer's personal plugin. Keep only project-specific guidance in this repository.
* Commit messages follow Conventional Commits: `<type>(<scope>): <message>`.

---

## 2. Core Architecture Cheat Sheet

1. **Framework & Engine**: Next.js 15 (App Router) + React 19 + TypeScript 5.
2. **Styling System**: Tailwind CSS. Colour tokens (`sign`, `night`, `ink`, `quiet`, `line`, `tint`, `sky`) are CSS variables in `src/app/globals.css`, exposed through `tailwind.config.ts`.
3. **Pages**: Server components that export their own metadata through `pageMetadata()` in `src/lib/site.ts`. Only interactive parts are client components.
4. **Bilingual Support**: Client-side language state (Tiếng Việt by default, English). Page copy uses `<T vi en />`.
5. **Quality Gates**:
   - `npm run lint`: 0 ESLint warnings/errors.
   - `npx tsc --noEmit`: 0 TypeScript type errors.
   - `npm run build`: Production bundle builds with 0 errors.

---

## 3. Behavioral Principles

1. **Simplicity First**: Write clean, concise code. Do not introduce speculative abstractions or unnecessary runtime state.
2. **Zero Visual Slop**: Adhere strictly to `DESIGN.md`.
3. **Facts Only**: Claims about the app must match its source code or store listing. See the copy rules in `DESIGN.md`.
4. **Accessibility & Responsive**: Test all layouts from 360px mobile viewports up to 4K displays.
