# Rishav Yadav — Software Engineer Portfolio

The static website is in `site/`. It uses semantic HTML, CSS and vanilla JavaScript, with no build step or third-party runtime dependencies. Project, experience, event, skill, timeline and certification content lives in `site/src/data.js`; the original design styles live in `site/styles.css`, with the portfolio redesign additions in `site/portfolio-v2.css`.

## Run locally

From this workspace, run:

```powershell
py -m http.server 8000 --directory site
```

Open `http://localhost:8000`. If the Python launcher is unavailable, use any static file server with `site/` as its document root. Opening `index.html` directly is not supported because the content modules use ES module imports.

The site is currently served locally at `http://localhost:8000` in this workspace. After changing files, refresh the page; use Ctrl+Shift+R if the browser keeps an older cached view. To start your own local server, run the command above from the workspace root and leave that terminal open while viewing the site.

## Deploy

Deploy the contents of `site/` as a static site. For Vercel, set the project root to `site`, leave the build command empty, and use `.` as the output directory. For Netlify, choose `site/` as the publish directory. There is no build command or environment variable. It has not been deployed from this workspace.

## Assets

- Portrait: `site/assets/portrait.jpg`
- Résumé PDF: `site/assets/Rishav-Yadav-Resume.pdf`
- Project screenshots: `site/assets/projects/`
- Event photos: `site/assets/events/`
- Genuine certificate images supplied with the project: `site/assets/certificates/`

Replace files at those paths to update visuals. Update associated project or certificate records in `site/src/data.js` when names, descriptions or paths change. The site does not use a custom domain or canonical URL.

## Contact form

The form validates fields in the browser and opens the visitor's email client with a pre-filled message to `rishavyadav87421@gmail.com`. It does not send a message itself. A backend or hosted form service would be needed for direct submission.
