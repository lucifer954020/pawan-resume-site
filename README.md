# Pawan Kumar - Resume Website

A static resume site (HTML, CSS, JavaScript). No build step and nothing to install.

## Files
| File | Purpose |
|---|---|
| index.html | Page content |
| style.css | Design, dark and light theme |
| script.js | Menu, animations, skill filters |
| assets/ | Photo, icon, resume PDF and Word file |
| vercel.json / netlify.toml | Hosting settings |

## 1. Upload to GitHub
1. Unzip the file on your computer.
2. On github.com choose **New repository**, name it `resume`, and create it.
3. Click **uploading an existing file**.
4. Open the `pawan-resume-site` folder, select everything **inside** it and drag it in. `index.html` must be at the top level of the repository.
5. Click **Commit changes**.

Do not upload the zip itself. GitHub will not extract it.

## 2a. Deploy on Vercel
1. Sign in at vercel.com with GitHub.
2. **Add New > Project**, then import the repository.
3. Framework Preset: **Other**. Leave the build command empty.
4. Click **Deploy**.

## 2b. Deploy on Netlify
1. Sign in at netlify.com with GitHub.
2. **Add new project > Import an existing project > GitHub**.
3. Pick the repository. Leave the build command empty, publish directory `.`
4. Click **Deploy**.

After this, every commit to GitHub updates the live site.

## Updating
- Text: edit `index.html`.
- Colours: change the values at the top of `style.css`.
- New resume: replace the files in `assets/` using the same names.
- The PDF and Word files do not update automatically when you edit the page.

## Privacy
The site and resume files show your phone number, email, date of birth and photo to anyone with the link.
A private repository hides the source code, but not the published website.
