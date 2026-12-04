# Preview this website on GitHub

Deployments failed with **404** until GitHub Pages is turned on. Use **Option A** first; if it still fails, use **Option B**.

---

## Option A — GitHub Actions (recommended)

1. Open: https://github.com/SureshBattula1/PortfolioHub/settings/pages  

2. **Build and deployment** → **Source** → select **GitHub Actions**.  
   (If you don’t see this, save any change on the Pages screen first, then refresh.)

3. Open: https://github.com/SureshBattula1/PortfolioHub/actions/workflows/deploy-pages.yml  

4. **Run workflow** → branch `main` → **Run workflow**.

5. When green, your site is:  
   **https://sureshbattula1.github.io/PortfolioHub/**

---

## Option B — Deploy from branch (if Option A still fails)

1. Open Actions: https://github.com/SureshBattula1/PortfolioHub/actions/workflows/publish-gh-pages-branch.yml  

2. **Run workflow** on `main` (creates/updates the `gh-pages` branch).

3. Open: https://github.com/SureshBattula1/PortfolioHub/settings/pages  

4. **Source** → **Deploy from a branch**  
   - Branch: **`gh-pages`**  
   - Folder: **`/ (root)`**  
   - **Save**

5. Wait 1–2 minutes, then open:  
   **https://sureshbattula1.github.io/PortfolioHub/**

---

## Private repository note

This repo is **private**. You must be **signed in to GitHub**.  
If Pages never appears, your account may need **GitHub Pro** for private-repo Pages, or make the repository **public** under Settings → General → Danger zone.

---

## Local preview (no GitHub)

```bash
python3 -m http.server 8765
```

Open http://localhost:8765