# 🚀 Quick Start Guide

## Running the Application

```bash
# Install dependencies (if not already done)
npm install

# Start development server
npm run dev

# Open browser to http://localhost:3000
```

## 🎯 Application Flow

### Home Page (`/`)
- **Purpose**: Showcase and inspire users
- **Features**:
  - Hero section with main CTA
  - Gallery of 6 sample T-shirt designs
  - Features section explaining benefits
  - Multiple CTAs to start designing

### Designer Page (`/designer`)
- **Purpose**: Create custom T-shirt designs
- **Features**:
  - **Left Panel**: Design controls
    - Size selection (XS, S, M, L, XL)
    - Color picker (9 vibrant colors)
    - Character selector (up to 3 characters)
  - **Right Panel**: Live preview
    - SVG-based T-shirt visualization
    - Real-time updates as you design
    - Character overlay with animations
  - **Bottom**: Action buttons
    - Back to Gallery
    - Share (native Web Share API)
    - Buy (requires at least 1 character)

## 🎨 Character Selection Rules

- Users can select **up to 3 characters**
- Click a character to add (if under limit)
- Click again to remove
- Visual feedback shows selection state
- Grid layout for easy browsing

## 🖌️ Color Options

9 predefined colors:
- White (#FFFFFF)
- Pink (#FF6B6B)
- Teal (#4ECDC4)
- Blue (#45B7D1)
- Yellow (#F7DC6F)
- Purple (#BB6BD9)
- Mint (#95E1D3)
- Coral (#F38181)
- Black (#000000)

## 👕 Size Options

- XS (Extra Small)
- S (Small)
- M (Medium) - Default
- L (Large)
- XL (Extra Large)

## 📱 Responsive Design

- Mobile-first approach
- Grid layouts adapt to screen size
- Touch-friendly buttons and interactions
- All features work on mobile devices

## 🔗 Navigation

- Home → Designer: Click any "Start Designing" button
- Designer → Home: Click "Back to Gallery" button
- Gallery → Designer: Click "Create Similar Design" on any card

## ✨ Key Features

1. **Live Preview**: See changes instantly
2. **Validation**: Cannot buy without selecting characters
3. **Share**: Native Web Share API with clipboard fallback
4. **Responsive**: Works on all devices
5. **Accessible**: Keyboard navigation supported
6. **Type-Safe**: Full TypeScript coverage

## 🧪 Testing

Visit `http://localhost:3000` and:
1. Browse the sample gallery on home page
2. Click "Start Designing"
3. Select size, color, and 2-3 characters
4. Watch preview update in real-time
5. Click "Share" to test sharing
6. Click "Buy" to see purchase confirmation
7. Navigate back to home

## 🎯 Success Criteria Met ✅

- ✅ Pick T-shirt size
- ✅ Pick T-shirt color
- ✅ Select at least 3 cartoon characters
- ✅ Preview T-shirt design
- ✅ Share functionality
- ✅ Purchase CTA
- ✅ Home page with sample shirts
- ✅ Child-friendly UI
- ✅ Responsive design
- ✅ TypeScript & Tailwind CSS
- ✅ Clean code architecture

## 📦 Production Build

```bash
# Create production build
npm run build

# Start production server
npm start
```

## 🌐 Deployment

Ready to deploy to:
- **Vercel**: `vercel deploy`
- **Netlify**: Connect GitHub repo
- **Any Node.js hosting**: Build and run `npm start`

## 🛠️ Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **State**: React useState
- **Sharing**: Web Share API
- **Icons**: Emoji characters

## 📝 Notes

- No database required (demo only)
- No payment integration (placeholder alert)
- SVG-based rendering for scalability
- Client-side state management
- No external API dependencies

