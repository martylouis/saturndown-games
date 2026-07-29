# Saturn Down Games

A directory site for Saturn Down games. Each game is a self-contained static
HTML/canvas page under `public/games/<slug>/`, hosted on Cloudflare Pages.

First game: **Saturn Down: Jmack's Journey** — `public/games/jmacks-journey/`.

## Adding a new game

1. Drop the game's static files under `public/games/<slug>/` (an `index.html`
   entry point, plus any assets it needs).
2. Add an entry to `games.json`:
   ```json
   {
     "slug": "<slug>",
     "title": "Game Title",
     "subtitle": "One-line hook",
     "blurb": "A sentence or two of flavor text.",
     "path": "/games/<slug>/"
   }
   ```
3. Rebuild the landing page: `bun run build`.

See `DESIGN.md` for the visual/voice style all pages should follow.

## Local development

```bash
bun install
bun run dev
```

`bun run dev` builds the landing page from `games.json` and serves the whole
`public/` directory locally via `wrangler pages dev`.

## Deploying

```bash
bun run deploy
```

Builds the landing page and publishes `public/` to Cloudflare Pages. The
first time, you'll need to authenticate wrangler:

```bash
bunx wrangler login
```

For automatic deploys on every push to `main`, connect this GitHub repo to a
Cloudflare Pages project in the Cloudflare dashboard, with build command
`bun run build` and output directory `public`.
