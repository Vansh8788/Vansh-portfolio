# Vansh Malhotra — 3D portfolio

Plain HTML, CSS and JavaScript. No build step.

## Run
Open `index.html`, or run `python -m http.server` in this folder and visit http://localhost:8000.
Needs internet for Three.js (cdnjs), Google Fonts and the weather demo (Open-Meteo).

## Edit (top of `script.js`)
- `CONFIG.resumeUrl`: already set to `resume.pdf` (included in this folder). Replace the file to update your résumé.
- `CONFIG.formEndpoint`: a form service URL (e.g. Formspree). Empty = opens the visitor's email app.
- `PROJECTS[].repo` / `live`: GitHub and demo links. Buttons appear once set.
- `SKILLS`, `PROJECTS`, `LAYERS`: globe, charts and cards update from these.
  Intro, education, certifications and contact text are in `index.html`, and also in the terminal, vCard and degree-bar code.

## Deploy on Render
Push to your repository, then use a Static Site with an empty build command and publish directory `.`
(If your current Render service is a Node or other web service, create a new Static Site instead.)

## Check before publishing
- The degree bar assumes Aug 2023 to Jun 2027.
- Your phone number is public on the page, as on your current site.
