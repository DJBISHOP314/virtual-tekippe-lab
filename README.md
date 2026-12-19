# Virtual Tekippe Laboratory

**Dave Bishop, Boston University** — Public beta v1.5.2

[Launch the Virtual Tekippe Laboratory](https://djbishop314.github.io/virtual-tekippe-lab/)

An independent, continuously running, mechanical regulator digital twin. Open the laboratory in a modern desktop browser. Select 0.05×, 0.1×, 0.25× or 0.5× clock speed for magnified escapement observation, or pause and advance by a cycle, 10 ms, 1 ms, or the next physical escapement event. The MicroSet monitor opens in a separate window; allow popups if necessary.

Noise Laboratory: adjust the Brownian, pendulum torque, support acceleration, train torque and detector noise while the clock runs or is paused; click **Apply noise settings**. **Turn all noise off** zeroes the sources without restarting. The applied settings, retained source samples and detector timestamp errors are visible on the noise page; changes are logged, and previous measurement records are preserved.

The gear train follows Tekippe's [A Simple Regulator (2010)](https://raynerd.co.uk/downloads/tekippe/Regulator-385_131.pdf): 240/10 and 240/8 teeth, 720:1 overall reduction, and a 0.250-inch winding arbor. Friction and inertias are user-adjustable modeling assumptions, not measured Tekippe parameters; the escape-wheel diameter in the working beta is 1.179 inches versus the historical nominal 1.180 inches. This is a research beta, not a verified manufacturing drawing or a fully validated physical twin.

The complete self-contained simulator is in `index.html`. Simulation runs locally in the browser; no installation is needed.
