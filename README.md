# museengen.github.io

Public website for [MuseEnGen](https://museengen.com) — Personal Health Avatar (PHA) and first-principles physiological modeling.

## What this site contains

A PHA-first public site with five destinations. Shared navigation, light/dark theme, and responsive styles are in `site.css` and `site.js`. 

- `index.html`: Jeff Hall's PHA messaging v0.9, forecast/outcome loop and Health Triad.
- `explore.html`: Human Body Model: research results, evidence and recorded organ and whole-body research replays.
- `research.html`: Science & Education: the Human Body Model Lab and cellular mechanism explorer.
- `development.html`: PA1–PA3 development roadmap, Health Triad, architecture, methodology, claims and privacy, wearable research, and working documents.
- `about.html`: founder, mission, news and contact.

Existing homepage hash links, including `/#models`, are routed to their new pages by `site.js`. The homepage also contains a visible model-gallery link. Previously published research and teaching pages remain intact.

Research content includes:

- HBM 2.0: mechanistic whole-body physiological modeling, current organ-model evidence and limitations
- Exploratory wearable monitoring research
- The Health Triad abstraction (Stability, Resilience, Wear)
- System architecture (PA fast loop, MA slow loop, three-layer control hierarchy)
- AI ensemble development methodology
- Claims boundary and privacy architecture
- News and working document index
- Interactive Physiological Models (`models/`): self-contained browser pages for the CV-3D heart, RESP lung–circulation, RENAL kidney and CEREB brain-perfusion research simulations. Each page is built from one recorded run by `tools/organ_view/*/build.py` in the model repository. The heart page (`--public-display-geometry`) draws the ventricles on the Schuler & Loewe (2021) mean biventricular shape (Zenodo doi:10.5281/zenodo.4419784, CC BY 4.0, adapted from Bai et al. 2015), not on the model's own mesh; attribution is on the page.

- Human Body Model Lab (`labs/human-body-model/index.html`): standalone educational simulator with guided experiments and model behavior checks. It is separate from HBM 2.0 research and does not confer clinical validation. The reviewed source package and checks are retained separately; the deployed HTML is the tested build.

- Interactive Sarcomere Explorer (`models/sarcomere-explorer.html`): a self-contained teaching page covering filament overlap, calcium regulation, the cross-bridge cycle, force–velocity and a reduced CircAdapt wall-law example. It is an illustrative educational model, not a recorded model run or a claim of CV-3D validation. The gallery thumbnail is `models/thumbs/sarcomere-explorer.svg`.

## Deployment

When refreshing the generated model HTML, retain the website-only `.model-header-nav` / `.model-back` link and styles so visitors can return directly to `/#models` (redirected to `/explore.html#models`). The navigation does not change the embedded model data or scripts.

Static site hosted via GitHub Pages. Domain: `museengen.com` (configured via CNAME).

## Claims boundary

The site follows the MuseEnGen Outreach Interface Contract as a design and communications requirement. Previously published wearable performance claims have been withdrawn; see the dated News correction. The intended public boundary is:

- The system **monitors, estimates, suggests, and supports**
- It does **not** diagnose, treat, cure, or provide medical advice
- Validation status is disclosed honestly — what has been validated is stated; what has not is not hidden

## Contact

Jeff Hall · [jeff@museengen.com](mailto:jeff@museengen.com)

