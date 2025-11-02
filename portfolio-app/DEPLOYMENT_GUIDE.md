# Complete Deployment Guide

## Prerequisites

Before deploying, make sure:

- [ ] You've customized all personal information
- [ ] All your projects are added
- [ ] Your resume PDF is in place
- [ ] The build works locally (`npm run build`)
- [ ] You have a GitHub account
- [ ] You have a Vercel account (free at vercel.com)

## Method 1: Deploy via Vercel Dashboard (Recommended - Easiest)

This is the easiest method, perfect for beginners.

### Step 1: Push to GitHub

```bash
# Navigate to your portfolio directory
cd /vercel/sandbox/portfolio-app

# Initialize git repository
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial portfolio setup"

# Rename branch to main
git branch -M main

# Create a new repository on GitHub
# Go to github.com → Click "+" → "New repository"
# Repository name: "portfolio" (or your choice)
# Keep it public
# DON'T initialize with README, .gitignore, or license
# Click "Create repository"

# Copy the commands GitHub shows you, or use:
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git

# Push your code
git push -u origin main
```

### Step 2: Deploy on Vercel

1. **Go to Vercel**: https://vercel.com/dashboard
2. **Sign in** with GitHub
3. Click **"Import Project"** or **"Add New"** → **"Project"**
4. **Import Git Repository**:
   - Select your GitHub account
   - Find your `portfolio` repository
   - Click **"Import"**
5. **Configure Project**:
   - Project Name: (auto-filled, you can change it)
   - Framework Preset: Next.js (auto-detected)
   - Root Directory: `./` (leave as is)
   - Build Command: `npm run build` (auto-filled)
   - Output Directory: `.next` (auto-filled)
   - Install Command: `npm install` (auto-filled)
6. **Environment Variables** (skip for now if not using Firebase):
   - Click "Add" if you need Firebase variables
   - Add each variable from your `.env.local`
7. Click **"Deploy"**

### Step 3: Wait for Deployment

- Deployment takes 2-5 minutes
- You'll see a progress screen
- When done, you'll get a success message

### Step 4: Get Your Live URL

Your site is now live at:
```
https://your-project-name.vercel.app
```

You can also add a custom domain later!

---

## Method 2: Deploy via Vercel CLI (For Developers)

This method gives you more control.

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

Follow the prompts to authenticate.

### Step 3: Deploy

```bash
# Make sure you're in the portfolio directory
cd /vercel/sandbox/portfolio-app

# Deploy
vercel

# You'll be asked:
# Set up and deploy? Yes
# Which scope? (Select your account)
# Link to existing project? No
# What's your project's name? my-portfolio (or your choice)
# In which directory is your code located? ./ (press Enter)
# Want to override settings? No (press Enter)
```

### Step 4: Production Deployment

```bash
# Deploy to production
vercel --prod
```

Your site is now live!

---

## Method 3: Deploy to Firebase Hosting (Alternative)

If you prefer Firebase over Vercel.

### Step 1: Install Firebase CLI

```bash
npm install -g firebase-tools
```

### Step 2: Login to Firebase

```bash
firebase login
```

### Step 3: Initialize Firebase

```bash
# In your portfolio directory
cd /vercel/sandbox/portfolio-app

# Initialize Firebase
firebase init hosting

# You'll be asked:
# Use an existing project? (Select or create one)
# What do you want to use as your public directory? out
# Configure as a single-page app? No
# Set up automatic builds with GitHub? (Optional - Yes if you want)
```

### Step 4: Update package.json

Add export script to `package.json`:

```json
{
  "scripts": {
    "build": "next build",
    "export": "next build && next export"
  }
}
```

### Step 5: Update next.config.ts

Add output config:

```typescript
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
};
```

### Step 6: Build and Deploy

```bash
# Build for export
npm run build

# Copy build to 'out' directory
cp -r .next/static out/_next/static

# Deploy to Firebase
firebase deploy
```

Your site is now live at:
```
https://your-project.firebaseapp.com
```

---

## Adding Environment Variables (For Firebase Integration)

If you're using Firebase for dynamic data:

### On Vercel:

1. Go to your project on Vercel
2. Click **Settings**
3. Click **Environment Variables**
4. Add each variable:
   - Name: `NEXT_PUBLIC_FIREBASE_API_KEY`
   - Value: Your Firebase API key
   - Environment: All (Production, Preview, Development)
5. Repeat for all Firebase variables:
   - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
   - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
   - `NEXT_PUBLIC_FIREBASE_APP_ID`
6. Redeploy your project

### On Firebase Hosting:

Environment variables are set locally in `.env.local` and bundled during build.

---

## Custom Domain (Optional)

Make your portfolio available at your own domain (e.g., `www.yourname.com`).

### On Vercel:

1. Buy a domain (Namecheap, GoDaddy, Google Domains)
2. In Vercel Dashboard:
   - Go to your project
   - Click **Settings** → **Domains**
   - Click **Add**
   - Enter your domain
   - Follow DNS configuration instructions
3. Update DNS records at your domain registrar
4. Wait for DNS propagation (up to 48 hours)

### On Firebase:

1. In Firebase Console:
   - Go to **Hosting**
   - Click **Add custom domain**
   - Enter your domain
   - Follow verification steps
2. Update DNS records
3. Wait for SSL certificate (automatic)

