# Naveen S, portfolio

A one-page static site with no dependencies. Needs Node 18 or newer.

    node serve.mjs    # build and preview at http://localhost:4321
    node build.mjs    # build only, into docs/

- `src/content.mjs`: all the text
- `src/style.css`, `src/script.js`: the design and the animations
- `src/shapes.mjs`: icon and hexagon outlines
- `src/assets/`: photo, resume PDF and icon
- `docs/`: the built site (generated, don't edit by hand)

To update the resume, replace `src/assets/Naveen-S-Resume.pdf` and build again.

To publish on GitHub Pages: Settings, Pages, Deploy from a branch, `main`, `/docs`.
