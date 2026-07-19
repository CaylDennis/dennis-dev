# Dennis.dev — Portfolio (Next.js + Tailwind)

This is the original static HTML/CSS portfolio converted into a Next.js (App Router) project using React components and Tailwind CSS for styling.

## Structure

```
src/
  app/
    layout.js       # Root layout, fonts, metadata
    page.js         # Assembles all sections
    globals.css     # Tailwind directives + a few custom gradients
  components/
    Header.js       # Fixed nav bar
    Hero.js         # Landing/banner section
    About.js        # Education timeline + skills grid
    Projects.js      # Project cards grid
    Contact.js       # Contact form (Formspree)
    Footer.js        # Footer
public/
  assets/img/       # Put project1.PNG (and other images) here
```

All colors from the original CSS variables (`--bg-dark`, `--bg-card`, `--primary-blue`, `--sky-blue`, `--text-main`, `--text-muted`) are defined as custom Tailwind theme colors in `tailwind.config.js`, so you can use classes like `bg-bg-dark`, `text-sky-blue`, `border-primary-blue`, etc.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Notes / things to double check

- The first project card references `/assets/img/project1.PNG` — drop your actual image into `public/assets/img/` (the folder is already created, just add the file).
- The other three project cards were placeholders in the original HTML (all three were literally identical "Interactive Data Visualization Canvas" copies) — edit `src/components/Projects.js` to add your real projects.
- The contact form now sends email directly via [Resend](https://resend.com) instead of Formspree — see **Contact form setup** below.
- Social links in the footer were commented out in the original — I preserved that as a comment in `Footer.js` if you want to re-enable them later.
- The nav menu on mobile is hidden (`hidden md:flex`), matching the original's mobile behavior (nav-menu was fully hidden below 768px in the source CSS). Add a mobile menu/hamburger if you'd like real mobile navigation.

## Contact form setup (Resend)

The contact form posts to `src/app/api/contact/route.js`, which sends the message to your inbox using [Resend](https://resend.com) (free tier: 3,000 emails/month, no credit card needed).

1. Sign up at https://resend.com and grab your API key from the Dashboard → API Keys.
2. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
3. Fill in `.env.local`:
   ```
   RESEND_API_KEY=re_Q9nvw99S_D5RFZTXqbsEtg84TWuwQjxW5
   CONTACT_EMAIL=cayldennis@gmail.com
   ```
4. Restart `npm run dev` so the new env vars load.

That's it — submitting the form now sends an email straight to `CONTACT_EMAIL`, with the visitor's email set as "reply-to" so you can just hit reply.

**Note on the "from" address:** the API route sends from Resend's shared test address (`onboarding@resend.dev`), which works immediately with zero setup. If you want emails to come from your own domain (e.g. `contact@denniscayl.dev`), verify that domain in the Resend dashboard, then update the `from` field in `src/app/api/contact/route.js`.

**When deploying** (Vercel, etc.), add `RESEND_API_KEY` and `CONTACT_EMAIL` as environment variables in your hosting provider's dashboard — `.env.local` is gitignored and won't be deployed automatically.

## Build for production

```bash
npm run build
npm start
```
