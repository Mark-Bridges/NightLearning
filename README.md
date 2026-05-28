# NightLearning

Static learning library for companion review pages linked from the @NightLearning YouTube channel.

## Structure

- `/index.html` — homepage with language/level groups and recent lessons
- `/lesson.html` — reusable lesson detail page rendered by lesson ID query parameter
- `/data/lessons.json` — sample lesson data source
- `/assets/styles.css` — calm, mobile-friendly styling
- `/assets/app.js` — client-side rendering logic
- `/samples/` — sample transcript and caption download files

## Local preview

Because lesson data is loaded from JSON with `fetch`, run a local static server (instead of opening files directly):

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## GitHub Pages deployment

1. Push this repository to GitHub.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose:
   - **Source**: Deploy from a branch
   - **Branch**: `main` (or your default branch)
   - **Folder**: `/ (root)`
4. Save settings and wait for Pages to publish.
5. Your site will be available at:
   - `https://<username>.github.io/NightLearning/`

## Content workflow

- Add new lesson metadata to `/data/lessons.json`.
- Keep `cleanTranscript` focused on review content (no repeated sleep-learning filler lines).
- Optionally add downloadable `.txt` or caption files under `/samples/` and link them in `downloads`.
