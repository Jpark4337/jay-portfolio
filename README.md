# Jay Park — portfolio

A small, dependency-free static site. No build step: open `index.html` or deploy the folder as is.

## Edit the content

Everything on the page lives in **`content.js`**. Change a sentence, add a job, reorder projects, then save and refresh.

| I want to…                 | Do this in `content.js`                                                   |
| -------------------------- | ------------------------------------------------------------------------- |
| Change the big headline    | Edit `headline`. Wrap the green part in `<em>…</em>`.                     |
| Add a job                  | Copy one block in `experience`, set `field` to `science`, `marketing` or `community`. |
| Rename the three switches  | Edit `experienceFields` (label, note, which one is `default`).            |
| Green italic line on a job | Add `question: "…"` to that job.                                          |
| Add a project              | Same, in `projects`. `featured: true` makes it the big full-width card.   |
| Add photos                 | Put files in `images/gallery/`, then set `src: "my-photo.jpg"`.           |
| Make a photo bigger        | Set `size: "tall"` or `size: "wide"`.                                     |
| Add a resume button        | Put `resume.pdf` in this folder and set the Resume button `href: "/resume.pdf"`. |
| Link to one view           | Add `#science`, `#marketing` or `#community` to the site URL.          |
| Hide a section             | Empty its list (`experience: []`).                                        |

## Change the look

Colors and fonts are tokens at the top of **`styles.css`** (`:root` for light, `[data-theme="dark"]` for dark).
The site opens in light mode; the moon button switches to dark and remembers the choice.

## Run locally

```bash
python3 -m http.server 4173
# open http://localhost:4173
```

(Or in VS Code, the "Live Server" extension works too.)

## Deploy (free, on Vercel)

1. Push this folder to a GitHub repo.
2. Go to https://vercel.com/new and sign in with GitHub.
3. Import the repo. Framework preset: **Other**. Leave build command and output directory empty.
4. Click **Deploy**. You get a `*.vercel.app` link in about 30 seconds.

After that, every push to `main` redeploys automatically.

## Files

- `content.js` — all text, links and photos
- `styles.css` — theme tokens, layout, typography
- `app.js` — renders the page from `content.js` (rarely needs edits)
- `index.html` — page shell and font loading