---

## Post-Deployment Checklist

After deployment:

- [ ] Visit your live URL
- [ ] Test all navigation links
- [ ] Try downloading resume
- [ ] Click on GitHub/LinkedIn links
- [ ] Test on mobile device
- [ ] Check loading speed (use PageSpeed Insights)
- [ ] Verify no console errors
- [ ] Test admin panel (yourdomain.com/admin)
- [ ] Share URL with friends for feedback

---

## Updating Your Deployed Site

### If deployed via Vercel + GitHub:

```bash
# Make your changes
# Then:
git add .
git commit -m "Update projects"
git push

# Vercel automatically rebuilds and deploys!
```

### If deployed via Vercel CLI:

```bash
# Make your changes
# Then:
vercel --prod
```

### If deployed via Firebase:

```bash
# Make your changes
npm run build
firebase deploy
```

---

## Troubleshooting

### Build Fails on Vercel

**Error: Module not found**
```bash
# Locally:
rm -rf node_modules package-lock.json
npm install
npm run build

# If successful, push to GitHub
git add .
git commit -m "Fix dependencies"
git push
```

**Error: Type errors**
```bash
# Check TypeScript errors locally:
npm run build

# Fix errors in the reported files
# Then push changes
```

### Site is Slow

1. Check image sizes (use compressed images)
2. Check bundle size: `npm run build` shows bundle info
3. Enable Vercel Analytics (free)
4. Use Next.js Image component for all images

### Resume Won't Download

1. Verify file exists: `/public/resume/resume.pdf`
2. Check file name is lowercase: `resume.pdf`
3. Check file size < 2MB
4. Try clearing Vercel cache: Settings → Data → Clear Cache

### Environment Variables Not Working

1. Verify variable names start with `NEXT_PUBLIC_`
2. Check no typos in variable names
3. Redeploy after adding variables
4. Check variables in Vercel Settings → Environment Variables

### Admin Panel Not Working

1. Check you're at `/admin` not `admin`
2. Password is case-sensitive: `admin123`
3. Clear browser cache
4. Check browser console for errors

---

## Performance Optimization

### After Deployment:

1. **Run Lighthouse Audit**:
   - Open your site in Chrome
   - Right-click → Inspect
   - Go to "Lighthouse" tab
   - Click "Generate report"
   - Aim for 90+ scores

2. **Check PageSpeed Insights**:
   - Go to https://pagespeed.web.dev/
   - Enter your URL
   - Review suggestions

3. **Enable Vercel Analytics** (Free):
   - Go to your project on Vercel
   - Click "Analytics"
   - Enable Web Analytics

---

## Security Checklist

Before making your portfolio public:

- [ ] `.env.local` is in `.gitignore` (already done)
- [ ] No API keys in code (use environment variables)
- [ ] Admin password changed from default
- [ ] All external links use `rel="noopener noreferrer"`
- [ ] No sensitive information in public repos
- [ ] Firebase security rules configured (if using Firebase)

---

## Sharing Your Portfolio

Once deployed, share your portfolio:

**On LinkedIn:**
- Add to "Featured" section
- Update headline with link
- Share a post announcing your new portfolio

**On Resume:**
- Add link in header: "Portfolio: yoursite.vercel.app"
- Add QR code (optional, looks professional)

**On GitHub:**
- Add link to your GitHub profile
- Pin the repository
- Add good README to the repo

**On Job Applications:**
- Include link in cover letters
- Add to application forms
- Mention in emails to recruiters

**Example LinkedIn Post:**
```
Excited to share my new portfolio website! 🚀

Built with Next.js, TypeScript, and Tailwind CSS, showcasing my latest projects in web development and data science.

Check it out: [your-url]

Would love your feedback! #WebDevelopment #Portfolio #NextJS
```

---

## Monitoring Your Portfolio

### Vercel Analytics (Free)

Track visitors:
- Page views
- Geographic data
- Device types
- Performance metrics

Enable in Vercel Dashboard → Analytics.

### Google Analytics (Optional)

1. Create GA4 property
2. Get measurement ID
3. Add to `/app/layout.tsx`:

```typescript
// In <head>
<Script
  src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`}
  strategy="afterInteractive"
/>
```

---

## Cost Breakdown

**Free Forever:**
- Vercel Hosting (for personal projects)
- Firebase Free Tier (1GB storage, 10GB transfer/month)
- GitHub (public repositories)
- Domain (only if you want custom domain: ~$10-15/year)

**Your total cost: $0** (or $10-15/year for custom domain)

---

## Next Steps After Deployment

1. **Add to Portfolio**:
   - The portfolio itself is a project!
   - Add it to your LinkedIn
   - Include on your resume

2. **Collect Feedback**:
   - Share with friends and mentors
   - Post on social media
   - Join dev communities and share

3. **Keep Updated**:
   - Add new projects as you build them
   - Update skills as you learn
   - Refresh content every few months

4. **Enhance Over Time**:
   - Add blog section
   - Add contact form
   - Integrate Google Analytics
   - Add more projects

---

**Congratulations! Your portfolio is now live! 🎉**

Share it with the world and watch the opportunities come in!

Need help? Check other docs:
- `README.md` - Full documentation
- `SETUP_GUIDE.md` - Customization
- `PROJECT_SUMMARY.md` - Overview
