QM.addHints(String.raw`
@1.1 | Discrete probability: mean, variance
H: Use $\langle f(j)\rangle=\sum_j f(j)P(j)$ with $P(j)=N(j)/N$. Compute $\langle j\rangle^2$ first, then $\langle j^2\rangle$.
S: Tabulate $j$, $N(j)$, $P(j)$; build columns $jP(j)$ and $j^2P(j)$ and sum them.
S: For (b) make a column $\Delta j=j-\langle j\rangle$ and average $(\Delta j)^2$ — that is $\sigma^2$.
S: For (c) confirm $\sigma^2=\langle j^2\rangle-\langle j\rangle^2$ numerically.
A: Both routes to $\sigma^2$ must agree exactly (up to rounding).

@1.2 | Continuous distribution (falling rock)
H: The density from Example 1.2 is $\rho(x)=1/(2\sqrt{hx})$ on $0\le x\le h$. Get $\langle x\rangle$ and $\langle x^2\rangle$ by integrating.
S: $\langle x\rangle=h/3$, $\langle x^2\rangle=\int_0^h x^2\rho\,dx$.
S: $\sigma=\sqrt{\langle x^2\rangle-\langle x\rangle^2}$.
S: (b) Probability outside $[\langle x\rangle-\sigma,\langle x\rangle+\sigma]$: integrate $\rho$ over the parts of $[0,h]$ outside that window (note the lower edge may be negative, so only one tail plus maybe nothing on the left).
A: $\langle x^2\rangle=h^2/5$, $\sigma=2h/(3\sqrt5)\approx0.298h$; probability $\approx0.393$.

@1.3 | Gaussian normalization and moments
H: Use $\int_{-\infty}^\infty e^{-\lambda u^2}du=\sqrt{\pi/\lambda}$ and shift $u=x-a$.
S: Normalization gives $A$ from $A\sqrt{\pi/\lambda}=1$.
S: $\langle x\rangle$: write $x=u+a$; the odd part in $u$ integrates to zero.
S: $\langle x^2\rangle$: need $\int u^2 e^{-\lambda u^2}du=\frac{1}{2\lambda}\sqrt{\pi/\lambda}$.
A: $A=\sqrt{\lambda/\pi}$, $\langle x\rangle=a$, $\langle x^2\rangle=a^2+\frac{1}{2\lambda}$, $\sigma=1/\sqrt{2\lambda}$.

@1.4 | Normalizing a piecewise (tent) wave function
H: Split $\int|\Psi|^2dx$ into the two linear pieces $[0,a]$ and $[a,b]$.
S: $|A|^2\left[\int_0^a x^2/a^2\,dx+\int_a^b (b-x)^2/(b-a)^2\,dx\right]=1$ — each piece gives (length)/3.
S: Most likely position = peak of $|\Psi|^2$, i.e. $x=a$.
S: $P(x<a)=\int_0^a|\Psi|^2dx$; check $b=a$ and $b=2a$ limits.
S: $\langle x\rangle$: integrate $x|\Psi|^2$ piece by piece.
A: $A=\sqrt{3/b}$; $P(x<a)=a/b$; $\langle x\rangle=(2a+b)/4$.

@1.5 | Exponential wave function, standard deviation
H: $|\Psi|^2=|A|^2e^{-2\lambda|x|}$ — the time phase drops out. Use symmetry: integrate $0\to\infty$ and double.
S: $\int_0^\infty x^n e^{-cx}dx=n!/c^{n+1}$.
S: $\langle x\rangle=0$ by symmetry; compute $\langle x^2\rangle$.
S: Probability outside $\pm\sigma$: $2\int_\sigma^\infty |\Psi|^2dx$.
A: $A=\sqrt\lambda$, $\langle x^2\rangle=1/(2\lambda^2)$, $\sigma=1/(\sqrt2\lambda)$, $P=e^{-\sqrt2}\approx0.243$.

@1.6 | Why d<x>/dt is not zero
H: Ask what $x$ actually is inside the integral — a dummy integration variable, not a function of time.
S: The time derivative acts on $|\Psi(x,t)|^2$, which does depend on $t$.
S: Integration by parts moves derivatives with respect to the *integration variable*; you can't trade a $\partial/\partial t$ for a $\partial/\partial x$.
A: $\partial x/\partial t=0$ is true but irrelevant: the integrand $x|\Psi|^2$ changes in time through $\Psi$.

@1.7 | Ehrenfest's theorem for momentum
H: Differentiate $\langle p\rangle=-i\hbar\int\Psi^*\partial_x\Psi\,dx$ and substitute $\partial_t\Psi$ and $\partial_t\Psi^*$ from the Schrödinger equation.
S: You'll get terms with $\Psi^*\partial_x^3\Psi$ and $\partial_x^2\Psi^*\partial_x\Psi$ — integrate by parts so they cancel.
S: The potential terms combine into $\Psi^*V\partial_x\Psi-\Psi^*\partial_x(V\Psi)=-|\Psi|^2\partial_xV$.
A: $d\langle p\rangle/dt=\langle-\partial V/\partial x\rangle$.

@1.8 | Adding a constant to the potential
H: Try $\Psi'=\Psi e^{-iV_0t/\hbar}$ in the Schrödinger equation with $V+V_0$.
S: The time derivative of the phase produces exactly the extra $V_0\Psi'$ term.
S: In any expectation value $\Psi'^*Q\Psi'$ the phases cancel (as long as $Q$ doesn't involve $t$-derivatives of the wave function).
A: No observable change; $\langle Q\rangle$ is unaffected.

@1.9 | Gaussian stationary state, find the potential
H: Normalize with the gaussian integral, then plug $\Psi$ into the Schrödinger equation and solve for $V$.
S: $|\Psi|^2=|A|^2e^{-2amx^2/\hbar}$, so $A=(2am/\pi\hbar)^{1/4}$.
S: Compute $\partial_t\Psi=-ia\Psi$ and $\partial_x^2\Psi$; the Schrödinger equation then fixes $V(x)$.
S: $\langle p\rangle=m\,d\langle x\rangle/dt$; for $\langle p^2\rangle$ use $-\hbar^2\int\Psi^*\Psi''dx$.
A: $V=2ma^2x^2$ (harmonic oscillator); $\langle x\rangle=\langle p\rangle=0$, $\langle x^2\rangle=\hbar/4am$, $\langle p^2\rangle=am\hbar$, $\sigma_x\sigma_p=\hbar/2$ (minimum uncertainty).

@1.10 | Statistics of the digits of pi
H: Count occurrences of each digit 0–9 in the first 25 digits $3,1,4,1,5,9,2,6,5,3,5,8,9,7,9,3,2,3,8,4,6,2,6,4,3$.
S: $P(j)=N(j)/25$.
S: Most probable = largest $N(j)$; median = 13th value in sorted order; average $=\sum jP(j)$.
S: $\sigma^2=\langle j^2\rangle-\langle j\rangle^2$.
A: Most probable digit 3; median 4; average $\approx4.72$; $\sigma\approx2.47$.

@1.11 | Classical probability density in a well
H: $\rho(x)=1/(T\,v(x))$ with $v$ from energy conservation: $v=\sqrt{2(E-V)/m}$.
S: (a) Normalization is automatic since $T=\int_a^b dx/v$.
S: (b) For the oscillator $V=\tfrac12kx^2$, turning points $\pm A$ with $A=\sqrt{2E/k}$.
S: $\int_{-A}^{A}dx/\sqrt{A^2-x^2}=\pi$, so $\rho(x)=\dfrac{1}{\pi\sqrt{A^2-x^2}}$.
S: $\langle x\rangle=0$, $\langle x^2\rangle=A^2/2$.
A: $\sigma_x=A/\sqrt2=\sqrt{E/k}$.

@1.12 | Classical momentum distribution of an oscillator
H: Same logic as 1.11 but in $p$: $\rho(p)\,dp$ = fraction of time spent with momentum in $dp$. The math is symmetric with $x\leftrightarrow p$.
S: Use $p=-m\omega A\sin\omega t$; the distribution is $\rho(p)=\dfrac{1}{\pi\sqrt{2mE-p^2}}$.
S: $\langle p\rangle=0$, $\langle p^2\rangle=mE$.
S: $\sigma_x\sigma_p=\sqrt{E/k}\sqrt{mE}=E/\omega$.
A: With $E\ge\hbar\omega/2$ you get $\sigma_x\sigma_p\ge\hbar/2$ — matching the uncertainty principle.

@1.13 | Numerical check of the classical distribution
H: Sample $t$ uniformly in one period (with $\omega=A=1$), compute $x=\cos t$, histogram, and overlay $1/(\pi\sqrt{1-x^2})$.
S: Use ~10,000 random times; bin into ~100 bins and normalize the histogram as a density.
S: The histogram should pile up near $x=\pm1$ (turning points).
A: Agreement improves with more samples; use the in-app Sandbox to try it (Python/JS code).

@1.14 | Probability current
H: $dP_{ab}/dt=\int_a^b\partial_t|\Psi|^2dx$ and from Eq. 1.25 $\partial_t|\Psi|^2=-\partial_xJ$.
S: Integrating a total derivative gives $J(a,t)-J(b,t)$.
S: Units: probability per time (1/s) in one dimension.
S: (b) For the wave function of 1.9 the spatial part is real, so $\Psi^*\partial_x\Psi$ is real, making $J=0$.
A: $J=0$ for Problem 1.9's state (stationary, real spatial part).

@1.15 | Overlap of two solutions is conserved
H: Differentiate $\int\Psi_1^*\Psi_2dx$ and use the Schrödinger equation for both.
S: Potential terms cancel because $V$ is real.
S: The kinetic terms combine to $\partial_x(\Psi_1^*\partial_x\Psi_2-\partial_x\Psi_1^*\Psi_2)$, a total derivative.
S: Boundary terms vanish for normalizable functions.
A: The inner product is constant in time — evolution is unitary.

@1.16 | Parabolic wave function; full set of expectation values
H: Polynomial integrals over $[-a,a]$; use evenness to kill odd moments.
S: $\int_{-a}^a(a^2-x^2)^2dx=16a^5/15$, so $A=\sqrt{15/(16a^5)}$.
S: $\langle x\rangle=0$; $\langle p\rangle=0$ (real wave function). You can't use $m\,d\langle x\rangle/dt$ because you only know $\Psi$ at $t=0$.
S: $\langle x^2\rangle=a^2/7$; $\langle p^2\rangle=-\hbar^2\int\Psi\Psi''dx=5\hbar^2/(2a^2)$.
A: $\sigma_x\sigma_p=\hbar\sqrt{5/14}\approx0.598\hbar>\hbar/2$.

@1.17 | Imaginary potential and decay
H: Redo the derivation of $dP/dt$ (Eq. 1.27) with $V=V_0-i\Gamma$; $V^*\neq V$ now.
S: The kinetic terms still give a boundary term that vanishes.
S: The potential terms leave $dP/dt=-\frac{2\Gamma}{\hbar}P$.
S: Solve the ODE and compare with $e^{-t/\tau}$.
A: $P(t)=e^{-2\Gamma t/\hbar}$, so $\tau=\hbar/(2\Gamma)$.

@1.18 | When is quantum mechanics needed?
H: Set $\lambda=h/\sqrt{3mk_BT}$ equal to the length scale $d$ and solve for $T$: $T=h^2/(3mk_Bd^2)$.
S: (a) Electrons in a solid: $m=m_e$, $d=0.3$ nm. Nuclei: use the atomic mass (e.g. sodium, $\approx23$ u).
S: (b) Gas: estimate $d$ from $PV=Nk_BT\Rightarrow d=(k_BT/P)^{1/3}$, then solve for $T$ self-consistently.
A: Free electrons: $T\sim10^5$ K (always quantum). Sodium nuclei: $T\sim$ a few K. Helium gas at 1 atm: $T\sim$ a few K; hydrogen in space: far below 1 K.
`);
