# Portfolio Application

A production-ready, performant, and responsive portfolio application built with React, Vite, and Tailwind CSS.

## Features

- **Modern Tech Stack**: React 18, Vite, Tailwind CSS (v4).
- **Dark Mode**: Seamless theme switching that persists across sessions and respects system preferences.
- **Dynamic Routing & Modals**: Clean UI transitions and modal-based content expansion without disruptive page reloads.
- **Export to DOCX**: Generate an interactive resume dynamically from the data model.
- **Command Palette**: A built-in keyboard-friendly navigation feature.

## Project Structure

This project follows a scalable feature-first architectural pattern:

- `src/components/layout/`: Global structure like Navbar and Footer.
- `src/components/sections/`: Primary views (Hero, About, Projects).
- `src/components/ui/`: Reusable UI elements.
- `src/components/modals/`: Centralized modal registry.
- `src/constants/`: Centralized data and configuration.
- `src/hooks/`: Reusable logic and state management.

## Setup & Execution

### Prerequisites

- Node.js (v18+)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Setup environment variables:
   ```bash
   cp .env.example .env
   ```

### Development

Run the local development server:
```bash
npm run dev
```

### Production Build

Create an optimized build ready for deployment:
```bash
npm run build
```

The output will be generated in the `dist` folder.

## Best Practices Followed

- **Clean Architecture**: Strong separation of concerns between logic, state, and UI.
- **Security & Secrets Management**: Configured for robust environment isolation (`.env.example`).
- **Performance Optimized**: Uses optimal CSS utility class delivery and memoized hook strategies.
- **Maintainable Codebase**: Strict aliasing (`@/*`), Git hygiene (`.editorconfig`, `.gitignore`, `.prettierrc`).
