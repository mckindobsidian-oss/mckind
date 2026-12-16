# Lakshya Gupta

A small Node.js portfolio. Express serves the same six pages you can export to a static host.

## Run locally

Use Node.js 20 or newer. From this folder, run `npm ci` once and `npm run dev` to start [the preview](http://localhost:3000). For a production Node.js server, use `npm start`. Set the PORT environment variable to change the port.

## Edit

- [content.js](content.js) holds profile links, projects, videos, gallery entries, achievements, and the Web3Forms public access key.
- [pages.js](pages.js) holds the page layouts, biography, and manually entered chess ratings.
- [public/style.css](public/style.css) holds the light and dark themes and responsive layouts.
- [public/main.js](public/main.js) handles the menu, theme preference, photo viewer, and contact form. Web3Forms receives submissions directly from the browser.
- [public/images](public/images) contains the optimized images. Use the filename without the WebP extension in the content file.

## Static hosting

Run `npm run build` to generate `dist/`. Serve its contents at the root of a domain. The site expects `lakshyagupta.qzz.io` from the old portfolio’s GitHub Pages configuration. For a different domain, update `public/CNAME` and `public/robots.txt` before rebuilding. The old hash links redirect to the corresponding pages.

## Assets

DM Sans and the selected Tabler icons are bundled locally under their original licenses in `public/`. The original logo, personal photos, project images, and certificates come from the previous portfolio.

The [knight illustration](public/images/knight.webp) was made with the built-in image generator, then encoded as WebP with transparency. The generation prompt follows.

> Use case: illustration-story. Asset type: transparent hero illustration for a minimal personal chess portfolio. A sophisticated graphic designer's Swiss print collage, strong stylish silhouette, centered isolated square composition, no type. One monumental, incredibly beautiful solid black carved Staunton KNIGHT chess piece in profile facing LEFT, its sculptural horse head lowered slightly, elegant flowing carved mane, dramatically arched neck and traditional round turned pedestal base. The black knight has striking, realistic three-dimensional glossy white highlights with subtle grain, fine vintage engraved stipple and photocopied halftone print texture, dense ink blacks, exquisite detail like a high contrast black-and-white cutout photograph in a 1960s magazine. Behind the knight a single large flat vivid vermilion orange (#ff572b) sun disc with very fine subtle printed grain, slightly offset to the right, mostly behind the head and neck, top of ears protruding above the circle. The knight stands on a small patch of black and ivory checkerboard in perspective, just a few oversize squares tapering off on both sides in irregular dramatically fading gritty ink halftone dissolving to transparency, like a printed vignette, no hard crop. Strong contact shadow to the right. Keep this board low, bottom 20 percent of composition only. The knight is dominant, fills 82% of image height, sun disc diameter 62% of image width. All artwork fully contained within frame, clear small margins. Only the horse chess piece, circle, and checkerboard. NO letters, NO writing, NO borders, NO additional pieces or elements. Genuinely transparent empty background around the illustration so it blends seamlessly onto the website.
