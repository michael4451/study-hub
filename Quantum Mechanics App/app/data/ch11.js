QM.addHints(String.raw`
@11.1 | Why isn't time evolution trivial?
H: (a) $f=e^{kt}f(0)$. (b) $f=e^{\int_0^tk\,dt'}f(0)$. (c) The same trick fails for operators that don't commute at different times.

@11.2 | Stark matrix elements between n=1 and n=2
H: Parity and $m$-conservation kill most elements; only $\langle100|z|210\rangle$ survives.
A: $\langle100|z|210\rangle=\frac{2^8}{3^5\sqrt2}a\approx0.745a$; all diagonal elements vanish.

@11.3 | Two-level system with constant perturbation
H: Differentiate one equation and substitute the other: you get a 2nd-order ODE with constant coefficients.
A: $P_b=\frac{|H'_{ab}|^2/\hbar^2}{\omega^2}\sin^2\omega t$, $\omega=\frac12\sqrt{\omega_0^2+4|H'_{ab}|^2/\hbar^2}$. Oscillation reflects the perturbed states not being $\psi_a,\psi_b$.

@11.4 | Delta-function kick
H: Treat the delta as a narrow rectangle of width $\epsilon$ and height $1/\epsilon$; during the pulse $\omega_0$-phases don't matter.
A: $c_a=\cos(|U_{ab}|/\hbar)$, $c_b=-i\frac{U_{ba}}{|U_{ab}|}\sin(|U_{ab}|/\hbar)$; $P=\sin^2(|U_{ab}|/\hbar)$. First order: $|U_{ab}|^2/\hbar^2$.

@11.5 | Including diagonal elements
H: Substitution 11.26 absorbs $H'_{aa}$, $H'_{bb}$ into phases; the equations then have the same form with modified off-diagonal terms.

@11.6 | Second-order time-dependent perturbation theory
H: Iterate: plug the first-order $c$'s into the right-hand sides and integrate again.

@11.7 | Second order vs exact for constant H'
H: Expand the exact 11.3 result to $O(H'^2)$ and compare with the iterated solution.

@11.8 | Gaussian pulse
H: $c_b\approx-\frac i\hbar\int_{-\infty}^\infty\alpha e^{-(t/\tau)^2}e^{i\omega_0t}dt$ (gaussian integral).
A: $P_{a\to b}=\frac{\pi\alpha^2\tau^2}{\hbar^2}e^{-\omega_0^2\tau^2/2}$. Sudden ($\tau\to0$) and adiabatic ($\tau\to\infty$) limits both give 0.

@11.9 | Rotating-wave approximation, exact
H: With 11.36, transform to the rotating frame; you get constant coefficients — solve exactly.
A: Rabi formula: $P_b=\frac{|V_{ab}|^2/\hbar^2}{\Omega^2}\sin^2\left(\frac{\Omega t}{2}\right)$, $\Omega=\sqrt{(\omega-\omega_0)^2+|V_{ab}|^2/\hbar^2}$.

@11.10 | Spontaneous vs thermally stimulated emission
H: Ratio $A/(B\rho)=e^{\hbar\omega/k_BT}-1$; set it to 1.
A: Crossover at $h\nu=k_BT\ln2$: $\nu\approx4\times10^{12}$ Hz at 300 K.

@11.11 | Spontaneous emission from zero-point energy
H: Use $\rho_0(\omega)=\frac{\hbar\omega^3}{2\pi^2c^3}$ (half a photon per mode) in the stimulated rate formula; account for the factor of 2 in the problem statement.

@11.12 | Half-life vs lifetime
H: $N(t)=N_0e^{-t/\tau}$; set $N=N_0/2$.
A: $t_{1/2}=\tau\ln2$.

@11.13 | Lifetimes of n=2 hydrogen states
H: 2s → 1s is forbidden (Δℓ=0). For 2p: $|\langle100|\mathbf r|21m\rangle|^2=\frac{2^{15}}{3^{10}}a^2$ for each $m$.
A: 2p: $\tau=1.60\times10^{-9}$ s; 2s: infinite (in the dipole approximation).

@11.14 | Δm selection rules
H: Sandwich $[L_z,x]=i\hbar y$ etc.: $(m'-m)\langle x\rangle=i\langle y\rangle$, $(m'-m)\langle y\rangle=-i\langle x\rangle$, $(m'-m)\langle z\rangle=0$.
A: $\Delta m=\pm1$ (for $x,y$) or $0$ (for $z$).

@11.15 | Δℓ selection rule
H: Prove the double commutator identity, then sandwich it: $[\ell'(\ell'+1)-\ell(\ell+1)]^2=2[\ell'(\ell'+1)+\ell(\ell+1)]$ unless the matrix element vanishes.
A: The condition factors as $[(\ell'+\ell+1)^2-1][(\ell'-\ell)^2-1]=0$, so $\Delta\ell=\pm1$ (the other root is impossible).

@11.16 | Decay of 3s
H: Δℓ = ±1: 300 can only go to 21m, which then goes to 100.
A: $|300\rangle\to|21m\rangle\to|100\rangle$ ($m=0,\pm1$, each with probability 1/3); lifetime of 3s set by its rate to 2p.

@11.17 | Photoelectric effect for hydrogen
H: Golden rule with $H'=-e\mathcal E_0z\cos\omega t$; matrix element is the Fourier transform of $z\psi_0$.
S: Sum over final plane-wave states using the density of states $\frac{l^3k^2dk\,d\Omega}{(2\pi)^3}$.

@11.18 | Sudden expansion of a well
H: Expand the old ground state in the new well's eigenstates (width $2a$).
S: $c_n=\int_0^a\sqrt{\frac2a}\sin\frac{\pi x}a\sqrt{\frac1a}\sin\frac{n\pi x}{2a}dx$.
A: Most probable: $n=2$ (energy $\pi^2\hbar^2/2ma^2$, the original value) with $P=1/2$; next $n=1$: $P=32/9\pi^2\approx0.36$.

@11.19 | Sudden change of spring constant
H: Overlap of two gaussians with $\omega$ and $2\omega$: $|\langle\psi_0^{(\omega)}|\psi_0^{(2\omega)}\rangle|^2=\frac{2\sqrt{\omega_1\omega_2}}{\omega_1+\omega_2}$.
A: Trick question: the new levels are $(n+\frac12)2\hbar\omega$, so $\hbar\omega/2$ can never be obtained — probability 0. (The new ground energy $\hbar\omega$ has probability $2\sqrt2/3\approx0.94$.)

@11.20 | Exact solution for a rotating field
H: Plug in and verify; normalization uses $\cos^2+\sin^2$ with the given $\lambda$.

@11.21 | Berry's phase for spin in a rotating field
H: Total phase from 11.105 minus dynamical phase $-\frac1\hbar\int E\,dt$; expand $\lambda$ to first order in $\omega/\omega_1$.
A: $\gamma=\pi(1-\cos\alpha)$ — half the solid angle.

@11.22 | Geometric and dynamic phase, delta well
H: The bound state is real, so the geometric phase is zero. Dynamic: $\theta=-\frac1\hbar\int E\,dt$ with $E=-\frac{m\alpha^2}{2\hbar^2}$ and $dt=d\alpha/c$.
A: Geometric phase 0; dynamic phase $\frac{7m\alpha_1^3}{6\hbar^3c}$.

@11.23 | Time-ordered exponential
H: Show $e^{G(t)}$ solves it only if $[H(t),H(t')]=0$; otherwise use the Dyson series.

@11.24 | Multilevel time-dependent perturbation theory
H: $c_m^{(1)}(t)=-\frac i\hbar\int_0^t\langle\psi_m|H'(t')|\psi_N\rangle e^{i\omega_{mN}t'}dt'$.

@11.25 | Normalization at first order
H: $\sum|c_m|^2$ differs from 1 at second order; $1-\sum_{m\ne N}|c_m|^2$ is the better estimate of staying.

@11.26 | Rising floor
H: A uniform $V_0(t)$ only adds a phase: $c_m(t)=\delta_{mN}e^{-\frac i\hbar\int_0^tV_0dt'}$.
A: No transitions; first-order theory agrees.

@11.27 | Brick in the well
H: First-order: $c_n\approx-\frac i\hbar\langle\psi_n|V_0|\psi_1\rangle\int_0^Te^{i\omega_{n1}t}dt$ over the half where the brick sits.
S: $\langle\psi_n|V_0\theta(a/2-x)|\psi_1\rangle$ is nonzero only for even $n$ (and $n=1$).

@11.28 | No spontaneous absorption
H: Absorption needs energy from somewhere; in the vacuum there is no field energy to absorb.

@11.29 | Magnetic resonance
H: Go to the frame rotating with the rf field: the Hamiltonian becomes time independent.
A: Resonance at $\omega=\omega_0$; Rabi oscillation frequency $\gamma B_{rf}$; $P_{flip}=\frac{(\gamma B_{rf})^2}{\Omega^2}\sin^2\frac{\Omega t}2$.

@11.30 | Absorption from A·p coupling
H: $H'=-\frac q m\mathbf A\cdot\mathbf p$ (Coulomb gauge); use $\mathbf p=\frac{im}\hbar[H_0,\mathbf r]$ to convert to dipole form.

@11.31 | Beyond the dipole approximation
H: Expand $e^{i\mathbf k\cdot\mathbf r}\approx1+i\mathbf k\cdot\mathbf r$; the second term gives magnetic dipole and electric quadrupole transitions.

@11.32 | Hydrogen emission rates
H: Sum $|\langle n'\ell'm'|\mathbf r|n\ell m\rangle|^2$ over $m'$ using CG/Wigner–Eckart.
A: Rate $=\frac{e^2\omega^3}{3\pi\epsilon_0\hbar c^3}\frac{\ell+1}{2\ell+1}I^2$ (for $\ell'=\ell+1$) and $\frac{\ell}{2\ell+1}I^2$ (for $\ell'=\ell-1$).

@11.33 | 21-cm line lifetime
H: Replace $q\mathbf r$ by $\boldsymbol\mu/c$; compute $|\langle0|\boldsymbol\mu_e-\boldsymbol\mu_p|1\rangle|^2$ between triplet and singlet.
A: $\tau\approx10^7$ years ($\sim3\times10^{14}$ s).

@11.34 | Slowly rising wall (adiabatic)
H: Find the ground state with a delta of strength $f$ at $a/2+\epsilon$: match at the delta.
S: As $f\to\infty$ the wall separates the well into two unequal parts; the ground state ends up in the larger one.

@11.35 | Expanding well
H: Check the given $\Phi_n$ solves the Schrödinger equation (the phase factor handles the moving boundary).
S: Adiabatic limit: $v\ll$ characteristic speeds; the particle stays in $n$.

@11.36 | Driven oscillator
H: Shift $x\to x-f(t)$ and add a time-dependent phase; Ehrenfest gives the classical driven equation for $\langle x\rangle$.
A: In the adiabatic limit the particle stays in the instantaneous ground state of the shifted well.

@11.37 | Quantum Zeno paradox
H: Over $n$ measurements in total time $t$, each interval gives $P\approx(\Delta t)^2$ (quadratic at short times), so survival $\approx[1-c(t/n)^2]^n\to1$.

@11.38 | Crank–Nicolson time evolution
H: Use $\Psi(t+\Delta t)=\left(1+\frac{i\Delta t}{2\hbar}H\right)^{-1}\left(1-\frac{i\Delta t}{2\hbar}H\right)\Psi(t)$ — unitary and stable.
S: The Sandbox can run small grids (N ~ 100–200).

@11.39 | Time-dependent H with Crank–Nicolson
H: Evaluate $H$ at the half-step $t+\Delta t/2$ each step.
`);
