# Jedno slovo — كلمة واحدة

Arabic–Czech two-team pantomime and drawing party game.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Publish with GitHub Pages

The deployment workflow is included as `deploy-pages.yml.txt`. GitHub requires the OAuth **workflow** scope to create files inside `.github/workflows`, which the current Kimi GitHub connection does not have.

To activate it, save that file as `.github/workflows/deploy-pages.yml` in the repository (using a GitHub account with workflow permission) and commit it. GitHub Actions will build and publish the game to **https://abud2009.github.io/game/** using HTTPS.
