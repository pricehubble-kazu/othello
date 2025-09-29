# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

This is a Next.js 15.5.4 application bootstrapped with create-next-app, using:
- **Turbopack** for faster builds (enabled via `--turbopack` flag)
- **TypeScript** with strict mode enabled
- **Tailwind CSS v4** with PostCSS configuration
- **App Router** architecture (in `src/app/`)
- **React 19.1.0** (latest stable version)

## Commands

### Development
```bash
npm run dev   # Runs Next.js with Turbopack in development mode (port 3000)
```

### Build & Production
```bash
npm run build  # Creates optimized production build with Turbopack
npm run start  # Starts production server
```

### Code Quality
```bash
npm run lint  # Runs ESLint with Next.js recommended rules
```

## Project Structure

The application follows Next.js App Router conventions:
- `src/app/` - App Router directory containing pages and layouts
- `src/app/layout.tsx` - Root layout with Geist font configuration
- `src/app/page.tsx` - Home page component
- `src/app/globals.css` - Global styles with Tailwind CSS v4 directives and CSS variables for theming
- Path alias: `@/*` maps to `./src/*` for cleaner imports

## Configuration Details

- **TypeScript**: Configured with strict mode and module resolution set to "bundler"
- **Tailwind CSS v4**: Uses `@tailwindcss/postcss` plugin with inline theme configuration
- **ESLint**: Configured with Next.js Core Web Vitals and TypeScript rules via FlatCompat
- **Dark Mode**: CSS variables are set up for automatic dark mode support based on system preference