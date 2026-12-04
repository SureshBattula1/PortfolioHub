# school-management-demo-ppt

BigBridz **School Management System** — explained demo (18 slides).

Standalone repository: PowerPoint deck, optional web presenter, and a script to rebuild the `.pptx`.

## PowerPoint (main file)

Open on your laptop:

**`BigBridz_School_Management_Demo_Responsive.pptx`**

- 16:9 widescreen, safe margins  
- 2×2 card layouts (better on laptops and projectors)  
- Word-wrapped text to reduce clipping  

Original upload: `BigBridz_School_Management_Demo_Presentation.pptx`

Regenerate:

```bash
pip install python-pptx
python3 build_pptx.py
```

## Web deck (phones / browser)

```bash
python3 -m http.server 8765
```

Open `http://localhost:8765/` — Prev/Next, arrow keys, or swipe.

## Clone on your laptop

After the GitHub repo exists:

```bash
git clone https://github.com/SureshBattula1/school-management-demo-ppt.git
cd school-management-demo-ppt
```

Then open the `.pptx` in PowerPoint.

## Files

| File | Purpose |
|------|---------|
| `BigBridz_School_Management_Demo_Responsive.pptx` | Fixed layout deck |
| `build_pptx.py` | Regenerate PowerPoint |
| `index.html`, `styles.css`, `app.js` | Responsive browser deck |
| `assets/logo.jpg` | BigBridz logo |

## Connect this folder to a **new** GitHub repo

See **`CONNECT_GITHUB.md`** for one-time setup (create repo + push).