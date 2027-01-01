# museengen.github.io

Public website for [MuseEnGen](https://museengen.com) — Personal Health Avatar (PHA) and first-principles physiological modeling.

## What this site contains

A PHA-first public site with five destinations. Shared navigation, light/dark theme, and responsive styles are in `site.css` and `site.js`. 

- `index.html`: Jeff Hall's PHA messaging v0.9, forecast/outcome loop and Health Triad.
- `explore.html`: Human Body Model: research results, evidence, recorded organ and whole-body research replays, and a planned invitation-only Participatory Research section.
- `cycling-pilot.html`: proposed cycling research procedure, separate participant data choices and withdrawal limits; information only, with no enrollment or data collection.
- `research.html`: Science & Education: the Human Body Model Lab and cellular mechanism explorer.
- `development.html`: HBM → HBS → PHA architecture, PHA1–PHA3 development roadmap, Health Triad, methodology, claims and privacy, wearable research, and working documents.
- `about.html`: founder, mission, news and contact.

Existing homepage hash links, including `/#models`, are routed to their new pages by `site.js`. The homepage also contains a visible model-gallery link. Previously published research and teaching pages remain intact.

Research content includes:

- HBM 2.0: mechanistic whole-body physiological modeling, archived organ-model evidence and limitations
- HBS: simulation system built on HBM, with distinct configured instances, runs and result receipts; existing HBM source identifiers and recorded-run names remain unchanged
- Participatory Research Program: planned, invitation-only model evaluation with the Quantified Self community; the site has no enrollment or data collection path
- Exploratory wearable monitoring research
- The Health Triad abstraction (Stability, Resilience, Wear)
- System architecture (PA fast loop, MA slow loop, three-layer control hierarchy)
- AI ensemble development methodology
- Claims boundary and privacy architecture
- News and working document index with public working-note PDFs in `documents/` (not full internal manuscripts)
- Interactive Physiological Models (`models/`): self-contained browser pages for the CV-3D heart, RESP lung–circulation, RENAL kidney and CEREB brain-perfusion research simulations. Each page is built from one recorded run by `tools/organ_view/*/build.py` in the model repository. The heart page (`--public-display-geometry`) draws the ventricles on the Schuler & Loewe (2021) mean biventricular shape (Zenodo doi:10.5281/zenodo.4419784, CC BY 4.0, adapted from Bai et al. 2015), not on the model's own mesh; attribution is on the page.

- Human Body Model Lab (`labs/human-body-model/index.html`): standalone educational simulator with guided experiments and model behavior checks. It is separate from HBM 2.0 research and does not confer clinical validation. The reviewed source package and checks are retained separately; the deployed HTML is the tested build.

- Interactive Sarcomere Explorer (`models/sarcomere-explorer.html`): a self-contained teaching page covering filament overlap, calcium regulation, the cross-bridge cycle, force–velocity and a reduced CircAdapt wall-law example. It is an illustrative educational model, not a recorded model run or a claim of CV-3D validation. The gallery thumbnail is `models/thumbs/sarcomere-explorer.svg`.

## Deployment

When refreshing the generated model HTML, retain the website-only `.model-header-nav` / `.model-back` link and styles so visitors can return directly to `/#models` (redirected to `/explore.html#models`). The navigation does not change the embedded model data or scripts.

Static site hosted via GitHub Pages. Domain: `museengen.com` (configured via CNAME).

## Claims boundary

The site follows the MuseEnGen Outreach Interface Contract as a design and communications requirement. The intended public boundary is:

- The system is **designed to monitor, estimate, suggest, and support**
- It does **not** diagnose, treat, cure, or provide medical advice
- Distinguish design requirements, software implementation, numerical verification, physiological qualification, and intended-use validation.

## Public-claims review — December 30, 2026

The public organ results are historical, pinned research replays, not a rolling statement of the latest model performance. The review used model-repository main at `a0e8fa8cea1d9a0bbbadcfe3ffc1a5d6a5447c77` and the individual replay provenance. Newer research branches exist; this audit does not certify all unpublished or unmerged work.

| Recorded evidence | Public scope |
| --- | --- |
| CV3D-039, arm E, beat 5 | Recorded cardiac traces with reconstructed circuit/display quantities; synthetic literature comparison, not measured human waveforms or clinical validation. |
| RESP cardiopulmonary qualification 001; external benchmark 009 | Lumped-heart resting replay: numerical Q1 pass, independent physiological Q2 and native 3D-heart Q3 fail. Benchmark comparison applies only to the tested baseline and protocols. |
| RENAL water reabsorption 081 | Archived experimental accepted high-AVP root, 363 mOsm/kg; low-AVP root not accepted, 3/12 gates within targets. |
| CEREB cardiopulmonary coupling 056 and investigation 057 | Baseline plus four perturbations, fixed respiratory drive, not physiologically qualified; nearly flat CBF response under elevated CO₂. |
| WBI-058 A3/A3b | Two native material-accounting steps over 4 ms; no claim of integrated physiological validation. |
| PA Zero implementation and internal PA1/PA2 drafts; Model Spec v0.3.8 | Stability unavailable in PA Zero, unvalidated reserve, legacy session load not chronic Wear; forecasts and later PHA stages are research plans. |

**When posting new results or regenerating a viewer:** retain the exact experiment ID and provenance; distinguish recorded from reconstructed or illustrative quantities; retain failed gates and comparison baselines; do not relabel ranking statistics as accuracy, numerical checks as physiological qualification, or historical runs as current model status. Do not promote a roadmap objective to an implemented or validated capability. Check the claim against source and retained evidence before publication. Keep the qualification notices and direct navigation links in generated viewer headers.

## Contact

Jeff Hall · [jeff@museengen.com](mailto:jeff@museengen.com)

