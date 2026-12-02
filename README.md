# VOOKA

VOOKA is a South Africa-focused massage-provider discovery website. It aims to
help people find provider profiles near a chosen location. This repository
contains the Angular web app, the product and technical specifications, and a
standalone node-grid test harness with a verifier.

## Demo

Open the [VOOKA GitHub Pages demo](https://dthompsonza.github.io/vooka/).
GitHub Actions builds and publishes the demo when changes are pushed to
`main`. To check whether the latest changes are live, see the
[Pages deployment workflow](.github/workflows/deploy-pages.yml) in the
repository's Actions tab.

## Repository layout

- `source/vooka-ui/` — Angular web application.
- `VOOKA-*.md` — product, UX, technical, privacy, and node-generation
  specifications.
- `rad/test-nodes/` — node-generation test harness and console verifier.

## Run the web app locally

Use Node.js 22 and npm. From the repository root:

```bash
cd source/vooka-ui
npm ci
npm start
```

Then open <http://localhost:4200/>.

Run the app tests with `npm test -- --watch=false`, or build it with
`npm run build`.
