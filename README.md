# Satellite data for coal mine methane — interactive playbook

A self-contained interactive guide to choosing and interpreting satellite methane
data for coal mines. Built for Ember's coal mine methane programme.

## Owner

| Role | Person |
| :-- | :-- |
| Owner | Adomas |
| Backup | Carla Brown |
| Team | Coal Mine Methane (CMM) |

## Methodology, sources and licences

[methodology.html](methodology.html) explains how the cases, asset extracts and country
chart were prepared, and lists all credits and licences and the AI disclosure.
It is linked from inside the tool (the filter rail and every case briefing).

## How it's published

The tool is served by GitHub Pages from the `main` branch of this repository
(root folder), and embedded on the Ember Labs website.

To update it: rebuild `index.html` from `src/` (see `src/BUILDING.md`) and commit
it to `main`. The live tool updates a minute or two later, and the deployment is
logged by `.github/workflows/deploy-alert.yml`.

## Notes
- Everything is client-side; there is no backend. Map tiles load directly
  from Esri's tile services in the visitor's browser.
- Satellite imagery is **Esri World Imagery** (attribution shown on every
  map). The earlier unofficial Google endpoint has been removed. API key
  for the imagery expires **~December 2027** (ArcGIS keys last at most one year).
  Also the free allowance is limited to 2million tiles a month. Though, I don't think
  the tool will burn through that.
- `.nojekyll` disables GitHub's Jekyll processing — keep it.
- The Try-Me exercises replay published detections for training. Site and
  operator identifications inside an exercise are practice material, **not
  Ember attributions or findings** — a note saying so appears in every case
  briefing; methodology.html carries the full statement.

## Data & credits (full list and licences in methodology.html)
Plume detections and rasters: © Carbon Mapper / Planet Labs PBC (Tanager-1) and NASA-JPL EMIT via
the Carbon Mapper data portal. Mine asset data: Global Energy Monitor, Global
Coal Mine Tracker (v1.0.2, May 2026). Basemap imagery © Esri — Maxar, Earthstar Geographics;
streets & labels © Esri. Country comparison data: East et al. (2025),
Shen et al. (2023), Worden et al. (2022); reported figures are
UNFCCC-based inventories as compiled by those studies.

## Disclosure of AI use
Front-end designed with AI. Data and methodology curated and verified by humans.  
As per Ember's AI use policy, responsibility for the quality and accuracy of the output lies with the author.

## Source code
The application source is `src/satellite-playbook-v4.jsx` (React, single
file), built into `index.html` as described in `src/BUILDING.md`. The
source of record is maintained by the owner (see table above) and developed
in an AI-assisted workflow; the copy in `src/` is updated with each release.
