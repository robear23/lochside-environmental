# Lochside Environmental Website

This is the source code for the Lochside Environmental website. Built with React, TypeScript, Vite, and Tailwind CSS v4.

## Running the project

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```
   The output will be in the `dist` directory, ready to deploy to Netlify, Vercel, Cloudflare Pages, etc.

## Content Management

All site content is centralized in `src/content/site.ts`. You do not need to edit any JSX files to update text, links, or placeholders. 

### Placeholders needing real data

Before launch, you MUST replace the following placeholder values in `src/content/site.ts`:

- `{{VOLUNTEERS}}` (in `mission.stats[0]`) - Must be a real, verifiable number.
- `{{BAGS_COLLECTED}}` (in `mission.stats[1]`) - Must be a real, verifiable number.
- `{{CLEANUPS_HELD}}` (in `mission.stats[2]`) - Must be a real, verifiable number.
- `{{LOCATION}}` (in `beforeAfter.caption`) - The location of the before/after slider photos.
- `{{DATE}}` (in `beforeAfter.caption`) - The date of the before/after slider photos.

### AI Generated Images

The following images in `public/img` were AI-generated for illustrative purposes and **MUST be replaced** with actual, authentic photography from Lochside Environmental before launch:

- `mission-shoreline.jpg`
- `work-cleanup.jpg`
- `work-habitat.jpg`
- `work-community.jpg`
- `work-outreach.jpg`
- `beforeafter-before.jpg`
- `beforeafter-after.jpg`
- `where-we-work.jpg`
- `getinvolved-volunteers.jpg`
- `tiktok-still-1.jpg`, `tiktok-still-2.jpg`, `tiktok-still-3.jpg`

*Note: `hero-loch-dawn.jpg` and `hero-loch-mobile.jpg` can technically remain as they are generic illustrative backgrounds, but authentic photos are always preferred.*

## Form Backend Integration

The "Join the Next Clean-up" form currently uses a `mailto:` link as no backend exists. To connect a real backend (like Formspree, Netlify Forms, or an API route):

1. Open `src/components/sections/GetInvolved.tsx`
2. Locate the `handleSubmit` function.
3. Replace the `window.location.href = mailto:...` logic with a `fetch` request to your endpoint.

## Structure and Styling

- **Design System**: The site strictly adheres to the 5px grid rhythm, Loch Navy/Pine color scheme, and specific typographic treatments (light uppercase headings, weight-based emphasis).
- **Styling**: Configured purely via Tailwind v4's CSS-first `@theme` in `src/index.css`.
- **Motion**: Powered by `framer-motion` and respects `prefers-reduced-motion` settings.
