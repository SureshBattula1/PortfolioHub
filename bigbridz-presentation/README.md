# BigBridz School Management — Responsive Demo Deck

## PowerPoint (download this)

**File:** [`BigBridz_School_Management_Demo_Responsive.pptx`](./BigBridz_School_Management_Demo_Responsive.pptx)

Rebuilt 18-slide **`.pptx`** with layout fixes for different screens and projectors:

- **16:9 widescreen** with consistent safe margins
- **2×2 role cards** instead of four tight columns (scales better when PowerPoint shrinks the slide)
- **Wrapped text** in all boxes so content does not clip on smaller displays
- Same BigBridz colors, logo, and copy as your original deck

Regenerate after edits:

```bash
python3 build_pptx.py
```

Your original upload is kept as `BigBridz_School_Management_Demo_Presentation.pptx` for reference.

---

## Optional: web deck for phones

This folder also has a **responsive HTML version** for browser viewing on phones. PowerPoint uses fixed positions, so cards and columns often misalign on phones, tablets, and different laptop resolutions. The web deck uses CSS Grid and fluid typography so layout stays clear on:

- **Mobile** (under 640px) — single column, scrollable slide body
- **Laptop / tablet** (640px–1023px) — 2-column grids where appropriate
- **Desktop** (1024px+) — full multi-column layouts (up to 4 role cards per row)

## How to open

From this directory:

```bash
python3 -m http.server 8765
```

Then open `http://localhost:8765/` in your browser.

Or open `index.html` directly in a browser (some browsers restrict local assets; the server method is preferred).

## Controls

- **Prev / Next** buttons in the toolbar
- **Arrow keys**, **Space**, **Page Up/Down**
- **Swipe** left/right on touch screens
- **Dots** at the bottom jump to any slide

The toolbar shows the current viewport mode (Mobile / Laptop / Desktop) for quick checks while resizing the window.

## Files

| File | Purpose |
|------|---------|
| `index.html` | All 18 slides with semantic structure |
| `styles.css` | Responsive layout and BigBridz brand colors |
| `app.js` | Navigation, keyboard, swipe |
| `assets/logo.jpg` | Logo from the original presentation |

Original PowerPoint uploads can be kept alongside this deck; use this web version for phone sharing, browser-based demos, and mixed screen sizes in meetings.