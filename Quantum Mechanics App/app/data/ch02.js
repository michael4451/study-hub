QM.addHints(String.raw`
@2.1 | Properties of separable solutions
H: (a) Put $E=E_0+i\Gamma$ in $e^{-iEt/\hbar}$ and look at $\int|\Psi|^2dx$. (b) Complex-conjugate the TISE. (c) Replace $x\to-x$ when $V$ is even.
S: (a) $|\Psi|^2\propto e^{2\Gamma t/\hbar}$; normalization constant in time forces $\Gamma=0$.
S: (b) If $\psi$ solves it, so does $\psi^*$ (V and E real), hence also $\psi+\psi^*$ and $i(\psi-\psi^*)$, both real.
S: (c) If $V(-x)=V(x)$ then $\psi(-x)$ is a solution; form $\psi(x)\pm\psi(-x)$.
A: Real $E$; real $\psi$ can be chosen; even/odd $\psi$ can be chosen for even $V$.

@2.2 | Energy must exceed V_min
H: Write $\psi''=\frac{2m}{\hbar^2}(V-E)\psi$. If $E<V_{min}$, $\psi''$ has the same sign as $\psi$ everywhere.
S: Then $\psi$ curves away from the axis: once positive and rising it keeps rising.
S: Such a function can't go to zero at both $\pm\infty$, so it isn't normalizable.
A: Classical analog: total energy can't be less than the minimum of the potential energy (KE ≥ 0).

@2.3 | No E ≤ 0 states in the infinite well
H: Solve $\psi''=\kappa^2\psi$ explicitly for $E<0$ and $\psi''=0$ for $E=0$, then impose $\psi(0)=\psi(a)=0$.
S: $E=0$: $\psi=Ax+B$; both boundary conditions force $A=B=0$.
S: $E<0$: $\psi=Ae^{\kappa x}+Be^{-\kappa x}$; $\psi(0)=0\Rightarrow B=-A$, then $\sinh(\kappa a)=0$ forces $A=0$.
A: Only the trivial solution — not normalizable.

@2.4 | Infinite well: moments of nth state
H: Use $\psi_n=\sqrt{2/a}\sin(n\pi x/a)$; $\langle x\rangle$ by symmetry; for $\langle x^2\rangle$ integrate by parts or use $\sin^2=\tfrac12(1-\cos)$.
S: $\langle p\rangle=0$ (real wave function); $\langle p^2\rangle=2mE_n=(n\pi\hbar/a)^2$.
S: $\langle x^2\rangle=a^2\left(\frac13-\frac{1}{2n^2\pi^2}\right)$.
S: Form $\sigma_x\sigma_p$.
A: $\sigma_x\sigma_p=\frac\hbar2\sqrt{\frac{n^2\pi^2}{3}-2}$; $n=1$ is closest: $\approx0.568\hbar$.

@2.5 | Superposition of ground and first excited state
H: Orthonormality makes normalization trivial: $|A|^2(1+1)=1$. Attach $e^{-iE_nt/\hbar}$ to each term.
S: $|\Psi|^2=\frac1a[\sin^2(\pi x/a)+\sin^2(2\pi x/a)+2\sin(\pi x/a)\sin(2\pi x/a)\cos(3\omega t)]$ with $\omega=\pi^2\hbar/2ma^2$.
S: $\langle x\rangle$ needs $\int_0^a x\sin(\pi x/a)\sin(2\pi x/a)dx=-8a^2/(9\pi^2)$.
S: $\langle p\rangle=m\,d\langle x\rangle/dt$; $\langle H\rangle=(E_1+E_2)/2$.
A: $A=1/\sqrt2$; $\langle x\rangle=\frac a2\left[1-\frac{32}{9\pi^2}\cos 3\omega t\right]$; $\langle H\rangle=\frac{5\pi^2\hbar^2}{4ma^2}$, between $E_1$ and $E_2$.

@2.6 | Relative phase between stationary states
H: Same as 2.5 but carry $e^{i\phi}$ along: the cross term becomes $\cos(3\omega t-\phi)$.
S: Redo $|\Psi|^2$ and $\langle x\rangle$ with the phase.
S: $\phi=\pi/2$: oscillation starts at the center moving; $\phi=\pi$: starts on the opposite side of the well.
A: $\langle x\rangle=\frac a2\left[1-\frac{32}{9\pi^2}\cos(3\omega t-\phi)\right]$.

@2.7 | Triangle initial state in the infinite well
H: Expand in stationary states with Fourier's trick: $c_n=\int\psi_n\Psi(x,0)dx$. Use symmetry about $a/2$: only odd $n$ survive.
S: Normalize: $A=2\sqrt3/a^{3/2}$.
S: $c_n=\frac{4\sqrt6}{(n\pi)^2}\sin(n\pi/2)$.
S: $\langle H\rangle=\sum|c_n|^2E_n$; use $\sum_{n\ odd}1/n^2=\pi^2/8$.
A: $|c_1|^2=96/\pi^4\approx0.986$; $\langle H\rangle=6\hbar^2/(ma^2)$.

@2.8 | Half-filled flat initial state
H: $A=\sqrt{2/a}$; the requested energy corresponds to one particular $n$ — compute that $c_n$ only.
S: $c_n=\frac{2}{a}\int_0^{a/2}\sin(n\pi x/a)dx=\frac{2}{n\pi}[1-\cos(n\pi/2)]$.
S: Probability is $|c_n|^2$ (time independent).
A: For $n=1$: $|c_1|^2=4/\pi^2\approx0.405$ (same value for $n=2$).

@2.9 | <H> the old-fashioned way
H: $\langle H\rangle=-\frac{\hbar^2}{2m}\int\Psi^*\Psi''dx$ with $\Psi=Ax(a-x)$, $\Psi''=-2A$.
S: Normalization from Example 2.2: $A^2=30/a^5$.
S: Integral: $2A^2\int_0^a x(a-x)dx=A^2a^3/3$.
A: $\langle H\rangle=5\hbar^2/(ma^2)$, matching Example 2.3.

@2.10 | Constructing psi_2 of the oscillator
H: Apply the raising operator to $\psi_1$: $\psi_2=\frac{1}{\sqrt2}a_+\psi_1$ with $a_+=\frac{1}{\sqrt{2\hbar m\omega}}(-\hbar\frac d{dx}+m\omega x)$.
S: Work in $\xi=\sqrt{m\omega/\hbar}x$: $a_+=\frac1{\sqrt2}(\xi-\frac d{d\xi})$.
S: Orthogonality: $\psi_0,\psi_2$ even and $\psi_1$ odd, so only $\int\psi_0\psi_2$ needs work.
A: $\psi_2=\left(\frac{m\omega}{\pi\hbar}\right)^{1/4}\frac1{\sqrt2}(2\xi^2-1)e^{-\xi^2/2}$.

@2.11 | Moments of psi_0 and psi_1 by integration
H: Use $\xi$ and $\alpha=(m\omega/\pi\hbar)^{1/4}$; gaussian integrals do everything.
S: $\langle x\rangle=\langle p\rangle=0$ by parity.
S: $\psi_0$: $\langle x^2\rangle=\hbar/2m\omega$, $\langle p^2\rangle=m\hbar\omega/2$. $\psi_1$: multiply both by 3.
S: $\langle T\rangle=\langle p^2\rangle/2m$, $\langle V\rangle=\tfrac12m\omega^2\langle x^2\rangle$.
A: $\sigma_x\sigma_p=\hbar/2$ and $3\hbar/2$; $\langle T\rangle=\langle V\rangle=E_n/2$.

@2.12 | Oscillator moments with ladder operators
H: Write $x=\sqrt{\hbar/2m\omega}(a_++a_-)$, $p=i\sqrt{\hbar m\omega/2}(a_+-a_-)$.
S: $\langle x\rangle,\langle p\rangle$: $a_\pm$ change $n$, so the overlap is zero.
S: $x^2$: only $a_+a_-+a_-a_+$ survive, giving $(2n+1)$.
A: $\langle x^2\rangle=(n+\tfrac12)\frac{\hbar}{m\omega}$, $\langle p^2\rangle=(n+\tfrac12)m\hbar\omega$, $\sigma_x\sigma_p=(n+\tfrac12)\hbar$, $\langle T\rangle=\tfrac12(n+\tfrac12)\hbar\omega$.

@2.13 | Oscillator superposition 3psi_0 + 4psi_1
H: $|A|^2(9+16)=1$. Each term gets its own phase; the cross term oscillates at $(E_1-E_0)/\hbar=\omega$.
S: Use the ladder results for $\langle x\rangle$: only the $\psi_0$-$\psi_1$ cross term contributes, $\int\psi_0x\psi_1=\sqrt{\hbar/2m\omega}$.
S: Check $d\langle p\rangle/dt=-m\omega^2\langle x\rangle$.
S: With $\psi_2$ instead, the cross frequency would be $2\omega$.
A: $A=1/5$; $\langle x\rangle=\frac{24}{25}\sqrt{\frac{\hbar}{2m\omega}}\cos\omega t$; energies $\hbar\omega/2$ (9/25) and $3\hbar\omega/2$ (16/25).

@2.14 | Tunneling outside the classical region
H: Classical turning point for $E=\hbar\omega/2$ is $\xi=1$. Compute $2\int_1^\infty\frac{1}{\sqrt\pi}e^{-\xi^2}d\xi$.
S: That integral is $\mathrm{erfc}(1)$.
A: $P\approx0.157$.

@2.15 | H_5 and H_6 from the recursion
H: Use the power-series recursion with only odd ($n=5$) or even ($n=6$) powers, then scale so the leading coefficient is $2^n$.
S: Recursion $a_{j+2}=\frac{-2(n-j)}{(j+1)(j+2)}a_j$.
A: $H_5=32\xi^5-160\xi^3+120\xi$; $H_6=64\xi^6-480\xi^4+720\xi^2-120$.

@2.16 | Hermite polynomial identities
H: Grind through each formula; Rodrigues for $H_3,H_4$, the 3-term recursion for $H_5,H_6$, then check $H_n'=2nH_{n-1}$.
S: Generating function: expand $e^{-z^2+2z\xi}$ in powers of $z$; coefficients times $n!$ are $H_n$.
A: $H_3=8\xi^3-12\xi$, $H_4=16\xi^4-48\xi^2+12$.

@2.17 | Exponentials vs sines/cosines
H: Use Euler: $e^{\pm ikx}=\cos kx\pm i\sin kx$.
A: $C=A+B$, $D=i(A-B)$; conversely $A=\frac12(C-iD)$, $B=\frac12(C+iD)$.

@2.18 | Probability current of a plane wave
H: Plug $\Psi=Ae^{i(kx-\hbar k^2t/2m)}$ into $J=\frac{i\hbar}{2m}(\Psi\partial_x\Psi^*-\Psi^*\partial_x\Psi)$.
A: $J=\frac{\hbar k}{m}|A|^2$: flows in the direction of $k$ at speed $\hbar k/m$.

@2.19 | Fourier series → Plancherel
H: Rewrite $\sin,\cos$ as exponentials; then let $a\to\infty$ with $k=n\pi/a$, $\Delta k=\pi/a$, so the sum becomes an integral.
S: $c_n$ comes from multiplying by $e^{-im\pi x/a}$ and integrating over $[-a,a]$.
S: Define $F(k)=\sqrt{2/\pi}\,a\,c_n$; the sum $\sum c_ne^{ikx}$ becomes $\frac1{\sqrt{2\pi}}\int F(k)e^{ikx}dk$.
A: You recover the Fourier transform pair (Plancherel's theorem).

@2.20 | Free particle with exponential initial state
H: Normalize as in 1.5, then $\phi(k)=\frac1{\sqrt{2\pi}}\int\Psi(x,0)e^{-ikx}dx$ — split at $x=0$.
S: $A=\sqrt a$.
S: Each half gives $1/(a\mp ik)$; adding gives $2a/(a^2+k^2)$.
S: $\Psi(x,t)=\frac1{\sqrt{2\pi}}\int\phi(k)e^{i(kx-\hbar k^2t/2m)}dk$.
A: $\phi(k)=\sqrt{\frac2\pi}\frac{a^{3/2}}{a^2+k^2}$. Large $a$: sharp spike in $x$, broad in $k$; small $a$: broad in $x$, sharp in $k$.

@2.21 | Gaussian wave packet spreading
H: Complete the square: $\int e^{-(ax^2+bx)}dx=\sqrt{\pi/a}\,e^{b^2/4a}$.
S: $A=(2a/\pi)^{1/4}$; $\phi(k)=\frac{1}{(2\pi a)^{1/4}}e^{-k^2/4a}$.
S: $|\Psi|^2=\sqrt{2/\pi}\,w\,e^{-2w^2x^2}$, $w=\sqrt{a/(1+\theta^2)}$, $\theta=2\hbar at/m$.
S: $\langle x^2\rangle=1/(4w^2)$; $\langle p^2\rangle=a\hbar^2$ (constant — free particle).
A: $\sigma_x\sigma_p=\frac\hbar2\sqrt{1+(2\hbar at/m)^2}$; minimum at $t=0$, then it spreads.

@2.22 | Delta-function integrals
H: $\int f(x)\delta(x-c)dx=f(c)$ if $c$ is inside the range, otherwise 0.
S: (a) $c=-2$ is in $[-3,1]$. (b) $c=\pi$ — check it's in range. (c) $c=2$ is outside $[-1,1]$.
A: (a) $-25$; (b) $\cos3\pi+2=1$ (if $\pi$ is in range); (c) 0.

@2.23 | Delta-function identities
H: Test against an arbitrary $f(x)$: substitute $y=cx$ and watch the limits flip when $c<0$.
S: (b) Integrate $\int f\,\theta'\,dx$ by parts: $=f(\infty)-\int_0^\infty f'dx=f(0)$.
A: $\delta(cx)=\delta(x)/|c|$; $d\theta/dx=\delta(x)$.

@2.24 | Uncertainty for the delta-well bound state
H: $\psi=\sqrt\kappa e^{-\kappa|x|}$, $\kappa=m\alpha/\hbar^2$. $\psi'$ has a jump, so $\psi''$ contains $-2\kappa\delta(x)\psi$.
S: $\langle x^2\rangle=1/(2\kappa^2)$.
S: $\langle p^2\rangle=-\hbar^2\int\psi\psi''dx$ with $\psi''=\kappa^2\psi-2\kappa\delta(x)\sqrt\kappa$; or simply $\hbar^2\int|\psi'|^2dx$.
A: $\langle p^2\rangle=\hbar^2\kappa^2=(m\alpha/\hbar)^2$; $\sigma_x\sigma_p=\hbar/\sqrt2$.

@2.25 | Bound state ⟂ scattering states
H: $\int\psi_b\psi_k\,dx$: split at 0 and integrate exponentials; use the matching conditions relating $A,B,F,G$.
S: Each region gives terms like $1/(\kappa\pm ik)$.
S: Combine with $F+G=A+B$ and the derivative-jump condition.
A: The total vanishes identically.

@2.26 | Fourier transform of the delta function
H: $\phi(k)=\frac1{\sqrt{2\pi}}\int\delta(x)e^{-ikx}dx$.
S: Invert: $\delta(x)=\frac1{\sqrt{2\pi}}\int\phi(k)e^{ikx}dk$.
A: $\phi(k)=1/\sqrt{2\pi}$, giving $\delta(x)=\frac1{2\pi}\int e^{ikx}dk$.

@2.27 | Double delta well
H: Use even/odd solutions. Outside: $e^{-\kappa|x|}$; inside: $\cosh\kappa x$ or $\sinh\kappa x$. The derivative jump at $x=a$ is $-\frac{2m\alpha}{\hbar^2}\psi(a)$.
S: Even: $\kappa a=\frac{m\alpha a}{\hbar^2}(1+e^{-2\kappa a})$. Odd: $\kappa a=\frac{m\alpha a}{\hbar^2}(1-e^{-2\kappa a})$.
S: An odd state exists only if $m\alpha a/\hbar^2>1/2$.
S: Solve numerically (the Plotter can graph both sides).
A: $\alpha=\hbar^2/ma$: two states, $\kappa a\approx1.109$ (even), $0.797$ (odd). $\alpha=\hbar^2/4ma$: one state, $\kappa a\approx0.369$. $E=-\hbar^2\kappa^2/2m$. Limits: $a\to0$ gives $-2m\alpha^2/\hbar^2$ (single well of strength $2\alpha$); $a\to\infty$ gives $-m\alpha^2/2\hbar^2$ (two isolated wells).

@2.28 | Transmission through a double delta
H: Four regions? No — three: left ($Ae^{ikx}+Be^{-ikx}$), middle ($Ce^{ikx}+De^{-ikx}$), right ($Fe^{ikx}$). Impose continuity and derivative jumps at $\pm a$.
S: Easiest: use transfer matrices for each delta (see 2.54) and multiply.
S: At each delta: $\psi$ continuous, $\psi'(x_0^+)-\psi'(x_0^-)=-\frac{2m\alpha}{\hbar^2}\psi(x_0)$. Set $F=1$ and march leftward to get $A$; then $T=1/|A|^2$.
A: $T^{-1}=1+4g^2[\cos2ka-g\sin2ka]^2$ with $g=m\alpha/\hbar^2k$ (checks: $T\to1$ as $\alpha\to0$; $a\to0$ gives a single delta of strength $2\alpha$).

@2.29 | Odd bound states of the finite well
H: Inside $\psi=D\sin lx$, outside $Fe^{-\kappa x}$. Match $\psi$ and $\psi'$ at $x=a$.
S: Get $-\cot(la)=\kappa/l$. With $z=la$, $z_0=\frac a\hbar\sqrt{2mV_0}$: $-\cot z=\sqrt{(z_0/z)^2-1}$.
S: Plot both sides; intersections near $z=n\pi$ for deep wells.
A: An odd bound state exists only if $z_0>\pi/2$ — not always.

@2.30 | Normalizing the even finite-well state
H: $\psi=D\cos lx$ inside, $Fe^{-\kappa|x|}$ outside, with $F=De^{\kappa a}\cos la$.
S: $1=2\left[\int_0^aD^2\cos^2lx\,dx+\int_a^\infty F^2e^{-2\kappa x}dx\right]$.
S: Simplify using $\kappa=l\tan la$.
A: $D=1/\sqrt{a+1/\kappa}$, $F=e^{\kappa a}\cos(la)/\sqrt{a+1/\kappa}$.

@2.31 | Delta well as limit of a finite well
H: Take $V_0\to\infty$, $2a\to0$ with $2aV_0=\alpha$ fixed. Then $z_0=\frac a\hbar\sqrt{2mV_0}\to0$.
S: With small $z$: $\tan z\approx z$, so $z^2\approx z_0^2-z^2$... more carefully $\kappa a=z\tan z\approx z^2\approx z_0^2$.
S: $\kappa\approx z_0^2/a=2mV_0a/\hbar^2=m\alpha/\hbar^2$.
A: $E=-m\alpha^2/(2\hbar^2)$, as in Eq. 2.132; and $T$ reduces to $1/(1+m\alpha^2/2\hbar^2E)$.

@2.32 | Deriving finite-well scattering amplitudes
H: Follow the hint: express $C$, $D$ in terms of $F$ from the $x=a$ conditions, then plug into the $x=-a$ conditions.
S: Eliminate $A$ to get $B$; eliminate $B$ to get $F/A$.
A: $T^{-1}=1+\frac{V_0^2}{4E(E+V_0)}\sin^2\left(\frac{2a}\hbar\sqrt{2m(E+V_0)}\right)$.

@2.33 | Rectangular barrier transmission
H: Same algebra as 2.32 but inside the barrier: $E<V_0$ uses $\sinh$/$\cosh$ ($\kappa$), $E=V_0$ uses a straight line, $E>V_0$ uses $\sin$/$\cos$.
S: You can get the $E>V_0$ case from 2.32 by $V_0\to-V_0$.
S: $E<V_0$: replace $\sin\to\sinh$ with $\kappa=\sqrt{2m(V_0-E)}/\hbar$ (signs flip).
A: $E=V_0$: $T^{-1}=1+2mV_0a^2/\hbar^2$; $E>V_0$: $T^{-1}=1+\frac{V_0^2}{4E(E-V_0)}\sin^2\left(\frac{2a}\hbar\sqrt{2m(E-V_0)}\right)$.

@2.34 | Step potential
H: Left: $Ae^{ikx}+Be^{-ikx}$; right: decaying ($E<V_0$) or $Fe^{ilx}$ ($E>V_0$). Match $\psi,\psi'$ at 0.
S: $E<V_0$: $B/A=(k-i\kappa)/(k+i\kappa)$ has modulus 1.
S: $E>V_0$: $B/A=(k-l)/(k+l)$.
S: $T$ must include the velocity ratio $l/k=\sqrt{(E-V_0)/E}$ from the probability current.
A: $E<V_0$: $R=1$. $E>V_0$: $R=\frac{(\sqrt E-\sqrt{E-V_0})^2}{(\sqrt E+\sqrt{E-V_0})^2}$, and $R+T=1$.

@2.35 | Reflection off a cliff
H: Same formula as 2.34 with $V_0\to-V_0$: $R=\left(\frac{\sqrt E-\sqrt{E+V_0}}{\sqrt E+\sqrt{E+V_0}}\right)^2$.
S: With $E=V_0/3$: $\sqrt{E+V_0}=2\sqrt E$.
S: (b) Real cliffs are not abrupt on the scale of the de Broglie wavelength — that's why cars don't bounce back.
A: $R=1/9$.

@2.36 | Centered infinite well
H: General solution $A\sin kx+B\cos kx$ on $[-a,a]$; boundary conditions at $\pm a$ give two families.
S: Even (cos) states need $\cos ka=0$; odd (sin) states need $\sin ka=0$.
S: Combine: $k=n\pi/2a$.
A: $E_n=\frac{n^2\pi^2\hbar^2}{8ma^2}$, $\psi_n=\frac{1}{\sqrt a}\sin\left(\frac{n\pi(x+a)}{2a}\right)$.

@2.37 | sin^3 initial state
H: Use $\sin^3\theta=\frac34\sin\theta-\frac14\sin3\theta$.
S: So $\Psi(x,0)\propto3\psi_1-\psi_3$; normalize: $\Psi=\frac1{\sqrt{10}}(3\psi_1-\psi_3)$.
S: Attach phases; $\langle x\rangle$ cross term $\int(x-a/2)\psi_1\psi_3=0$ by symmetry.
A: $A=4/\sqrt{5a}$; $\langle x\rangle=a/2$ (constant); $\langle H\rangle=\frac{9E_1+E_3}{10}=\frac{9\pi^2\hbar^2}{10ma^2}$.

@2.38 | Quantum revival time
H: All energies are $n^2E_1$, so $e^{-in^2E_1T/\hbar}=1$ for every $n$ if $E_1T/\hbar=2\pi$.
S: $T=2\pi\hbar/E_1=4ma^2/(\pi\hbar)$.
S: Classical: $T_c=2a/v=a\sqrt{2m/E}$.
A: Equal when $E=\pi^2\hbar^2/(8ma^2)=E_1/4$.

@2.39 | <H> via delta functions
H: $\Psi'$ is a step function: $A[1-2\theta(x-a/2)]$ on $(0,a)$, plus delta functions at the walls are zero because $\Psi=0$ there.
S: $\Psi''=-2A\delta(x-a/2)$.
S: $\langle H\rangle=-\frac{\hbar^2}{2m}\int\Psi\Psi''dx=\frac{\hbar^2}{m}A\Psi(a/2)$.
A: $\langle H\rangle=6\hbar^2/(ma^2)$, matching 2.7(d).

@2.40 | Oscillator state with a linear prefactor
H: Recognize $2\xi\psi_0=\sqrt2\psi_1$, so the state is a combination of $\psi_0$ and $\psi_1$.
S: $\Psi\propto\psi_0-\sqrt2\psi_1$; normalize: $c_0=1/\sqrt3$, $c_1=-\sqrt{2/3}$.
S: The sign of the $\psi_1$ part flips when $e^{-i\omega T}=-1$.
A: $E=\hbar\omega/2$ (1/3), $3\hbar\omega/2$ (2/3); $\langle E\rangle=7\hbar\omega/6$; $T=\pi/\omega$.

@2.41 | Half oscillator
H: The wall at $x=0$ requires $\psi(0)=0$. Which full-oscillator states already satisfy that?
S: The odd ones ($n=1,3,5,\dots$) solve the equation for $x>0$ and vanish at 0.
A: $E=(2k+\tfrac32)\hbar\omega$: $\tfrac32,\tfrac72,\tfrac{11}2\ldots\hbar\omega$.

@2.42 | Traveling gaussian
H: $\phi(k)$ is the 2.21 result shifted: $k\to k-l$. Change variable $u=k-l$ in the time-evolution integral.
S: Complete the square again; collect the $l$-dependent phase.
A: Envelope (group) velocity $\hbar l/m$; ripple (phase) velocity $\hbar l/2m$.

@2.43 | Delta barrier in an infinite well
H: Odd solutions vanish at $x=0$, so the delta doesn't affect them. For even solutions use $\psi=A\sin k(a-|x|)$.
S: Derivative jump at 0: $\psi'(0^+)-\psi'(0^-)=\frac{2m\alpha}{\hbar^2}\psi(0)$.
S: This gives $\tan(ka)=-\frac{\hbar^2k}{m\alpha}$; solve graphically.
A: Odd: unchanged. Even: energies pushed up; $\alpha\to0$ gives back $\cos ka=0$, $\alpha\to\infty$ gives $\sin ka=0$ (each even state merges with the odd one above it — two independent wells).

@2.44 | No degenerate bound states in 1D
H: Show the Wronskian $W=\psi_1\psi_2'-\psi_2\psi_1'$ is constant; evaluate it at infinity.
S: Subtracting the two Schrödinger equations gives $dW/dx=0$.
S: Normalizable states vanish at $\pm\infty$, so $W=0$.
S: $\psi_2'/\psi_2=\psi_1'/\psi_1\Rightarrow\psi_2=c\psi_1$.
A: The states are not distinct. (The free particle escapes because it isn't normalizable.)

@2.45 | Node counting increases with energy
H: Integrate the given identity between two consecutive zeros of $\psi_m$.
S: Assume $\psi_n$ has no zero there and is positive; look at the signs of both sides.
S: Contradiction shows $\psi_n$ must vanish between consecutive zeros of $\psi_m$.
A: Each higher-energy state has at least one more node.

@2.46 | Particle on a ring
H: Free particle solutions $e^{\pm ikx}$ with periodic boundary condition $\psi(x+L)=\psi(x)$.
S: $kL=2\pi n$.
S: Normalize over one circumference.
A: $\psi_n^\pm=\frac{1}{\sqrt L}e^{\pm2\pi inx/L}$, $E_n=\frac{2\pi^2\hbar^2n^2}{mL^2}$; $n=0$ is non-degenerate. Theorem fails: there is no "infinity" where $\psi\to0$.

@2.47 | Double square well (qualitative)
H: Think: as $b\to0$ it's one wide well; as $b\to\infty$ two separate wells.
S: Ground state: even, no node; first excited: odd, one node at center.
S: For large $b$ the even/odd pair become nearly degenerate.
A: $E_1$ is lowest at $b=0$ and rises toward the single-well value as $b\to\infty$; $E_2$ stays near that value (from above), so the pair becomes degenerate at large $b$. Because $E_1$ favors small $b$, the electron pulls the nuclei together (bonding); the odd state is antibonding.

@2.48 | Well next to a wall
H: The wall makes this like the odd states of a finite well. Compute $z_0=\frac a\hbar\sqrt{2mV_0}=8$.
S: Odd states exist for $z_0>\pi/2,\ 3\pi/2,\ 5\pi/2,\dots$
S: (b) Find the highest $z$ from $-\cot z=\sqrt{(8/z)^2-1}$, then integrate $|\psi|^2$ outside.
A: Three bound states; probability outside $\approx0.542$.

@2.49 | Schrödinger's coherent state
H: Plug in and check; then simplify $|\Psi|^2$ — it's a gaussian centered at $x_0\cos\omega t$.
S: Combine the real parts of the exponent: $-\frac{m\omega}{2\hbar}(x-x_0\cos\omega t)^2$.
A: The packet oscillates rigidly: $\langle x\rangle=x_0\cos\omega t$, $\langle p\rangle=-m\omega x_0\sin\omega t$.

@2.50 | Moving delta well
H: Plug in. Derivatives of $|x-vt|$ give sign functions and, at second order, a delta function.
S: The delta term cancels against the potential.
S: $\langle H\rangle$: kinetic energy includes the boost $mv$.
A: $\langle H\rangle=E+\tfrac12mv^2$ — what you'd expect classically.

@2.51 | Free fall
H: Plug in with $\Psi_0$ obeying the free equation; use the chain rule carefully for $x+\frac12gt^2$.
S: The extra phase cancels the $mgx$ term and the $\partial_t$ of the shift.
A: $\langle x\rangle=-\tfrac12gt^2$ (plus whatever $\Psi_0$ gives); Ehrenfest holds.

@2.52 | Reflectionless sech² potential
H: Check by direct substitution using $\frac{d}{dx}\tanh=a\,\mathrm{sech}^2$ and $\frac{d}{dx}\mathrm{sech}=-a\,\mathrm{sech}\tanh$.
S: $\int\mathrm{sech}^2(ax)dx=2/a$, so $A=\sqrt{a/2}$.
S: At large positive $x$, $\tanh\to1$: $\psi_k\to A\frac{ik-a}{ik+a}e^{ikx}$ — pure phase.
A: $E_0=-\hbar^2a^2/2m$; $R=0$, $T=1$ for all energies.

@2.53 | The S-matrix
H: Write $B$ and $F$ in terms of $A$ and $G$; that defines $S$. For the delta function use the known reflection/transmission amplitudes.
S: For a delta well: $\beta=m\alpha/\hbar^2k$, $S_{11}=S_{22}=\frac{i\beta}{1-i\beta}$, $S_{12}=S_{21}=\frac1{1-i\beta}$.
S: Unitarity of $S$ is conservation of probability.
A: $R_{left}=|S_{11}|^2$, $T_{left}=|S_{21}|^2$.

@2.54 | Transfer matrix
H: $M$ maps $(A,B)\to(F,G)$. Rearrange the $S$-matrix relations to express $F,G$ in terms of $A,B$.
S: For potentials in series, $M=M_2M_1$ (right one on the left).
S: $T=1/|M_{22}|^2$ (with Griffiths' conventions check: $\det M=1$).
A: Use it to redo 2.28 quickly.

@2.55 | Wag-the-dog: oscillator ground state
H: Integrate $u''=(\xi^2-K)u$ with even initial conditions; watch the tail flip from $+\infty$ to $-\infty$ as $K$ crosses the eigenvalue.
S: Bisect on $K$ between a value that blows up positive and one that blows up negative.
S: Use the Shooter tool in this app.
A: $K=1.0000$, so $E_0=\hbar\omega/2$.

@2.56 | Wag-the-dog: excited oscillator states
H: Odd states need $u(0)=0$, $u'(0)=1$; even ones $u(0)=1$, $u'(0)=0$.
A: $K=3,5,7$ (i.e. $E=\tfrac32,\tfrac52,\tfrac72\hbar\omega$).

@2.57 | Wag-the-dog: infinite well
H: Dimensionless form $u''=-Ku$ on $[0,1]$ with $u(0)=0$, $u'(0)=1$; adjust $K$ until $u(1)=0$.
A: $K=n^2\pi^2$: 9.8696, 39.478, 88.826, 157.91.

@2.58 | Why metals hold together
H: (a) $N$ atoms each $E_1=\pi^2\hbar^2/2ma^2$. (b) $N$ electrons in a well of width $Na$, two per level (spin) — fill up from the bottom.
S: $E_{tot}=2\sum_{n=1}^{N/2}\frac{n^2\pi^2\hbar^2}{2m(Na)^2}\approx\frac{N\pi^2\hbar^2}{24ma^2}$ for large $N$ (use $\sum n^2\approx n^3/3$).
S: Difference per atom is the cohesive energy.
A: Metal energy ≈ $(1/12)$ of isolated atoms: cohesive energy per atom $\approx\frac{11}{12}\frac{\pi^2\hbar^2}{2ma^2}$ — several eV for $a\sim$ Å.

@2.59 | Bouncing ball (Airy functions)
H: Dimensionless form $-y''+zy=\epsilon y$ is Airy's equation shifted: $y=c\,\mathrm{Ai}(z-\epsilon)$ (drop $\mathrm{Bi}$, which blows up).
S: $a=(2m^2g/\hbar^2)^{1/3}$, $\epsilon=2E/(mg\,a^{-1})$... set from scaling.
S: Wall: $\mathrm{Ai}(-\epsilon)=0\Rightarrow\epsilon_n=-a_n$ (zeros of Ai: 2.338, 4.088, 5.521, …).
A: $E_n=\left(\frac{mg^2\hbar^2}{2}\right)^{1/3}|a_n|$.

@2.60 | Attractive 1/x² potential
H: (a) Try to build an energy from $m$, $\hbar$, $\alpha$: $\alpha$ already has units of energy×length², and so does $\hbar^2/m$.
S: (b)-(c) Solutions are modified Bessel functions $\sqrt x K_{ig}(\kappa x)$; scaling $x\to\lambda x$ maps a solution of energy $E$ to one of energy $E/\lambda^2$.
A: No ground state: spectrum unbounded below when $\beta$ is big enough ("fall to the center").

@2.61 | Matrix (finite-difference) eigenvalues
H: Build the $N\times N$ tridiagonal matrix with $2+v_j$ on the diagonal and $-1$ off-diagonal; diagonalize.
S: Energies are $\lambda\times$ eigenvalues, $\lambda=\hbar^2/2m(\Delta x)^2$.
S: Test with the infinite well: compare to $n^2\pi^2\hbar^2/2ma^2$.
A: Use this app's Matrix Solver; error shrinks like $(\Delta x)^2$.

@2.62 | Bumpy-bottomed well
H: Same matrix method as 2.61 with $V_j=500V_0\sin(\pi x_j/a)$, $N=100$.
A: Ground state is pushed to the edges of the well (away from the bump).

@2.63 | Thermal average energy
H: $\bar E=\frac1Z\sum E_ne^{-\beta E_n}=-\partial_\beta\ln Z$.
S: Oscillator: $Z=\sum e^{-\beta\hbar\omega(n+1/2)}$ is a geometric series.
S: Infinite well: replace the sum by an integral at high $T$.
A: Oscillator: $\bar E=\frac{\hbar\omega}2+\frac{\hbar\omega}{e^{\beta\hbar\omega}-1}\to k_BT$ at high $T$; well: $\bar E\to\frac12k_BT$.

@2.64 | Legendre's equation by power series
H: Substitute $\sum a_nx^n$ and match powers.
S: Recursion: $a_{n+2}=\frac{n(n+1)-\ell(\ell+1)}{(n+1)(n+2)}a_n$.
S: For large $n$, $a_{n+2}/a_n\to1$, so the series behaves like $\sum x^n$ and diverges at $x=1$.
A: $P_0=1$, $P_1=x$, $P_2=\tfrac12(3x^2-1)$, $P_3=\tfrac12(5x^3-3x)$ (normalized so $P_\ell(1)=1$).
`);
