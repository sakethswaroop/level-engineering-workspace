# Level — Deploy to GitHub Pages

## Create the repository

1. Sign in to GitHub and create a repository named `level-engineering-workspace`.
2. Choose **Public** if you want free GitHub Pages hosting and a public installable app.
3. Extract this ZIP and upload its contents to the repository root (keep `.github/workflows/deploy-pages.yml` and the `icons/` folder in place). Commit the files to the `main` branch.
4. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
5. Open **Actions**, wait for **Deploy Level to GitHub Pages** to finish, then open the URL shown on the workflow run. The URL is usually `https://YOUR-USERNAME.github.io/level-engineering-workspace/`.

## Install on devices

Open the HTTPS Pages URL once while online. On Android and desktop, choose **Install app** or the browser menu’s install option. On iPhone or iPad, open it in Safari and choose **Share → Add to Home Screen**. On other devices, installation depends on the browser; the responsive site itself works in modern browsers.

The app shell is cached for offline launches after the first visit. Progress, palette, theme, and wallpaper are local to each device and do not sync. Wallpaper photos are kept in browser storage and are not uploaded.

This publishes a public website/PWA, not a Google Play or Apple App Store listing. A store release is a separate process.
