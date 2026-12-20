# Zara — Chief of Staff (local website)

A small, dependency-free website that runs entirely from a local file — no server,
no internet needed once it's on your machine. Built as a personal "chief of staff"
dashboard. **v1 covers Meals**; Daily Brief, Accountability and Finance are stubbed
in the sidebar for later.

## Run it

Clone or download, then open **`index.html`** in any browser (double-click works).

## Meals section

- **This Week** — the week's plan, Jain days flagged, today highlighted, pre-prep reminders.
- **Plan a Week** — one-tap draft for any week from the menu. Jain days are honoured
  automatically (only Jain-safe dishes on those days). Swap a single day, copy as text,
  or build a grocery list from it.
- **Grocery** — an editable, categorised draft (veg · dairy · dry · misc) built from the
  week's dishes. Tick, add, remove, copy. It's a **draft** — review before ordering.
- **Menu** — the full rotating menu with Jain markers (Y / P / N).

## Data

All content lives in **`assets/data.js`** — the weekly plan, the menu, the Jain tithi
dates, and a seed ingredient map for the grocery draft.

> ⚠️ The `data.js` in this repo is **sample/template data only**. Replace it with your
> own weekly plan, menu and dates. Keep any personal data out of a public repo.

## Files

```
index.html          the page
assets/data.js      the data (sample here; swap in your own)
assets/styles.css   styling
assets/app.js        logic
```

## License

Personal project — use and adapt freely.
