# 🎨 T-Shirt Designer for Kids - Project Structure

## 📁 Directory Structure

```
testProto/
├── app/                          # Next.js App Router directory
│   ├── designer/                 # Designer page
│   │   └── page.tsx             # Main designer page component
│   ├── layout.tsx               # Root layout with metadata
│   ├── page.tsx                 # Home page with sample gallery
│   ├── globals.css              # Global styles
│   └── favicon.ico              # Site favicon
│
├── components/                   # React components
│   ├── TShirtCard.tsx           # Sample T-shirt card for gallery
│   ├── TShirtDesigner.tsx       # Main designer interface
│   └── TShirtPreview.tsx        # Live preview component
│
├── lib/                          # Utility libraries
│   ├── cartoonCharacters.ts     # Character data definitions
│   └── sampleDesigns.ts         # Sample T-shirt designs for gallery
│
├── types/                        # TypeScript type definitions
│   └── tshirt.ts                # T-shirt related types
│
├── public/                       # Static assets
│   └── *.svg                    # SVG icons
│
├── .gitignore                   # Git ignore rules
├── package.json                 # Dependencies and scripts
├── tsconfig.json                # TypeScript configuration
├── next.config.ts               # Next.js configuration
├── postcss.config.mjs           # PostCSS configuration
├── eslint.config.mjs            # ESLint configuration
└── README.md                    # Project documentation
```

## 🎯 Key Features Implemented

### 1. **Home Page** (`app/page.tsx`)
- Hero section with call-to-action
- Sample T-shirt gallery (6 sample designs)
- Features section highlighting benefits
- Navigation to designer page

### 2. **Designer Page** (`app/designer/page.tsx`)
- Real-time T-shirt preview
- Size selection (XS, S, M, L, XL)
- Color picker (9 vibrant colors)
- Character selection (up to 3 characters)
- Share functionality (native Web Share API)
- Purchase CTA button
- Back to gallery navigation

### 3. **Components**

#### TShirtDesigner (`components/TShirtDesigner.tsx`)
- Interactive size selection
- Visual color picker
- Character grid with toggle functionality
- Auto-updates parent component

#### TShirtPreview (`components/TShirtPreview.tsx`)
- SVG-based T-shirt visualization
- Dynamic color rendering
- Character overlay with animations
- Character name display

#### TShirtCard (`components/TShirtCard.tsx`)
- Gallery card component
- Displays T-shirt visual
- Character badges
- "Create Similar Design" button

### 4. **Data Models**

#### Types (`types/tshirt.ts`)
```typescript
TShirtSize: 'XS' | 'S' | 'M' | 'L' | 'XL'
TShirtColor: 9 predefined colors
CartoonCharacter: { id, name, emoji, icon }
TShirtDesign: { id, size, color, characters, createdAt }
```

#### Cartoon Characters (`lib/cartoonCharacters.ts`)
9 available characters:
- Pikachu ⚡
- Spongebob 🧽
- Mickey Mouse 🐭
- Buzz Lightyear 🚀
- Elsa ❄️
- Batman 🦇
- Spider-Man 🕷️
- Mario 🍄
- Nemo 🐠

## 🎨 Design Philosophy

- **Child-Friendly**: Bright colors, large buttons, playful animations
- **Responsive**: Mobile-first design with grid layouts
- **Accessible**: Clear labels, ARIA attributes, keyboard navigation
- **Performance**: Optimized with Next.js App Router
- **Type-Safe**: Full TypeScript coverage
- **Maintainable**: Clean component structure, separation of concerns

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🛠 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **UI Components**: Custom components with Tailwind
- **Fonts**: Geist Sans & Geist Mono (via next/font)

## 📝 Scripts

```json
{
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "eslint"
}
```

## 🌟 Key Design Decisions

1. **SVG-based T-shirt rendering**: Scalable, crisp visuals
2. **Client-side state management**: Simple useState for design state
3. **Component composition**: Reusable, focused components
4. **Gradient backgrounds**: Playful, child-friendly aesthetic
5. **Animation**: Subtle bounce effects for engagement
6. **Web Share API**: Modern sharing with fallback to clipboard

