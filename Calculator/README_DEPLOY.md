Netlify deploy instructions

This file explains quick ways to deploy the `public/` static site to Netlify.

1. Drag & drop (fastest - no git required)

- Ensure `public/` contains `index.html` and `src/calculator.js` (already copied to `public/src/calculator.js`).
- From project root create a zip of `public` (Windows PowerShell):

  Compress-Archive -Path public\* -DestinationPath public.zip -Force

- Open https://app.netlify.com/drop and drag the `public.zip` file (or drag the `public` folder) onto the page.
- Netlify will upload and publish a site. Open the provided URL and test.

2. Deploy from GitHub (recommended for continuous deploys)

- If you have Git installed, commit and push the project to GitHub then import the repo into Netlify.

  # Example PowerShell commands

  cd C:\Calculator
  git init # if repo not initialized
  git add .
  git commit -m "prepare for Netlify deploy"
  git remote add origin https://github.com/<your-username>/calculator.git
  git branch -M main
  git push -u origin main

- In Netlify: New site -> Import from Git -> Choose your GitHub repo -> Set build settings:
  - Build command: (leave empty)
  - Publish directory: public

3. Troubleshooting

- If index loads but browser console shows 404 for `/src/calculator.js`, copy `src/calculator.js` into `public/src/calculator.js` (already done in this project).
- If Netlify publishes a folder structure incorrectly, ensure `index.html` is at the root of the uploaded archive.

4. Alternatives

- Netlify Drop is ideal for quick static hosting. For more advanced sites you can use Vercel or GitHub Pages (copy `public` to `docs/`).

Notes

- This project is static — no server-side code required for the UI. The `server.js` file exists only for local testing or Node-based hosting.
