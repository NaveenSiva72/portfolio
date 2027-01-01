# Naveen S, portfolio

A static site with no dependencies. Needs Node 18 or newer.

    node serve.mjs    # build and preview at http://localhost:4321
    node build.mjs    # build only, into docs/

- `src/content.mjs`: all the text, projects and diagrams
- `src/style.css`: the design
- `src/assets/`: photos and icon
- `docs/`: the built site (generated, don't edit by hand)

To publish on GitHub Pages: Settings, Pages, Deploy from a branch, `main`, `/docs`.
