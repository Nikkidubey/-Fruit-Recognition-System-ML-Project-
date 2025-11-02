# Quick Setup Guide

## Step-by-Step Personalization

### 1. Update Your Personal Information (5 minutes)

#### In `/app/page.tsx` (lines 12-17):

```typescript
const contactInfo: ContactInfo = {
  email: "nikki.dubey@example.com",           // ← Change this
  linkedin: "https://www.linkedin.com/in/nikkidubey",  // ← Change this
  github: "https://github.com/nikkidubey",              // ← Change this
  resumeUrl: "/resume/resume.pdf",
};
```

#### In `/components/Hero.tsx` (lines 10-15):

```typescript
<h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white">
  Hi, I'm{" "}
  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
    Nikki Dubey  {/* ← Change your name here */}
  </span>
</h1>

<p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 font-medium">
  Aspiring Data Scientist / AI Engineer  {/* ← Change your title here */}
</p>
```

### 2. Update About Me Section (10 minutes)

#### In `/components/About.tsx` (lines 18-32):

```typescript
<p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
  I'm a passionate developer and aspiring data scientist...
  {/* ← Write your own introduction */}
</p>
```

#### Update your skills (lines 3-14):

```typescript
const skills = [
  "Python",
  "Machine Learning",
  // Add or remove skills as needed
];
```

### 3. Add Your Projects (15 minutes)

#### Edit `/data/projects.json`:

Replace the example projects with your actual projects:

```json
[
  {
    "id": "1",
    "name": "Your Real Project Name",
    "description": "What does your project do? What problem does it solve?",
    "technologies": ["Python", "React", "etc"],
    "githubLink": "https://github.com/yourusername/your-repo",
    "liveLink": "https://your-project.com (optional)"
  }
]
```

### 4. Add Your Resume (2 minutes)

1. Export your resume as a PDF
2. Rename it to `resume.pdf`
3. Place it in `/public/resume/resume.pdf`

### 5. Test Locally (5 minutes)

```bash
# Make sure you're in the portfolio-app directory
cd /vercel/sandbox/portfolio-app

# Run the development server
npm run dev
```

Visit: http://localhost:3000

Check:
- [ ] Your name appears correctly
- [ ] All links work (LinkedIn, GitHub, etc.)
- [ ] Projects display correctly
- [ ] Resume downloads
- [ ] Admin panel works (password: admin123)

### 6. Deploy to Vercel (10 minutes)

#### Option A: Using GitHub + Vercel Dashboard

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio setup"
   git branch -M main
   git remote add origin https://github.com/yourusername/portfolio.git
   git push -u origin main
   ```

2. **Deploy on Vercel**:
   - Go to https://vercel.com/dashboard
   - Click "Import Project"
   - Connect your GitHub account
   - Select your portfolio repository
   - Click "Deploy"
   - Your site will be live at `your-project.vercel.app`

#### Option B: Using Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy (from portfolio-app directory)
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? my-portfolio (or your choice)
# - Directory? ./ (current directory)
# - Override settings? No
```

## Customization Ideas

### Change Color Scheme

Find and replace these classes throughout the components:

- `blue-600` → `purple-600`, `green-600`, `pink-600`, etc.
- `from-blue-600 to-purple-600` → Change gradient colors

### Add a Blog Section

1. Create `/components/Blog.tsx`
2. Add blog data in `/data/blog.json`
3. Import and add to `/app/page.tsx`

### Add Contact Form

Replace static contact info with a form using:
- EmailJS (free email service)
- Formspree (form backend)
- Firebase Functions

### Enable Firebase for Dynamic Projects

1. Create Firebase project at https://console.firebase.google.com/
2. Copy configuration values
3. Create `.env.local` and add Firebase config
4. Update `/app/page.tsx` to fetch from Firebase instead of JSON

## Checklist Before Deploying

- [ ] Personal information updated (name, email, links)
- [ ] About section customized
- [ ] Real projects added (not examples)
- [ ] Resume PDF added
- [ ] All links tested and working
- [ ] Tested on mobile view
- [ ] Admin password changed (see note below)
- [ ] Build succeeds (`npm run build`)
- [ ] SEO meta tags updated (in `/app/layout.tsx`)

## Security Note

The admin panel uses a simple password (`admin123`). For production:

1. **Change the password** in `/app/admin/page.tsx` (line 23)
2. Or better: Implement Firebase Authentication
3. Add `.env.local` to `.gitignore` (already done)

## Need Help?

Common issues and solutions:

**Build fails:**
```bash
rm -rf node_modules .next
npm install
npm run build
```

**Styling looks broken:**
- Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
- Check console for errors

**Resume won't download:**
- Ensure file is at `/public/resume/resume.pdf`
- Check file name is exactly `resume.pdf` (lowercase)

**Want to customize more?**
- All components are in `/components/`
- All styling uses Tailwind CSS classes
- Refer to main README.md for detailed docs

---

**Estimated Total Setup Time: 45-60 minutes**

Good luck with your portfolio! 🚀
