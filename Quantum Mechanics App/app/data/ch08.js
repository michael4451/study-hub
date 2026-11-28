QM.addHints(String.raw`
@8.1 | Gaussian trial for |x| and x⁴
H: $\psi=(2b/\pi)^{1/4}e^{-bx^2}$: $\langle T\rangle=\frac{\hbar^2b}{2m}$, $\langle|x|\rangle=\frac{1}{\sqrt{2\pi b}}$, $\langle x^4\rangle=\frac{3}{16b^2}$.
S: Minimize $\langle H\rangle(b)$ with respect to $b$.
A: (a) $E\le\frac32\left(\frac{\alpha^2\hbar^2}{2\pi m}\right)^{1/3}$. (b) $E\le\frac34\left(\frac{3\alpha\hbar^4}{4m^2}\right)^{1/3}$.

@8.2 | Lorentzian trial for the oscillator
H: $\int\frac{dx}{(x^2+b^2)^2}=\frac{\pi}{2b^3}$; you need $\langle x^2\rangle$ and $\langle T\rangle$ too.
S: $\langle x^2\rangle=b^2$, $\langle T\rangle=\frac{\hbar^2}{4mb^2}$.
A: $E\le\frac{\hbar\omega}{\sqrt2}\approx0.707\hbar\omega$.

@8.3 | Triangle trial for the delta well
H: Normalize on $[-a,a]$: $A^2=\frac3{2a}$. $\langle T\rangle=\frac{\hbar^2}{2m}\int\psi'^2=\frac{3\hbar^2}{2ma^2}$; $\langle V\rangle=-\alpha A^2$.
A: Best $a=\frac{2\hbar^2}{m\alpha}$, $E\le-\frac{3m\alpha^2}{8\hbar^2}$ (exact $-\frac{m\alpha^2}{2\hbar^2}$).

@8.4 | Bound on the first excited state
H: If $\langle\psi|\psi_{gs}\rangle=0$, the expansion of $\psi$ starts at $n=2$, so $\langle H\rangle=\sum_{n\ge2}|c_n|^2E_n\ge E_2$.
S: (b) An odd trial function is automatically orthogonal to an even ground state.

@8.5 | Bouncing-ball bound
H: Trial $\psi=Axe^{-bx}$ (vanishes at the floor): $\langle T\rangle=\frac{\hbar^2b^2}{2m}$, $\langle x\rangle=\frac3{2b}$.
A: $E\le3\left(\frac9{16}\right)^{1/3}\left(\frac{mg^2\hbar^2}{2}\right)^{1/3}\approx2.476\left(\frac{mg^2\hbar^2}2\right)^{1/3}$ vs exact $2.338$.

@8.6 | Perturbation theory overestimates the ground state
H: $E^0+E^1=\langle\psi^0|H|\psi^0\rangle$ — that's a variational estimate with trial $\psi^0$.
S: Second-order term: numerator positive, denominator $E_{gs}^0-E_m^0<0$.

@8.7 | Helium ionization energy
H: He⁺ ground: $Z^2(-13.6)=-54.4$ eV.
A: $79.0-54.4=24.6$ eV.

@8.8 | H⁻ and Li⁺ with screening
H: Redo the helium calculation with nuclear charge $Z$ and trial charge $Z_{eff}$: $\langle H\rangle=\left[2Z_{eff}^2-4ZZ_{eff}+\frac54Z_{eff}\right]\times13.6$ eV; minimize.
A: $Z_{eff}=Z-\frac5{16}$, $E\le-2(Z-\frac5{16})^2\times13.6$ eV: H⁻: $-12.9$ eV (above $-13.6$, inconclusive); Li⁺: $-196.5$ eV.

@8.9 | Direct and exchange integrals for H₂⁺
H: Use confocal elliptic coordinates, or polar coordinates centered on one proton with $|\mathbf r-\mathbf R|$ expanded via the law of cosines.
A: $D=\frac aR-\left(1+\frac aR\right)e^{-2R/a}$, $X=\left(1+\frac Ra\right)e^{-R/a}$.

@8.10 | Antibonding orbital
H: With the minus sign, the normalization becomes $1/[2(1-I)]$ and the $X$ term flips sign; rebuild $F(x)$ from Eq. 8.52 with those two changes.
S: Plot it: no minimum below $-1$.

@8.11 | Vibrations of H₂⁺
H: Expand $F(x)$ near its minimum; $\frac12k(R-R_0)^2$ with $k=\frac{d^2E}{dR^2}$; reduced mass of two protons $m_p/2$.
A: $\frac12\hbar\omega\approx0.04$–0.1 eV, well below the 1.8 eV binding: several vibrational levels exist.

@8.12 | Heitler–London vs molecular orbitals
H: Expand $\psi_+(r_1)\psi_-(r_2)-\psi_-(r_1)\psi_+(r_2)$ with $\psi_\pm=\psi_0(r)\pm\psi_0(r')$.

@8.13 | Electron–proton energy for H₂
H: Four Coulomb terms; reduce each to $D$, $X$, $I$ integrals by symmetry.

@8.14 | Two-body integrals for H₂
H: Follow the hint: the $r_1$ integral gives the potential of a hydrogenic charge cloud: $\phi(r_2)=\frac a{r_2}\left[1-\left(1+\frac{r_2}a\right)e^{-2r_2/a}\right]$.

@8.15 | Singlet vs triplet energies in H₂
H: Plot $\langle T\rangle$, $\langle V_{ep}\rangle$, $\langle V_{ee}\rangle$ vs $R/a$ (use the Plotter).
A: Triplet has lower potential energy but much higher kinetic energy.

@8.16 | Polynomial trials in the infinite well
H: (a) Same as 2.9. (b) Use Beta-function integrals $\int_0^a[x(a-x)]^qdx=a^{2q+1}B(q+1,q+1)$.
A: (a) $5\hbar^2/ma^2\approx1.013E_1$. (b) $p=\frac{1+\sqrt6}2$, $E\le\frac{(5+2\sqrt6)\hbar^2}{2ma^2}$ (vs $\pi^2\approx9.870$; $5+2\sqrt6\approx9.899$).

@8.17 | Cosine trial for the oscillator
H: No kink correction needed: $\psi$ is continuous, and $\langle T\rangle=\frac{\hbar^2}{2m}\int\psi'^2$ handles a kink in $\psi$ automatically.
S: $\langle T\rangle=\frac{\pi^2\hbar^2}{2ma^2}$, $\langle x^2\rangle=a^2\left(\frac1{12}-\frac1{2\pi^2}\right)$.
A: $E\le\hbar\omega\sqrt{\frac{\pi^2-6}{12}}\approx0.568\hbar\omega$.

@8.18 | Generalized Lorentzian trial
H: Beta-function integrals $\int\frac{x^{2k}dx}{(x^2+b^2)^{2n}}$.
A: Ground bound $\to\frac12\hbar\omega$ as $n\to\infty$ (the trial approaches a gaussian).

@8.19 | Gaussian trial for hydrogen
H: $\langle T\rangle=\frac{3\hbar^2b}{2m}$, $\langle1/r\rangle=2\sqrt{\frac{2b}\pi}$.
A: $E\le-\frac8{3\pi}(13.6\text{ eV})\approx-11.5$ eV.

@8.20 | First excited state of hydrogen
H: Trial $\psi=Are^{-br^2}\cos\theta$ ($\ell=1$, orthogonal to the ground state). $\langle T\rangle=\frac{5\hbar^2b}{2m}$, $\langle1/r\rangle=\frac{4\sqrt{2b}}{3\sqrt\pi}$.
A: $E\le-\frac{16}{45\pi}(27.2\text{ eV})\approx-3.08$ eV (exact $-3.40$ eV).

@8.21 | Yukawa "hydrogen"
H: Trial $\psi=\frac{1}{\sqrt{\pi b^3}}e^{-r/b}$; $\langle e^{-\mu r}/r\rangle=\frac{1}{b(1+\mu b/2)^2}$.
S: Minimize over $b$, expanding to second order in $\mu a$.
A: Binding energy $\approx13.6\text{ eV}\left[1-2\mu a+\ldots\right]$ — complete the $(\mu a)^2$ term yourself.

@8.22 | Two-level system: exact vs approximate
H: Exact eigenvalues: $\frac{E_a+E_b}2\pm\sqrt{\left(\frac{E_b-E_a}2\right)^2+h^2}$.
S: Compare to second-order perturbation theory and to a variational trial $\cos\phi\,\psi_a+\sin\phi\,\psi_b$ (which gives the exact answer).

@8.23 | Electron in a tilted field
H: Apply 8.22 with $E_{a,b}=\mp\frac{e\hbar B_z}{2m}$, $h=\frac{e\hbar B_x}{2m}$.
A: Exact: $\pm\frac{e\hbar}{2m}\sqrt{B_x^2+B_z^2}$ — field magnitude, as expected.

@8.24 | Rubber-band helium
H: Change variables to $\mathbf u=(\mathbf r_1+\mathbf r_2)/\sqrt2$, $\mathbf v=(\mathbf r_1-\mathbf r_2)/\sqrt2$: two independent 3D oscillators with frequencies $\omega$ and $\omega\sqrt{1-4\lambda}$.
A: $E_{gs}=\frac32\hbar\omega(1+\sqrt{1-4\lambda})$.

@8.25 | Chandrasekhar's H⁻ trial
H: Two shielding constants; compute $\langle H\rangle(Z_1,Z_2)$ and minimize numerically.
A: Best bound $<-13.6$ eV, proving H⁻ is bound.

@8.26 | Muon-catalyzed fusion
H: Replace the electron with a muon: $a\to a\,m_e/m_\mu\approx a/207$; the H₂⁺-like ion shrinks by 207.
A: Inter-nuclear spacing $\sim2.5\times10^{-13}$ m.

@8.27 | Quantum dot (cross)
H: Trial: a product of cosines in the central square, matched to decaying exponentials in the arms. Show $\langle H\rangle$ falls below the arm threshold $\frac{\pi^2\hbar^2}{8ma^2}$ (the lowest energy that can propagate down an arm of width $2a$).
S: Minimize over the decay constant.

@8.28 | Yukawa potential and the deuteron
H: Trial $\psi=\frac{1}{\sqrt{\pi b^3}}e^{-r/b}$: $\langle T\rangle=\frac{\hbar^2}{2\mu b^2}$ and $\langle V\rangle=-\frac{4r_0V_0}{b}\frac{1}{(2+b/r_0)^2}$ — derive it from $\int_0^\infty re^{-(2/b+1/r_0)r}dr$, then minimize.
S: Use realistic $r_0=1.4$ fm, $V_0=52$ MeV, reduced mass $m_p/2$.
A: You should find $\langle H\rangle<0$: the theory accounts for a bound deuteron.

@8.29 | Existence of bound states
H: (a) Use $\psi_1$ as a trial function for $H_2$: $\langle H_2\rangle=E_1+\langle\psi_1|V_2-V_1|\psi_1\rangle\le E_1<0$.
S: (b) In 1D any well is deeper than some tiny square well, which always has a bound state.

@8.30 | Linear variational method (Rayleigh–Ritz)
H: Minimizing $\langle H\rangle$ over $c_n$ leads to the generalized eigenvalue problem $\mathsf Hc=E\mathsf Sc$ with $S_{mn}=\langle\phi_m|\phi_n\rangle$.
S: Use the Matrix Solver; increase $N$ and watch the lowest eigenvalue converge from above.
`);
