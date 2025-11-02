# Professional Portfolio Web App

A modern, responsive, full-stack portfolio website built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Firebase**.

## Features

- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Hero Section**: Eye-catching introduction with your name and title
- **About Me**: Personal introduction with skills showcase
- **Projects Section**: Display your projects with technologies, GitHub links, and live demos
- **Contact Section**: Social links, email, and resume download
- **Admin Dashboard**: Simple admin panel to add/edit/delete projects
- **Firebase Integration**: Ready to connect to Firebase for dynamic data storage
- **Dark Mode Support**: Automatically adapts to user's system preferences
- **SEO Friendly**: Built with Next.js for optimal performance and SEO

## Quick Start

### 1. Installation

```bash
# Navigate to project directory
cd portfolio-app

# Install dependencies
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Customize Your Portfolio

#### Update Personal Information

Edit `/app/page.tsx`:

```typescript
const contactInfo: ContactInfo = {
  email: "your.email@example.com",           // Your email
  linkedin: "https://www.linkedin.com/in/yourusername",  // Your LinkedIn
  github: "https://github.com/yourusername",              // Your GitHub
  resumeUrl: "/resume/resume.pdf",
};
```

#### Update Hero Section

Edit `/components/Hero.tsx`:

```typescript
// Change your name and title
<h1>Hi, I'm <span>Your Name</span></h1>
<p>Your Title / Role</p>
```

#### Update About Me

Edit `/components/About.tsx`:
- Update the about text
- Add/remove skills in the `skills` array

#### Add Your Projects

Edit `/data/projects.json`:

```json
{
  "id": "1",
  "name": "Your Project Name",
  "description": "Project description...",
  "technologies": ["React", "Node.js", "MongoDB"],
  "githubLink": "https://github.com/yourusername/project",
  "liveLink": "https://your-project.vercel.app"
}
```

#### Add Your Resume

Place your resume PDF in `/public/resume/resume.pdf`

## Firebase Setup (Optional - for Dynamic Data)

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project"
3. Follow the setup wizard

### 2. Get Firebase Configuration

1. In Firebase Console, go to Project Settings
2. Scroll down to "Your apps"
3. Click the web icon (</>)
4. Copy the configuration values

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Add your Firebase credentials:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 4. Set Up Firestore Database

1. In Firebase Console, go to Firestore Database
2. Click "Create Database"
3. Choose "Start in test mode" (or production mode with rules)
4. Create a collection named `projects`

### 5. Update Code to Use Firebase

Uncomment Firebase import in `/app/page.tsx`:

```typescript
import { getProjects } from "@/lib/firebaseHelpers";

export default async function Home() {
  // Fetch projects from Firebase
  const projects = await getProjects();
  // ... rest of code
}
```

## Admin Dashboard

Access the admin dashboard at `/admin`

**Default Password**: `admin123`

Features:
- Add new projects
- Edit existing projects
- Delete projects
- Real-time preview

**Note**: For production, implement proper authentication using Firebase Auth or NextAuth.js

## Deployment

### Deploy to Vercel (Recommended - Free)

#### Method 1: Using Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Follow the prompts
```

#### Method 2: Using Vercel Dashboard

1. Push your code to GitHub
2. Go to [Vercel Dashboard](https://vercel.com/dashboard)
3. Click "Import Project"
4. Select your GitHub repository
5. Configure environment variables (if using Firebase)
6. Click "Deploy"

### Environment Variables on Vercel

If using Firebase:

1. Go to your project on Vercel
2. Navigate to Settings → Environment Variables
3. Add all Firebase variables from `.env.local`
4. Redeploy the project

### Deploy to Firebase Hosting

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase
firebase init hosting

# Build the project
npm run build

# Deploy
firebase deploy
```

## Project Structure

```
portfolio-app/
├── app/
│   ├── admin/           # Admin dashboard
│   ├── page.tsx         # Main page
│   ├── layout.tsx       # Root layout
│   └── globals.css      # Global styles
├── components/
│   ├── Hero.tsx         # Hero section
│   ├── About.tsx        # About section
│   ├── Projects.tsx     # Projects section
│   ├── Contact.tsx      # Contact section
│   └── Navigation.tsx   # Navigation bar
├── lib/
│   ├── firebase.ts      # Firebase configuration
│   ├── firebaseHelpers.ts  # Firebase helper functions
│   └── types.ts         # TypeScript types
├── data/
│   └── projects.json    # Project data (static)
├── public/
│   └── resume/          # Resume PDF location
└── README.md
```

## Technologies Used

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Firebase**: Backend-as-a-Service (Firestore, Auth)
- **Vercel**: Deployment platform

## Customization Tips

### Change Color Scheme

Edit Tailwind classes in components:
- `bg-blue-600` → Change to your preferred color
- `text-blue-600` → Update text colors
- Gradient classes: `from-blue-600 to-purple-600`

### Add New Sections

Create a new component in `/components/` and import it in `/app/page.tsx`

### Modify Animations

Edit animations in `/app/globals.css`:

```css
@keyframes your-animation {
  from { /* start state */ }
  to { /* end state */ }
}
```

## Common Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Deployment
vercel               # Deploy to Vercel
firebase deploy      # Deploy to Firebase
```

## Troubleshooting

### Build Errors

```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run build
```

### Firebase Connection Issues

- Verify environment variables are set correctly
- Check Firebase project settings
- Ensure Firestore rules allow read/write access

### Styling Issues

- Clear browser cache
- Check Tailwind configuration
- Verify CSS imports in `layout.tsx`

## Performance Optimization

- Images: Use Next.js `<Image>` component for automatic optimization
- Fonts: Pre-load custom fonts in `layout.tsx`
- Code splitting: Next.js handles this automatically
- Lazy loading: Implement for images and components

## Security Best Practices

1. **Never commit `.env.local`** - Add to `.gitignore`
2. **Use Firebase Security Rules** - Restrict database access
3. **Implement proper authentication** - Replace simple password with Firebase Auth
4. **Sanitize user inputs** - In admin dashboard forms
5. **Use HTTPS** - Vercel provides this automatically

## Support

For issues or questions:
- Check the [Next.js Documentation](https://nextjs.org/docs)
- Visit [Firebase Documentation](https://firebase.google.com/docs)
- Review [Tailwind CSS Docs](https://tailwindcss.com/docs)

## License

MIT License - Feel free to use this template for your portfolio!

---

**Built with ❤️ using Next.js, Tailwind CSS, and Firebase**

Happy coding! 🚀
