# Fix GitHub Pages preview

Your **`gh-pages` branch is already published** (green workflow). You only need to **connect it in Settings once**.

## Do this now (about 30 seconds)

1. Open: **https://github.com/SureshBattula1/PortfolioHub/settings/pages**

2. Under **Build and deployment** → **Source**, choose **Deploy from a branch** (not GitHub Actions).

3. Set:
   - **Branch:** `gh-pages`
   - **Folder:** `/ (root)`
4. Click **Save**.

5. Wait 1–2 minutes, then open your site:

   ### **https://sureshbattula1.github.io/PortfolioHub/**

Use your phone or laptop browser. Swipe slides, tap **Slides**, download **↓ PPT** if needed.

> **Private repo:** Stay signed in to GitHub as **SureshBattula1**. If Pages does not appear, you may need **GitHub Pro** for private Pages, or set the repository to **Public**.

---

## After that

Every push to `main` runs **Deploy site to GitHub Pages** and updates `gh-pages` automatically.

## Local preview

```bash
python3 -m http.server 8765
```

Open http://localhost:8765