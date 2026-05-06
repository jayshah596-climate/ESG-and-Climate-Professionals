# ESG & Climate Portfolio Hub

A production-ready, fully static web application showcasing ESG, sustainability, and climate professionals' portfolios globally.

## Features

- **Search & Filter** — search by name, skill, framework, location; filter by ESG domain, experience level, region, framework, impact area, and industry
- **12 Sample Profiles** — realistic ESG/climate professional profiles across all key domains
- **Individual Profile Pages** — full bio, experience timeline, projects/case studies, framework tags
- **Submission Form** — add your own profile (stored locally, pending review)
- **Dark Mode** — toggle with persistent preference
- **Favorites** — save/unsave profiles to localStorage
- **SEO Optimised** — `generateMetadata` per profile, OpenGraph tags
- **Cloudflare Pages Ready** — fully static export (`output: 'export'`)

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v3 |
| Animation | Framer Motion |
| Icons | Lucide React |
| Data | JSON flat file (zero database) |
| Images | DiceBear Avatars (free, no API key) |
| Deploy | Cloudflare Pages |

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Install & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

This generates a static `out/` directory ready for deployment.

## Deployment — Cloudflare Pages

### Option 1: Cloudflare Dashboard (Recommended)

1. Push your repo to GitHub
2. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Pages** → **Create a project**
3. Connect your GitHub repository
4. Set build settings:
   - **Framework preset**: Next.js (Static HTML Export)
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
   - **Environment variable**: `NODE_VERSION = 20`
5. Click **Save and Deploy**

### Option 2: Wrangler CLI

```bash
# Install Wrangler
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Deploy
npx wrangler pages deploy out --project-name esg-climate-portfolio-hub
```

## Adding Profiles

### Via Submission Form
Visit `/submit` in the app to fill in your details. The generated JSON will be shown — you can copy it and open a GitHub PR to add it to `data/profiles.json`.

### Directly via JSON
Add a new entry to `data/profiles.json` following this structure:

```json
{
  "id": "your-name-slug",
  "name": "Your Name",
  "title": "Your Role",
  "bio": "Short bio (2-3 sentences)...",
  "fullBio": "Full bio (4-5 sentences)...",
  "location": "City, Country",
  "region": "Europe",
  "esgDomain": "Climate Risk",
  "experienceLevel": "Senior",
  "skills": ["TCFD", "Python", "GIS"],
  "frameworks": ["TCFD", "ISSB"],
  "impactAreas": ["Mitigation", "Adaptation"],
  "industries": ["Finance", "Energy"],
  "featured": false,
  "joinedDate": "2024-01-01",
  "image": "https://api.dicebear.com/7.x/personas/svg?seed=YourName&backgroundColor=d1fae5",
  "links": {
    "portfolio": "https://yoursite.com",
    "linkedin": "https://linkedin.com/in/yourprofile"
  },
  "experience": [],
  "projects": []
}
```

## Project Structure

```
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Homepage
│   ├── globals.css             # Global styles + Tailwind
│   ├── profiles/[slug]/
│   │   ├── page.tsx            # Individual profile (SSG)
│   │   └── not-found.tsx       # 404 page
│   └── submit/
│       └── page.tsx            # Submit form page
├── components/
│   ├── ThemeProvider.tsx       # Dark mode context
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── SearchBar.tsx
│   ├── FilterPanel.tsx
│   ├── ProfileCard.tsx
│   ├── ProfileGrid.tsx
│   ├── FeaturedSection.tsx
│   ├── ProfileDetail.tsx
│   ├── FavoriteButton.tsx
│   └── SubmissionForm.tsx
├── data/
│   └── profiles.json           # All profile data
├── lib/
│   ├── profiles.ts             # Data utilities
│   └── utils.ts                # cn() helper
├── types/
│   └── index.ts                # TypeScript types
├── next.config.js              # Static export config
├── tailwind.config.ts
└── wrangler.toml               # Cloudflare Pages config
```

## ESG Domains Covered

- Climate Risk
- Sustainable Finance
- Carbon Markets
- ESG Reporting
- Nature & Biodiversity
- Climate Tech
- Net Zero Strategy
- Sustainable Infrastructure
- Climate Data & Analytics

## License

MIT — free to use, fork, and deploy.
