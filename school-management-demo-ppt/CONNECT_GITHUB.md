# Connect to GitHub: `school-management-demo-ppt`

The cloud agent cannot create repositories on your personal account. Do this **once** on your laptop (or GitHub in the browser).

## Step 1 — Create empty repo on GitHub

1. Open **https://github.com/new**
2. **Repository name:** `school-management-demo-ppt`
3. **Private** or Public (your choice)
4. **Do not** add README, .gitignore, or license (empty repo)
5. Click **Create repository**

## Step 2 — Push this folder (on your laptop)

If you cloned **PortfolioHub**, go to the presentation-only folder:

```bash
cd school-management-demo-ppt
```

If you only have this folder locally:

```bash
cd path/to/school-management-demo-ppt
```

Then:

```bash
git init
git add .
git commit -m "Initial commit: BigBridz school management demo presentation"
git branch -M main
git remote add origin https://github.com/SureshBattula1/school-management-demo-ppt.git
git push -u origin main
```

Sign in as **SureshBattula1** when Git prompts you.

## Step 3 — Open in Cursor on your laptop

1. **File → Clone from GitHub**
2. Select **`school-management-demo-ppt`**
3. Open **`BigBridz_School_Management_Demo_Responsive.pptx`**

## Alternative — push from PortfolioHub without re-cloning

From the **PortfolioHub** repo root (after `git pull`):

```bash
git fetch origin
git checkout cursor/responsive-bigbridz-presentation-e127
git subtree split --prefix=school-management-demo-ppt -b ppt-only
git push https://github.com/SureshBattula1/school-management-demo-ppt.git ppt-only:main
```

Create the empty GitHub repo in Step 1 first, or the push will fail.