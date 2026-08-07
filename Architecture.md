# Architecture & Technical Decisions

## Overview
This application is designed as a single-page React client (SPA) built using Vite for exceptional performance and modern ES module integration. 

## Architectural Philosophy
1. **Separation of Concerns:** Business logic (hooks), UI components, and static state (constants) are kept strictly separate.
2. **Scalable Folder Structure:** Instead of grouping all components together, they are categorized by their role (`layout`, `sections`, `modals`, `ui`).
3. **No Magic Numbers or Hardcoded States:** Global copy, links, and text rely on `src/constants/portfolio.ts` or environment configurations.

## State Management
For a portfolio, global state managers (like Redux or Zustand) are overkill. We instead rely on:
- Prop-drilling for minimal passing
- Specialized Hooks (`useTheme`, `useActiveSection`) for isolated side-effects
- Local component state for isolated interactivity (e.g. `isOpen` for modals)

## File & Asset Resolution
Absolute imports (`@/`) are configured via Vite and TypeScript configuration to avoid brittle relative imports (e.g., `../../../`).
