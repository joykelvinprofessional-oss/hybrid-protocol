# Publish from your phone

## 1 • Prepare

Download Hybrid-Protocol.zip. On iPhone, open Files → Downloads and tap the ZIP. On Android, open Files → Downloads → select the ZIP → Extract. Inside you should see 27 files including index.html. Upload those files directly. The ZIP itself and any enclosing folder should stay off the site.

If you already uploaded Stages 1–2, back up your test logs in Settings. Replace the old versions with this entire release. Keep a copy of any edits you made yourself.

## 2 • Create or open the repository

Sign in at https://github.com/new and create a public repository named hybrid-protocol, or open the existing one. Do not upload personal training data or contact information you do not want public. In an empty repository tap “uploading an existing file”. Otherwise use Add file → Upload files. If controls are hidden, use Request Desktop Website in Safari or Desktop site in Chrome.

Select all 27 extracted files. Commit to main. Check that index.html appears next to app.js and sw.js on the first screen of the repository. If your phone only allows one file at a time, repeat the upload. For text files you can also use Add file → Create new file, type the exact filename, paste its full contents, then Commit changes. Upload PNG images as files. Do not paste the image or rename a screenshot.

## 3 • GitHub Pages

Repository → Settings → Pages → Build and deployment → Deploy from a branch → main → / (root) → Save. Wait for the deployment to finish. Use the URL GitHub shows. The usual pattern is https://USERNAME.github.io/hybrid-protocol/ and the coach address ends in /hybrid-protocol/coach.html. Check Actions if deployment fails. See https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## 4 • Install

Open the live HTTPS address online. Android Chrome → ⋮ → Install app or Add to Home screen. iPhone Safari → Share → Add to Home Screen → Add. Open the installed app online, finish the readiness check and set your preferences there. Open the coach page online too. Reload, then test in airplane mode. A ZIP opened locally cannot install the service worker.

## 5 • Maintain and share

Open a repository file → pencil icon → edit → Commit changes. After updating the app, change VERSION in sw.js to a new value such as 3.0.1. Reload online and tap the update bar. If content is stale, close all old tabs and reopen online. Export before clearing website data. Share only the live app address with clients after completing TEST-CHECKLIST.md. Never post their report codes to GitHub.
