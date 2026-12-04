# Preview this website on GitHub

## One-time setup (about 30 seconds)

1. Open **Pages settings**:  
   https://github.com/SureshBattula1/PortfolioHub/settings/pages

2. Under **Build and deployment** → **Source**, choose **GitHub Actions**.

3. Go to **Actions**:  
   https://github.com/SureshBattula1/PortfolioHub/actions/workflows/deploy-pages.yml

4. Click **Run workflow** → **Run workflow** (on branch `main`).

5. When the run is green, return to **Settings → Pages**. You’ll see the live URL, usually:

   **https://sureshbattula1.github.io/PortfolioHub/**

Open that link on your **phone or laptop** to preview the presentation.

> This repository is **private**. You (and collaborators) must be **signed in to GitHub** to view Pages on a private repo.

## Automatic deploys

Every push to `main` runs the deploy workflow again.

## Local preview (no GitHub)

```bash
python3 -m http.server 8765
```

Open http://localhost:8765