# Building index.html from source

The tool is one React component in `satellite-playbook-v4.jsx`, compiled and
inlined into a self-contained `index.html`. No bundler; three steps:

1. `npm install @babel/core @babel/preset-react`
2. Compile with Babel, preset `@babel/preset-react`, **classic** JSX runtime
   (`{ runtime: 'classic', development: false }`), after replacing the
   `import React...` line with `const { useState, useMemo } = React;` and
   dropping `export default`.
3. Splice the compiled code into the existing `index.html` in place of the
   previous app payload — everything between `<script>\ntry {` and the
   `ReactDOM.createRoot` line. Keep the rest of the file byte-identical:
   the `<head>` carries the title/meta, the iframe-resizer child script and
   the two analytics lines (Umami + analytics.js), and the two React 18.3.1
   UMD bundles precede the app.

Config that lives in the source:
- `TILE_KEY` — optional ArcGIS API key for Esri World Imagery (see README).
- `BUILD` — bump the stamp on every release; it prints to the console and
  sits on the root element as `data-build`, which is how deploys are verified.

The class names listed at the top of `analytics.js` are a contract with the
event tracking — if any are renamed, update `analytics.js` too.
