# Walter Lugalia — portfolio

    npm install
    npm run dev      # http://localhost:3000

## Adding your assets
- Flutter logo (top phone): download it from Flutter's official brand page, save to `public/images/`, set `flutterLogo` in `src/data/profile.ts`.
- CV: copy to `public/` and set `cvPath` in `src/data/profile.ts` (remove your phone number first).
- Hero photo/screenshot: copy to `public/images/` and set `heroImage`.
- Project screenshots and links: `src/data/projects.ts` and `public/images/`.

## Status
All sections built. Waiting on: CV file.

## Deploy
Push to GitHub, then import the repository at vercel.com (Next.js is detected automatically).
