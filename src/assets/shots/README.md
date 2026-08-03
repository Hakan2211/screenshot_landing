# Screenshot folder

**These PNGs are generated — don't hand-edit them.**

They're rendered from real HTML mockups in `mockups/screens/` by:

```bash
npm run mockups              # re-render all 13
npm run mockups -- inbox     # re-render only matching ids
```

Each is exactly **1600 × 1000 (16:10)**. Editing a screen's `.mjs` file and
re-running is the way to change one.

To swap in a different image instead (a real app capture, or an AI-generated
one), just drop a file named `<id>.png` here — `src/data/shotFiles.ts` picks up
whatever is present, and `npm run mockups` only overwrites ids it renders.
`.png`, `.jpg`, `.jpeg` and `.webp` all work.

Run `npm run shots` to see which slots are filled.
