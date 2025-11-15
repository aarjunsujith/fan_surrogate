# 🚀 Deployment Guide

Complete instructions for setting up, running, and deploying your Desk Fan Portfolio project.

## 📦 Initial Setup

### Step 1: Navigate to Project Directory

```bash
cd deskfan-portfolio
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages:
- Next.js 15
- React 19
- Framer Motion
- Tailwind CSS
- TypeScript
- And all other dependencies

### Step 3: Add Your Images

Place your images in the `public/` directory:
- `fan-hero.png` - Hero section fan render
- `cfd-pressure.png` - CFD pressure visualization
- `cfd-velocity.png` - CFD velocity visualization
- `optimized-fan.png` - Optimized design render

### Step 4: Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your site.

---

## 📤 GitHub Setup & Push

### Step 1: Initialize Git Repository

```bash
git init
```

### Step 2: Add All Files

```bash
git add .
```

### Step 3: Create Initial Commit

```bash
git commit -m "Initial commit: Desk Fan Portfolio"
```

### Step 4: Create GitHub Repository

1. Go to [GitHub](https://github.com) and create a new repository
2. Name it `deskfan-portfolio` (or your preferred name)
3. **Do NOT** initialize with README, .gitignore, or license (we already have these)

### Step 5: Connect and Push

```bash
git remote add origin https://github.com/YOUR_USERNAME/deskfan-portfolio.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

---

## 🌐 Vercel Deployment

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Sign up/Login to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up or log in with your GitHub account

2. **Import Your Repository**
   - Click "Add New..." → "Project"
   - Select your `deskfan-portfolio` repository
   - Click "Import"

3. **Configure Project**
   - Framework Preset: **Next.js** (auto-detected)
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)
   - Install Command: `npm install` (default)

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete (usually 1-2 minutes)
   - Your site will be live at `https://deskfan-portfolio.vercel.app`

5. **Custom Domain (Optional)**
   - Go to Project Settings → Domains
   - Add your custom domain
   - Follow DNS configuration instructions

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```
   
   Follow the prompts:
   - Set up and deploy? **Yes**
   - Which scope? Select your account
   - Link to existing project? **No** (for first deployment)
   - Project name? `deskfan-portfolio`
   - Directory? `./`
   - Override settings? **No**

4. **Production Deploy**
   ```bash
   vercel --prod
   ```

---

## 🔧 Build & Test Locally

Before deploying, test the production build:

```bash
npm run build
npm start
```

Visit [http://localhost:3000](http://localhost:3000) to test the production build.

---

## 📝 Environment Variables

If you need environment variables (not required for this project):

1. Create `.env.local` file:
   ```
   NEXT_PUBLIC_EXAMPLE=value
   ```

2. Add to Vercel:
   - Project Settings → Environment Variables
   - Add your variables

---

## 🐛 Troubleshooting

### Build Errors

- **TypeScript errors**: Run `npm run build` to see detailed errors
- **Missing images**: Ensure all images are in `public/` directory
- **Module not found**: Delete `node_modules` and `.next`, then `npm install`

### Deployment Issues

- **Build fails on Vercel**: Check build logs in Vercel dashboard
- **Images not loading**: Verify image paths in `public/` directory
- **Styling issues**: Ensure Tailwind CSS is properly configured

---

## ✨ Next Steps

1. ✅ Add your actual images to `public/` directory
2. ✅ Customize content in component files
3. ✅ Adjust colors/styling in `globals.css` if needed
4. ✅ Test on multiple devices for responsiveness
5. ✅ Deploy to production

---

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vercel Documentation](https://vercel.com/docs)

