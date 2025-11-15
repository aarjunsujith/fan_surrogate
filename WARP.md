# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

A cinematic Apple-style portfolio website showcasing "Design Optimization of a Desk Fan Using CFD + Surrogate Machine Learning". Built with Next.js 15 App Router, React 19, TypeScript, Tailwind CSS, and Framer Motion.

## Development Commands

### Setup & Development
```bash
# Install dependencies
npm install

# Start development server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

### Testing Production Build
Always test production builds locally before deploying:
```bash
npm run build && npm start
```

## Architecture

### Next.js App Router Structure
This project uses Next.js 15's App Router (not Pages Router). All routing and components live in the `app/` directory:

- **app/layout.tsx**: Root layout with metadata and global structure
- **app/page.tsx**: Home page that composes all section components
- **app/globals.css**: Global styles including Tailwind directives and custom animations
- **app/components/**: Reusable presentation components

### Component Architecture

**Composition Pattern**: The app follows a single-page, section-based composition:
- `page.tsx` imports and stacks section components vertically
- Each major section (Hero, CFDShowcase, SurrogateModel, OptimizedDesign, Footer) is a self-contained component
- Sections use the `Section` wrapper component for consistent vertical spacing (140px padding)

**Animation System**: 
- `FadeIn.tsx` is a reusable Framer Motion wrapper that provides scroll-triggered fade-in animations
- Supports directional entrances (up, down, left, right) and delays
- Uses `whileInView` with `once: true` for performance
- Custom easing curve: `[0.25, 0.1, 0.25, 1]` for Apple-style smoothness

**Styling Approach**:
- Tailwind utility-first classes throughout
- Apple-inspired design system with SF Pro Display/Text fonts
- Custom `float` animation keyframe defined in both `globals.css` and `tailwind.config.ts`
- Responsive breakpoints: mobile-first with `md:` and `lg:` variants

### Image Requirements
All images must be placed in `public/` directory:
- `fan-hero.png` - Hero section (recommended: 1600x1600px)
- `cfd-pressure.png` - CFD pressure viz (recommended: 1200x800px)
- `cfd-velocity.png` - CFD velocity viz (recommended: 1200x800px)
- `optimized-fan.png` - Optimized design (recommended: 1600x1200px)

Next.js Image component is used for automatic optimization.

## Key Constraints

- **Client Components Required**: Components using Framer Motion or hooks must have `"use client"` directive
- **TypeScript Strict Mode**: Enabled in tsconfig.json - all code must be type-safe
- **No Environment Variables**: This project doesn't use any environment variables by default

## Deployment

### Vercel (Recommended)
Push to GitHub and import repository in Vercel dashboard. Auto-detects Next.js configuration.

Or use Vercel CLI:
```bash
npm i -g vercel
vercel --prod
```

## Code Style

- Use Next.js 15 conventions (App Router, Server Components by default)
- Prefer functional components with TypeScript interfaces for props
- Use Tailwind classes over custom CSS (except for keyframe animations)
- Follow Apple-style design principles: generous whitespace, clean typography, smooth animations
- All animations should use Framer Motion or CSS keyframes (no JS-based animation libraries)
