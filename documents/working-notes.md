# MuseEnGen public working notes
Date: 2026-12-31
These are public-facing summaries of the listed working-document topics, not the original internal manuscripts or a scientific publication.

## HBM 2.0: Whole-Body Physiological Modeling

*Architecture and working specification*

MuseEnGen is developing interconnected biological models as the scientific foundation of the Human Body Simulator (HBS) and Personal Health Avatar (PHA).

### Model architecture

The Human Body Model (HBM) represents physiological mechanisms through components and explicit interfaces. Components and their couplings are evaluated individually. Biological quantities, units, timebases and allowable conditions must be defined so that composition does not conceal missing physiology or invalid assumptions.

### From HBM to HBS

HBS is the simulation system. A configured instance pins a specific model assembly and execution policy. A run is one attempt to execute the configuration; its result receipt records the outcome. Different assemblies can represent different scientific questions without claiming to be a complete whole-body model.

### Connection to PHA

PHA is intended to bring simulations together with personal observations and individual goals. The intended personal physiological representation belongs to PHA, while HBS provides simulation capability. Model estimates, actual measurements and outcomes must remain distinct.

### Research boundary

Existing recorded simulations are narrower research configurations. Numerical verification is not physiological qualification, and neither establishes clinical validity. Qualified personal HBS and integrated personal PHA remain development objectives.
- [Public HBM research and recorded simulations](https://museengen.com/explore.html)
- [Public architecture and development roadmap](https://museengen.com/development.html#roadmap)

## Exploratory Wearable Monitoring Studies

*Research in development*

Wearable observations offer a way to study physiological responses over time. The research objective is to compare experimental estimates and forecasts with observed outcomes and identify where biological models need improvement.

### Measurements and estimates

Heart rate, heart rate variability, activity, sleep and temperature estimates provide different views of physiological state. A recorded signal is not itself a measurement of allostatic load, homeostatic reserve or the full state of the body. The interpretation of every signal depends on measurement quality, coverage and context.

### Initial research focus

The PHA1 development roadmap focuses first on recovery following standardized cycling exercise, with longer prediction horizons identified as research targets. Experimental estimates need comparison with measured recovery and simpler predictors, with explicit uncertainty and data limitations.

### Evaluating evidence

Distinguish group separation, calibration and predictive performance. Numerical or retrospective analysis does not establish performance for a prospective wearable monitoring service. The reportable outcome must match the data actually used and the question being evaluated.

### Research boundary

These are exploratory studies, not validated personal health forecasts, disease predictions or clinical monitoring. An invitation-only participatory research program is planned; any research use of personal information requires informed consent and applicable study and ethics approvals.
- [Public wearable monitoring research](https://museengen.com/development.html#monitoring)
- [Participatory research program](https://museengen.com/explore.html#participatory-research)

## Spec-Driven Development with Heterogeneous AI Ensembles

*Engineering methodology*

MuseEnGen uses a structured, specification-driven engineering approach in which AI systems contribute complementary review and implementation capabilities under human direction.

### Complementary roles

Architecture synthesis maintains consistency across requirements and designs. Mathematical review checks equations, formal specifications and numerical conditioning. Biological review examines physiological plausibility and scientific evidence. Engineering review evaluates implementation feasibility and resource constraints.

### Specifications as the reference

Role-specific work is coordinated against a common specification hierarchy. Architectural decision records document consequential changes. Version currency matters: reviewers and implementers must refer to the applicable specification, not independently invented or superseded requirements.

### Independent review and evidence

A proposed design or AI-generated result is not evidence merely because it is plausible. The workflow distinguishes architectural requirements, software implementation, numerical verification and empirical validation. Independent review is intended to expose contradictions and unsupported assumptions.

### Human authority

The human decision-maker retains decision authority and responsibility for the interpretation of evidence. The workflow is intended for specification-intensive projects; it is a methodology, not a claim that AI-generated code or scientific results are automatically correct.
- [Public development methodology](https://museengen.com/development.html#methodology)
- [Public claims boundary](https://museengen.com/development.html#claims)

## Uncertainty Obligation Invariant Family and RSI Safety

*Safety research / draft concept*

A system that changes its own estimate or model should not become more confident merely because it has changed its assumptions. The uncertainty obligation is a proposed approach to preserving epistemic caution during governed adaptation.

### The design problem

An estimator may be internally consistent yet wrong when its model assumptions no longer describe the observed physiology. Modifying a model, changing parameters or selecting a new operating regime can introduce uncertainty that is not captured by the previous estimate.

### Proposed uncertainty principle

The design requires that applicable uncertainty obligations propagate through governed model-update pathways. A change should not silently erase uncertainty or increase authority. New evidence and appropriate verification, rather than the change itself, must justify greater confidence.

### Authority and independence

PHA is intended to inform, not make autonomous clinical decisions. The design requires authority to contract with increasing uncertainty; the slow MA layer cannot gate or override PA fast-loop safety decisions. The person retains authority over decisions.

### Research boundary

This is a draft safety research concept, not a proof that self-modifying systems are safe. Uncertainty inflation alone cannot establish accurate calibration, reliable state estimates, end-to-end safety or clinical validity.
- [Public architecture and design invariants](https://museengen.com/development.html#architecture)
- [Public claims boundary](https://museengen.com/development.html#claims)
