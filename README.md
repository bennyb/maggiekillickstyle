# Maggie Killick Style

Vite builds the site's existing CSS and JavaScript paths from the recovered files. The local preview uses sample markup because the original page templates were missing.

## Development

Use npm with Node.js 20.19 or later in the 20.x series, or Node.js 22.12 or newer. For a fresh checkout, run

```sh
npm ci
npm run dev
```

Open the local URL Vite prints. Edit the Sass partials in `src/scss/` or the site code in `src/js/main.js`. In development, source maps point back to the Sass files in browser developer tools.

The preview uses the original images and IcoMoon font. The recovered files did not include Freight Sans Pro or Freight Big Pro, so the preview may show fallback fonts.

| Command | Result |
| --- | --- |
| `npm run dev` | Serve `index.html` locally and refresh styles as you edit. |
| `npm run watch` | Rebuild readable and minified files when imported Sass or JavaScript changes. |
| `npm run build` | Generate both versions in `dist/` and copy static files from `public/`. |
| `npm run check:css` | Compare both CSS builds with Normalize, the site stylesheet and the recovered template styles. |

## Editing and deployment

- `src/main.js` is the Vite entry. It imports both `src/scss/main.scss` and `src/js/main.js`.
- `src/scss/main.scss` loads the recovered Normalize 1.1.3 from `_normalize.scss` first, then the existing reset and site styles. Shared colours, type sizes and breakpoints live in `_variables.scss`.
- Edit galleries in `_gallery.scss`, testimonial cards and buttons in `_testimonials.scss`, product options in `_purchase-box.scss` and the `.u-` classes in `_utilities.scss`.
- `public/css/` contains images and fonts. For example, reference `public/css/img/logo.svg` as `url("/css/img/logo.svg")` in Sass. Vite makes the URL relative to the built stylesheet.
- `public/js/` contains the recovered classic scripts and plugins. Vite copies them unchanged to preserve their global variables and filenames.

Watch mode tracks imported source files. Run `npm run build` after changing files in `public/` and before deployment. Copy the contents of `dist/css/` and `dist/js/` into the corresponding asset directories on the site. Keep unrelated files on the server. The build excludes the preview and archive.

Use `css/main.min.css` and `js/main.min.js` in production, or `css/main.css` and `js/main.js` for readable files. Keep any existing path prefix and load only one version of each file.

On first deployment, remove the separate `css/normalize.css` link from the site templates. Both CSS builds include it. The recovered code has no Modernizr dependencies. Check for any inline uses in the original templates before removing the `js/vendor/modernizr-2.6.2.min.js` script tag. Neither standalone file ships in `dist/`.

After publishing the new stylesheet, update any cache version in its URL and remove the corresponding hard-coded styles from the production templates. Use `archive/css/inline.css` to identify the rules, leaving unrelated template CSS in place.

The script runs immediately, so load it after the page markup, jQuery, Cycle2 and one copy of fancyBox. Both builds use regular script tags. The minified JavaScript requires ES2015 template string support.

## Recovery notes

The server SCSS was incomplete and predates several layout changes. The reference files in `archive/css/` are `normalize.css`, `main.css` and `inline.css` in their original loading order. The template styles in `inline.css` are a reference for testing and deployment. Vite only builds the Sass sources.

`npm run check:css` compares the migrated declarations by selector, checks the order of the remaining rules, and verifies the referenced files in `dist/`. It also compares the readable and minified stylesheets in order. Intentional style changes can cause this comparison to fail. It runs separately from the normal build.
