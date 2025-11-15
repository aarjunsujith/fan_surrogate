# Desk Fan Portfolio

A cinematic Apple-style product webpage showcasing "Design Optimization of a Desk Fan Using CFD + Surrogate Machine Learning".

Built with Next.js 15, React 19, Tailwind CSS, and Framer Motion.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd deskfan-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
deskfan-portfolio/
├── app/
│   ├── components/
│   │   ├── FadeIn.tsx
│   │   ├── Hero.tsx
│   │   ├── CFDShowcase.tsx
│   │   ├── SurrogateModel.tsx
│   │   ├── OptimizedDesign.tsx
│   │   ├── Stats.tsx
│   │   ├── Section.tsx
│   │   └── Footer.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── public/
│   ├── fan-hero.png
│   ├── cfd-pressure.png
│   ├── cfd-velocity.png
│   └── optimized-fan.png
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.ts
```

## 🖼️ Images

Place your images in the `public/` directory:
- `fan-hero.png` - Hero section fan render (recommended: 1600x1600px)
- `cfd-pressure.png` - CFD pressure visualization (recommended: 1200x800px)
- `cfd-velocity.png` - CFD velocity visualization (recommended: 1200x800px)
- `optimized-fan.png` - Optimized design render (recommended: 1600x1200px)

## 🎨 Features

- **Apple-style Design**: Clean, minimal, with generous whitespace
- **Smooth Animations**: Framer Motion scroll-triggered fade-ins
- **Floating Hero**: Animated hero image with CSS keyframes
- **Fully Responsive**: Mobile-first design approach
- **Performance Optimized**: Next.js Image optimization

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and deploy

Or use the Vercel CLI:
```bash
npm i -g vercel
vercel
```

## 📝 License

MIT

