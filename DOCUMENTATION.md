# Repository Documentation

## Overview

This repository hosts Alaf Nascimento's personal portfolio at `nascimentolaf.github.io`. GitHub Pages serves the repository root, while the editable Vue application lives in `PersonalPage/`.

## Architecture

- `PersonalPage/src/data/profile.js` is the content source for profile details, experience, education, publications, awards, languages, volunteering, documents, and social links.
- `PersonalPage/src/pages/` contains the Home, CV/Resume, Artist's Life, and 404 views.
- `PersonalPage/src/layouts/MainLayout.vue` provides the shared header, navigation, drawer, and footer.
- `PersonalPage/src/components/` contains the hero name and wave, section headings, the Flash info board, the light transmitter, social links, and the theme and colour buttons.
- `PersonalPage/src/boot/theme.js` initializes and manages the light/dark theme and generated accent palette.
- `PersonalPage/src/css/app.scss` defines global layout and the default (fallback) theme-aware CSS custom properties.
- `PersonalPage/src/router/routes.js` defines application routes.
- `PersonalPage/src/utils/scroll.js` implements smooth in-page navigation.
- `PersonalPage/public/` contains the profile image and downloadable PDFs. Quasar copies this directory into the build output.
- `assets/` and the root `index.html` are generated GitHub Pages deployment files.

## Design concept

The site is built around light at different wavelengths, which links the Tesla coil, 5G, visible light communication, photography, the SOLEIL synchrotron and the Moon rover.

- `ChirpName.vue` sets the name from stretched to condensed letters, using the width axis of the Anybody typeface. `SectionHeading.vue` does the same down the page, based on the order of `sections`.
- `SpectrumBand.vue` draws the wave on a canvas from `spectrum` in `profile.js`. It moves when a stop is selected, then settles. The layout expects six stops, and the wave is illustrative, not to scale. The flat end stands for the permanently shadowed floor of Shackleton Crater, which gets no direct sunlight (the Moon itself is sunlit).
- `LightMessage.vue` blinks a short message as on-off keyed bits. Nothing is sent. Keep `BIT_MS` at 180 or more: faster would exceed the WCAG limit of three flashes per second.
- `TuneButton.vue` shows the approximate wavelength of the accent colour and picks a new palette on click. Purples and magentas have no single wavelength, so it shows "purple".

Visitors who prefer reduced motion get a still wave and an instant, non-blinking message.

## Random colour palettes

Every page load gets a new harmonic palette, generated once in `PersonalPage/src/boot/theme.js`:

1. A random base hue is selected.
2. The accent hue is analogous (±18° or ±32°) or complementary/split-complementary (150°, 180° or 210°) to it.
3. Backgrounds and text are faintly tinted with a hue within ±8° of the base.
4. From these hues, both a light and a dark set of CSS custom properties is built.
5. Each text colour, the accent included, is darkened (light theme) or lightened (dark theme) until it reaches a WCAG AA contrast of 4.5:1 on every background it appears on, so any random hue stays readable.
6. Both sets are injected as one `<style id="random-palette">` with `body.body--light` and `body.body--dark` rules. These are more specific than the defaults in `app.scss`, so they take precedence.

The light/dark toggle only switches between the two sets, so the colour stays the same for the whole visit; a reload or a click on the wavelength button in the header picks a new one. The visitor's light/dark choice is still remembered in local storage, and until they make one the site follows the operating system setting. The `theme-color` meta tags (mobile browser bar colour) follow the active theme.

The values in `app.scss` are fallbacks that apply only if the palette script does not run.

## Content editing

Edit `PersonalPage/src/data/profile.js` for structured profile content. The "Flash info" board above the About section (`PersonalPage/src/components/FlashBoard.vue`) reads its facts from `flashFacts` in the same file: each has a category, a Material icon, a short headline `value` shown on split-flap tiles, a sentence, and a link to a home-page `section` or a route (`to`). The board starts on a random fact, advances every 7 seconds, and pauses on hover, keyboard focus, when off-screen, or for visitors who prefer reduced motion. Edit the Home page prose directly in `PersonalPage/src/pages/IndexPage.vue`. Replace files in `PersonalPage/public/CVs/` and `PersonalPage/public/img/` for CV documents and the profile photo.

## Local development

```bash
cd PersonalPage
npm install
npm run dev
```

Run lint and production build checks with:

```bash
npm run lint
npm run build
```

## Deployment

GitHub Pages serves files from the repository root:

```bash
cd PersonalPage
npm run deploy
```

Review and commit the generated root `index.html`, `assets/`, images, and CV files after deployment.

## Conventions

- Use CSS custom properties for colours instead of hard-coded page colours.
- Keep shared components under `src/components/`.
- Keep profile content centralized in `src/data/profile.js`.
- Preserve the existing hash router to avoid GitHub Pages 404 issues for direct routes.
- Test both light and dark themes after visual or palette changes.
