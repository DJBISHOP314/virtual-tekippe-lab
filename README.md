# Virtual Tekippe Laboratory

**Dave Bishop, Boston University** — Public beta v1.6.3

[Launch the Virtual Tekippe Laboratory](https://djbishop314.github.io/virtual-tekippe-lab/?release=1.6.3)

An independent continuously running mechanical regulator digital twin. The nominal configuration retains Tekippe's pendant-mounted pallets, loaded strip suspension, 30-tooth wheel, 240/10 and 240/8 train, 720:1 overall reduction, 0.250-inch winding arbor, working 1.179-inch wheel diameter, entrance slide 0.00372 in down and 0.012° CW rotation, exit slide 0.0024449 in up and 0.008° CW rotation. Optional experimental changes do not alter the reference on reset. Historical documents do not establish that Tekippe rotated his pallets; alternative adjustments are research hypotheses.

## Release 1.6.3 — geometry-based pendulum damping

- Default geometry-based aerodynamic losses for the estimated tapered horizontal bob and exposed rods, using a harmonic viscous/finite-Re drag law with low-pressure crossover. The reference total Q of 7,740 calibrates the pressure-independent residual; the residual stays fixed during pressure changes.
- The unscaled geometry predicts vertical-bob Q ≈ 4,950 versus the reported 3,800. A common drag scale of 1.83955 fits the orientation difference; reference gas-only Q ≈ 10,996, residual Q ≈ 26,334, total vacuum Q ≈ 26,139 including the separately modeled strip mode. The vertical observation is a calibration constraint, not an independent validation. Bob length, reference semi-arc and scale are adjustable; the exact bob shape/dimensions and ringdown reference conditions remain uncertain. A legacy density fraction option retains previous behavior.
- Gas and residual Q estimates appear in Laboratory and Clock setup. Reference amplitude is a narrowband engineering approximation, not instantaneous nonlinear drag.

## Stability and metrology (1.6.2, retained)

- Explicit guards for invalid or non-finite numerical inputs, missing locks, pathological repeated contact and integration-work limits.
- Exact measured versus true timing, gap-safe timing groups, preserved weight-step baseline through rolling retention, lazy spectra, and free-ringdown-only Q.
- QA: 209 parameter/invalid-input cases (152 complete, 36 safe stops, 21 rejected), no timeouts or non-finite results; analytical FFT, Allan, MicroSet and Q checks; 30-minute detailed perturbation run with six live changes; 20-minute ringdown; 10-minute noisy run; 100,000-beat scripted retention and analysis test. Physical-clock and cross-browser/real microphone validation remain outstanding.

## Features retained from version 1.6.1

- **Clock setup → Recoil engineering**: Four independent adjustments: entrance down and exit up rigid slides, plus independent CW rotations around each landing/impulse corner. Public nominal: entrance 0.00372 in down, 0.012° CW; exit 0.0024449 in up, 0.008° CW. The fitted weight-step response is +0.610 s/day initially and approximately +0.101 s/day at equilibrium. The rotations are a modeling hypothesis, not Tekippe measurements.
- **Clock setup → Advanced escapement contact and suspension**: Optional elastic normal contact, velocity-dependent friction with near-static holding-force limit, rigid-impact restitution, repeated individual tooth pitch/radius/friction errors, eccentricity, cubic/quintic restoring torque, additional suspension Q, modulus temperature coefficient, Maxwell relaxation, regulating trim and lateral support alignment. Experimental defaults are off.
- **Power train → Dynamic gear train**: Optional three independently moving shaft inertias, backlash, elastic meshes, mesh damping, periodic transmission errors, motion-work drag/inertia, velocity-dependent arbor drag and cord layer transitions. Average losses remain editable. The meshes are reduced-order springs and harmonic error models, not tooth-surface contact simulations. The ordinary rigid equivalent remains the default and preserves the previously calibrated behavior.
- **Escapement research**: Measured-in-simulation energy budget for every full oscillation, including signed landing and impulse work, sliding loss, damping and impacts; CSV export. Fine adjustment bench, first-order regulation and isochrony estimates. Two-dimensional parameter map with independent control combinations, multiple optimization objectives, optional sampled clearance rejection, and application/export of best valid point. Each point is a short deterministic solve, not steady-state equilibrium.
- **Protocols & long runs**: Save/load a reproducible initial setup and schedule of time-tagged weight, environment and noise changes. Detailed solver advances to scheduled boundaries and archives the run. Import a canonical environmental CSV. Generate a separate fast amplitude/rate envelope from a freshly calculated amplitude/weight grid, local environmental derivatives and a held-out midpoint check; include effective-length creep. It stops out of grid, omits noise, and does not generate fabricated escapement events or beat metrology. No external AI required for either mode.
- **Measured calibration**: Import local MicroSet 1007 MST or compatible CSV, plot against current simulated rates and estimate one uncertain parameter at a time using detailed contact solves and explicit rate/slope residual scales. Fits are conditional, not guarantees of identifiability.
- AI invitation codes and the shared monthly allowance remain unchanged; basic speech/typed commands remain free. New physical inputs are advertised through the existing interpreter context.

## Model limitations

Baseline is calibrated, not a uniquely reconstructed Tekippe clock. Flexible meshes use effective stiffness and periodic transmission error, not geometric contact between every actual train tooth. Bearing stiction/contact behavior and suspension losses remain phenomenological. Finite normal compliance is optional and requires convergence checks; full-outline clearance is sampled, not guaranteed continuous or axial clearance. The reduced-order model explicitly displays its held-out interpolation error, not independent experimental validation. Fit to real measured clocks before using numerical results as quantitative predictions or fabrication guidance.

Open in a modern desktop browser. Slow to 0.05× for detailed contact viewing or pause and step by cycle, 10 ms, 1 ms or event. Allow pop-ups for the separate MicroSet monitor. Data and simulation run in the browser. Enhanced AI requires an individual invitation, not your OpenAI key.
