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
- Colours and theme tokens (light/dark): `src/css/app.scss`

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
