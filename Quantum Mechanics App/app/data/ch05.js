QM.addHints(String.raw`
@5.1 | Center of mass separation
H: Invert $\mathbf r=\mathbf r_1-\mathbf r_2$, $\mathbf R=(m_1\mathbf r_1+m_2\mathbf r_2)/M$; use the chain rule for gradients.
S: $\nabla_1=\frac{\mu}{m_2}\nabla_R+\nabla_r$, $\nabla_2=\frac{\mu}{m_1}\nabla_R-\nabla_r$.
S: $\frac{\nabla_1^2}{m_1}+\frac{\nabla_2^2}{m_2}=\frac{\nabla_R^2}{M}+\frac{\nabla_r^2}{\mu}$ (cross terms cancel).
S: Separate $\psi=\psi_R(\mathbf R)\psi_r(\mathbf r)$.
A: CM moves as a free particle of mass $M$; relative motion is a one-body problem with reduced mass $\mu$.

@5.2 | Reduced-mass corrections
H: Energies scale with mass: $E\propto\mu$. Fractional error $\approx m/m_p$.
S: (b) $\Delta\lambda/\lambda\approx\frac{m}{m_p}-\frac{m}{m_d}$, with $\lambda\approx656$ nm.
S: (c) Positronium: $\mu=m/2$.
A: (a) $\approx0.054\%$; (b) $\Delta\lambda\approx0.18$ nm; (c) 6.8 eV.

@5.3 | Isotope splitting of HCl lines
H: $\nu\propto\sqrt{k/\mu}$; ratio of reduced masses for H-35Cl and H-37Cl.
S: $\Delta\nu/\nu=1-\sqrt{\mu_{35}/\mu_{37}}$.
A: $\approx7.5\times10^{-4}$.

@5.4 | Normalizing symmetrized states
H: Expand $|A|^2\int|\psi_a(1)\psi_b(2)\pm\psi_b(1)\psi_a(2)|^2$; cross terms vanish by orthogonality.
A: (a) $A=1/\sqrt2$; (b) $A=1/2$ (the state is $2A\psi_a\psi_a$).

@5.5 | Two particles in the infinite well
H: $H=-\frac{\hbar^2}{2m}(\partial_1^2+\partial_2^2)$; energies $K(n_1^2+n_2^2)$ with $K=\pi^2\hbar^2/2ma^2$.
S: List $(n_1,n_2)$ pairs by energy; then decide which combinations are allowed for each case.
A: Next two levels — distinguishable: $8K$ (1), $10K$ (2). Bosons: $8K$ (1), $10K$ (1). Fermions: $13K$ (1), $17K$ (1).

@5.6 | Exchange effect on <(x1−x2)²> in a well
H: $\langle(x_1-x_2)^2\rangle_\pm=\langle x^2\rangle_n+\langle x^2\rangle_l-2\langle x\rangle_n\langle x\rangle_l\mp2|\langle x\rangle_{nl}|^2$.
S: $\langle x\rangle_{nl}=\int x\psi_n\psi_l\,dx=-\frac{8anl}{\pi^2(n^2-l^2)^2}$ if $n+l$ odd, else 0.
S: Use 2.4 for $\langle x^2\rangle_n$.
A: Distinguishable: $a^2\left[\frac16-\frac{1}{2\pi^2}\left(\frac1{n^2}+\frac1{l^2}\right)\right]$; bosons subtract, fermions add $2|\langle x\rangle_{nl}|^2$.

@5.7 | Exchange in the oscillator
H: $\langle x\rangle_{01}=\sqrt{\hbar/2m\omega}$; $\langle x^2\rangle_0=\frac{\hbar}{2m\omega}$, $\langle x^2\rangle_1=\frac{3\hbar}{2m\omega}$.
S: Relative coordinate $x_1-x_2$: bosons symmetric (bunched), fermions antisymmetric (vanish at $x_1=x_2$).
A: $\langle(x_1-x_2)^2\rangle=\frac{2\hbar}{m\omega}$ (dist.), $\frac{\hbar}{m\omega}$ (bosons), $\frac{3\hbar}{m\omega}$ (fermions).

@5.8 | Three-particle (anti)symmetric states
H: Sum over all 6 permutations; fermions get the sign of the permutation → Slater determinant.
A: Fermions: $\frac1{\sqrt6}\det\begin{pmatrix}\psi_a(1)&\psi_b(1)&\psi_c(1)\\\psi_a(2)&\psi_b(2)&\psi_c(2)\\\psi_a(3)&\psi_b(3)&\psi_c(3)\end{pmatrix}$; bosons: same with all plus signs (the permanent).

@5.9 | Spin-1/2 particles in the well
H: Total state must be antisymmetric: symmetric space × singlet, or antisymmetric space × triplet.
S: $\psi_{11}$: symmetric only → singlet. $\psi_{12}$: both symmetric (×singlet) and antisymmetric (×triplet) combos.
A: $2K$ (1), $5K$ (4), $8K$ (1), $10K$ (4). For spin 1, combine with the 6 symmetric (S=2,0) and 3 antisymmetric (S=1) spin states.

@5.10 | No totally antisymmetric spin state for three spin-1/2
H: Antisymmetry under $1\leftrightarrow2$ forces coefficients of $\uparrow\uparrow\cdot$ and $\downarrow\downarrow\cdot$ to vanish; then apply $2\leftrightarrow3$.
S: With only two values per spin, some pair must agree, so antisymmetry kills that term.
A: (b) Ground state: two in $n=1$ (singlet), third in $n=2$: $E=6K$, degeneracy 2.

@5.11 | Laughlin wave function
H: Expand the product of differences for small $N$ and check symmetry under swapping two coordinates.
S: Each factor $(z_i-z_j)^q$ changes sign under exchange iff $q$ is odd.
A: Odd $q$: antisymmetric (fermions) ✓.

@5.12 | Symmetrizing many-electron solutions
H: The Hamiltonian is symmetric under any permutation, so every permuted $\psi$ is also a solution with the same $E$; sum them (with signs for fermions).
A: If $\psi$ is symmetric in two arguments, the antisymmetrized combination vanishes identically.

@5.13 | Doubly excited helium; He⁺ spectrum
H: Each $n=2$ electron (ignoring repulsion) has $E=Z^2(-13.6)/4=-13.6$ eV. Auger: one drops to He⁺ ground ($-54.4$ eV), the other is ejected.
A: (a) $\approx27.2$ eV. (b) $1/\lambda=4R\left(\frac1{n_f^2}-\frac1{n_i^2}\right)$.

@5.14 | Helium if electrons were bosons / distinguishable
H: Bosons: total state symmetric → (sym. space × triplet) or (antisym. space × singlet). Distinguishable: no restriction.
A: Bosons: ground state becomes a spin triplet; para/ortho roles swap. Distinguishable: all combinations allowed — each level has both singlet and triplet, with the same spatial energies.

@5.15 | Electron–electron repulsion in helium
H: Follow the hint: do the $\theta_2$ integral first; split $r_2<r_1$ and $r_2>r_1$.
S: The $\theta_2$ integral gives $\frac{1}{r_1r_2}(r_1+r_2-|r_1-r_2|)$.
S: (b) $\langle V_{ee}\rangle=\frac{e^2}{4\pi\epsilon_0}\cdot\frac5{4a}=\frac54\times27.2$ eV, using $\frac{e^2}{4\pi\epsilon_0a}=27.2$ eV ($a$ = ordinary Bohr radius).
A: $\langle1/|\mathbf r_1-\mathbf r_2|\rangle=\frac{5}{4a}$; $\langle V_{ee}\rangle\approx34$ eV, giving $E_0\approx-75$ eV (experiment $-79$).

@5.16 | Lithium ground state (no repulsion)
H: Two electrons in $\psi_{100}$ (singlet), one in $\psi_{200}$; energies scale as $Z^2/n^2$.
S: $E=9(-13.6)(1+1+\frac14)$ eV.
S: Antisymmetrize with a Slater determinant including spin.
A: $E\approx-275$ eV (ignoring repulsion); degeneracy 2.

@5.17 | Configurations up to neon (and beyond)
H: Fill $1s,2s,2p,3s,3p,4s,3d$ in order; apply Hund's rules for the term symbol.
S: For each element, count unpaired electrons → $S$; maximize $L$; $J=|L-S|$ (less than half full) or $L+S$ (more than half).

@5.18 | Hund's rules
H: (a) Excited helium: triplet (orthohelium) lies lower than singlet for the same configuration. (b) For carbon's $(2p)^2$ with $S=1$ (symmetric spin), the spatial part must be antisymmetric; $M_L=2$ requires both in $m=1$ — symmetric — so it's forbidden.
S: (c) Nitrogen $(2p)^3$: $S=3/2$ forces antisymmetric spatial → $L=0$.
A: Carbon: $^3P$; nitrogen: $^4S_{3/2}$.

@5.19 | Dysprosium ⁵I₈
H: Term symbol $^{2S+1}L_J$: $2S+1=5$, $I\leftrightarrow L=6$, $J=8$.
A: $S=2$, $L=6$, $J=8$. Configuration: [Xe]$4f^{10}6s^2$.

@5.20 | Average energy in a Fermi gas
H: $E_{tot}=\int_0^{k_F}\frac{\hbar^2k^2}{2m}\frac{Vk^2}{\pi^2}dk$ (with spin factor) and $N=\frac{Vk_F^3}{3\pi^2}$.
A: $E_{tot}/N=\frac35E_F$.

@5.21 | Fermi energy of copper
H: Electron density $n=\rho N_A/M$ (one free electron per atom), $E_F=\frac{\hbar^2}{2m}(3\pi^2n)^{2/3}$.
A: $n\approx8.5\times10^{28}$ m$^{-3}$, $E_F\approx7.0$ eV, $v\approx1.6\times10^6$ m/s (nonrelativistic), $T_F\approx8.2\times10^4$ K, $P\approx3.8\times10^{10}$ N/m².

@5.22 | Fermi temperature of helium-3
H: $n=\rho/m_{He3}$ with $m\approx3\times1.66\times10^{-27}$ kg; use the atom's mass in $E_F$.
A: $T_F\approx5$ K.

@5.23 | Bulk modulus of the electron gas
H: $P=\frac23\frac{E_{tot}}V\propto V^{-5/3}$, so $B=-V\frac{dP}{dV}=\frac53P$.
A: Copper: $B\approx6.4\times10^{10}$ N/m² (vs. 13.4 observed).

@5.24 | Wave function in the Dirac comb
H: In $0<x<a$, $\psi=A\sin kx+B\cos kx$; use the Bloch condition to relate to $-a<x<0$ and eliminate $A,B$.
S: (b) At band edges $\sin ka=0$; take the limit carefully (L'Hôpital).
A: At the top of a band $\psi$ vanishes at every delta spike — the potential has no effect.

@5.25 | Bottom of the first band
H: Solve $\cos z+\beta\frac{\sin z}z=1$ (i.e. $\cos qa=1$) for the smallest $z$, with $\beta=10$.
S: $E=\frac{\hbar^2z^2}{2ma^2}$ and $\frac{\hbar^2}{ma^2}=\frac{\alpha}{a\beta}=0.1$ eV.
A: $z\approx2.628$, $E\approx0.345$ eV.

@5.26 | Delta-function wells (attractive comb)
H: Positive energies: same equation with $\beta<0$. Negative energies: replace $k\to i\kappa$: $\cos(qa)=\cosh z+\beta\frac{\sinh z}{z}$ with $z=\kappa a$.
A: First band lies partly at negative energy; still $N$ states in each band.

@5.27 | Degeneracy of comb states
H: $q_j=2\pi j/Na$; $\cos(q_ja)$ takes each value twice ($\pm q$) except $\cos=\pm1$.
A: Exceptions: $\cos qa=1$ (always) and $\cos qa=-1$ (when $N$ is even) — nondegenerate.

@5.28 | Plot E vs q
H: Scan $E$, compute RHS $f(z)$; where $|f|\le1$ set $q=\arccos(f)/a$.
S: Use the Sandbox: plot $(\pm q,E)$ points.
A: Bands separated by gaps; gaps open at $qa=\pm\pi$.

@5.29 | Counting 3-particle states
H: Distinguishable: $3^3$. Bosons: multisets of size 3 from 3 states: $\binom{5}{3}$. Fermions: $\binom33$.
A: 27, 10, 1.

@5.30 | 2D Fermi energy
H: Area per state in $k$-space: $(\pi/l)^2$; quarter circle of radius $k_F$, factor 2 for spin.
S: $2\cdot\frac14\pi k_F^2\cdot\frac{A}{\pi^2}=N$.
A: $E_F=\frac{\pi\hbar^2\sigma}{m}$.

@5.31 | Cohesive energy in 3D
H: Isolated atoms: $N\cdot3\pi^2\hbar^2/2ma^2$ (cubic box of side $a$). Metal: $\frac35NE_F$ with $n=1/a^3$.
A: Per atom, in units of $\hbar^2/2ma^2$: isolated $3\pi^2\approx29.6$; metal $\frac35(3\pi^2)^{2/3}\approx5.7$. The difference is the (crude) cohesive energy.

@5.32 | Magnetization of an imbalanced gas
H: Fill each spin species separately: $E_\pm=\frac35N_\pm E_F^\pm$ with $E_F^\pm\propto N_\pm^{2/3}$.
S: Write $N_\pm=\frac N2(1\pm\delta)$ and expand in $\delta$.

@5.33 | Pauli paramagnetism
H: Minimize total energy (kinetic from 5.32 + Zeeman $\mp\mu_BB$) with respect to $M$.
A: $\chi=\mu_0\mu_B^2\frac{3n}{2E_F}$ (positive, small, temperature-independent).

@5.34 | Stoner criterion
H: Add $U N_+N_-/V$-type repulsion to the energy of 5.32; ask when $\delta\neq0$ lowers the energy.
A: Ferromagnetism when $U\cdot g(E_F)>1$ (in the problem's units).

@5.35 | White dwarf radius
H: $E_{elec}\propto\frac{\hbar^2}{m}\frac{(dN)^{5/3}}{R^2}$; gravitational $E_g=-\frac35\frac{GM^2}{R}$ with $M=Nm_p$. Minimize $E_{elec}+E_g$.
A: $R\propto N^{-1/3}$ (heavier white dwarfs are smaller); for a solar mass you should get $R\sim10^7$ m, roughly Earth-sized.

@5.36 | Ultra-relativistic electron gas
H: Replace $\hbar^2k^2/2m$ by $\hbar ck$: $E_{tot}\propto\hbar c(dN)^{4/3}/R$.
S: Both $E_{elec}$ and $E_g$ go like $1/R$: no stable minimum unless $N$ is small enough.
A: A critical nucleon number exists above which degeneracy pressure can't stop collapse — of order a solar mass (the real Chandrasekhar limit is 1.4 $M_\odot$).

@5.37 | Density of states
H: $G(E)=\frac{Na}{\pi}\frac{1}{|dE/dq|}$. For $\beta=0$: $E=\hbar^2q^2/2m$.
S: Near band edges $dE/dq\to0$: $G$ diverges (van Hove singularities).
A: $G_{free}=\frac{Na}{\pi\hbar}\sqrt{\frac m{2E}}$.

@5.38 | Harmonic chain → phonons
H: Fourier transform the displacements; the ladder operators decouple $H$ into independent oscillators.
A: $\omega_q=2\omega\left|\sin\frac{qa}2\right|$.

@5.39 | Periodic boundary conditions
H: $k_x=2\pi n_x/l_x$ with $n_x\in\mathbb Z$; each state occupies $(2\pi)^3/V$ in $k$-space and you use the whole sphere.
A: Same $E_F$ and $E_{tot}$ as with hard walls.
`);
