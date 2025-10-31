# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js-based web application that allows children to design custom T-shirts with cartoon characters. The app features a home page with sample designs and a dedicated designer page where users can customize their T-shirt by selecting size, color, and up to 3 cartoon characters.

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

The dev server runs at http://localhost:3000

## Architecture

### Route Structure
- **`/`** - Home page (`app/page.tsx`): Displays sample gallery and call-to-action buttons
- **`/designer`** - Designer page (`app/designer/page.tsx`): Interactive T-shirt customization interface

Both pages are client components (`'use client'`) that use Next.js App Router.

### State Management
Design state is managed locally in `/designer` page with React `useState`. The state includes:
- `size`: TShirtSize enum ('XS' | 'S' | 'M' | 'L' | 'XL')
- `color`: TShirtColor type (hex color strings)
- `characters`: Array of CartoonCharacter (max 3)

State flows unidirectionally from `app/designer/page.tsx` → `TShirtDesigner` component → back via `onDesignChange` callback.

### Component Structure

**Key Components:**
- `TShirtDesigner` (`components/TShirtDesigner.tsx`): Main form for selecting size, color, and characters. Manages its own local state and calls `onDesignChange` prop when user makes selections.
- `TShirtPreview` (`components/TShirtPreview.tsx`): Displays visual preview of the current design.
- `TShirtCard` (`components/TShirtCard.tsx`): Gallery card component for displaying sample designs.

**Data Sources:**
- `lib/cartoonCharacters.ts`: Array of 9 available cartoon characters (read-only)
- `lib/sampleDesigns.ts`: 6 pre-configured sample designs for the home page gallery
- `types/tshirt.ts`: TypeScript type definitions for all T-shirt related data structures

### TypeScript Configuration
- Path alias `@/*` maps to repository root for clean imports
- Target: ES2017 with strict mode enabled
- Uses `react-jsx` for JSX transform (Next.js App Router compatible)

### Styling
- Tailwind CSS v4 with PostCSS
- Uses Geist and Geist Mono fonts from Google Fonts
- Gradient backgrounds and child-friendly color palette
- Configuration in `postcss.config.mjs` (not `tailwind.config.js`)

## Key Constraints

- Maximum 3 characters can be selected per design
- Character selection is implemented with toggle behavior (click to add/remove)
- "Buy" button is disabled until at least one character is selected
- All pages use client-side rendering due to interactive state
