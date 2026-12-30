# SkillKwiz Website

A responsive Next.js website for **SkillKwiz** built with TypeScript and Tailwind CSS. It showcases SkillKwiz's skill assessment platform, company info, employer/employee workflows, and blog posts.

## Pages

- `/` — Home page (hero section, 4-slide carousel, Authenticate Skills, Why Choose SkillKwiz, Testimonials, Sign In / Sign Up)
- `/about` — About Us (Vision, Mission, Purpose, Who We Are, CEO bio, and intro video)
- `/services` — Services portal (Sign In / Sign Up toggle, Employee & Employer flows, confirmation modal, sample report download)
- `/blog` — Blog articles with downloadable sample report links

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Lucide Icons

## Run Locally

1. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```
   *(Use `--legacy-peer-deps` because of a peer dependency mismatch between `react-day-picker` and `date-fns`.)*

2. Start the dev server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
npm start
```

## Notes

- Sample reports (`View Report` and blog links) download `public/dummy-report.pdf`.
- For Vercel deployment, set the Install Command to `npm install --legacy-peer-deps`.

Live Link : https://skillkwiz-website-navy.vercel.app/
