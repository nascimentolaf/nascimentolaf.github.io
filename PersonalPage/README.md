# Personal website (Vue 3 + Quasar)

Source of [nascimentolaf.github.io](https://nascimentolaf.github.io/).

## Editing content

All text shown on the site (profile, experience, education, publications,
awards, languages, CV files, social links) lives in
[`src/data/profile.js`](src/data/profile.js). The pages only handle layout.
The "About" paragraphs are in [`src/pages/IndexPage.vue`](src/pages/IndexPage.vue)
because they contain links.

- CV/resume PDFs: `public/CVs/` (listed in `documents` in `profile.js`)
- Profile photo: `public/img/profile.jpg`
- Opening line of the home page: `profile.statement`
- Wave at the top of the home page: `spectrum`
- Artist's Life links: `artLinks`
- Default (fallback) colours and theme tokens (light/dark): `src/css/app.scss`
- Random palette generation and theme initialization: `src/boot/theme.js`

## Random colour palette

Each page load picks a random harmonic palette: a base hue, plus an accent
that is analogous or complementary to it. A light and a dark version are both
built from those hues, so the theme toggle keeps the same colour for the whole
visit; a reload, or the wavelength button in the header, picks a new one. Text and accent colours are adjusted until
they reach WCAG AA contrast (4.5:1) on every background, whatever the hue. The
palette overrides the defaults in `src/css/app.scss`, which only apply if the
script does not run.

## Deploying to GitHub Pages

GitHub Pages serves the built files from the repository root. To rebuild and
copy them there:

```bash
npm run deploy
```

Then commit and push the changes (including the root `index.html` and `assets/`).

## Install the dependencies
```bash
yarn
# or
npm install
```

### Start the app in development mode (hot-code reloading, error reporting, etc.)
```bash
quasar dev
```


### Lint the files
```bash
yarn lint
# or
npm run lint
```


### Format the files
```bash
yarn format
# or
npm run format
```



### Build the app for production
```bash
quasar build
```

### Customize the configuration
See [Configuring quasar.config.js](https://v2.quasar.dev/quasar-cli-vite/quasar-config-js).
