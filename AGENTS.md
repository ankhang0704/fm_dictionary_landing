# FM Dictionary Landing Page — AI Agent Guidelines & Architecture

Welcome AI Agent! This repository hosts the official standalone landing page website for **FM Dictionary** (Facility Management English Terminology Platform).

---

## 1. Guides

* [`DESIGN.md`](DESIGN.md): The design system for both dark and light themes. It overrides any design skill.
* [`HANDOFF.md`](HANDOFF.md): Notes from the last session.
* General rules and skills come from the maintainer's personal plugin. Keep only project-specific guidance in this repository.
* Commit messages follow Conventional Commits: `<type>(<scope>): <message>`.

---

## 2. Core Architecture Cheat Sheet

1. **Framework & Engine**: Next.js 15 (App Router) + React 19 + TypeScript 5.
2. **Styling System**: Tailwind CSS with custom Framer color tokens defined in `tailwind.config.ts` (`canvas`, `surface-1`, `surface-2`, `hairline`, `ink`, `ink-muted`, `accent-blue`, and `spotlight-*`).
3. **Interactive 3D**: Three.js WebGL canvas embedded in client components with clean `useEffect` / `requestAnimationFrame` lifecycle and canvas resize observers.
4. **Bilingual Support**: Zero-latency client-side language state (English & Tiếng Việt) with accessible language switcher.
5. **Quality Gates**:
   - `npm run lint`: 0 ESLint warnings/errors.
   - `npx tsc --noEmit`: 0 TypeScript type errors.
   - `npm run build`: Production bundle builds with 0 errors.

---

## 3. Behavioral Principles

1. **Simplicity First**: Write clean, concise code. Do not introduce speculative abstractions or unnecessary runtime state.
2. **Zero Visual Slop**: Adhere strictly to `DESIGN.md` in both dark and light themes.
3. **Accessibility & Responsive**: Test all layouts from 360px mobile viewports up to 4K displays.
