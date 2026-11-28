QM.addHints(String.raw`
@7.1 | Delta bump in the infinite well
H: $E_n^1=\langle\psi_n|H'|\psi_n\rangle=\alpha|\psi_n(a/2)|^2=\frac{2\alpha}a\sin^2\frac{n\pi}2$.
S: Even $n$ have a node at the center, so they don't feel the bump.
S: (b) $\psi_1^1=\sum_{m\ne1}\frac{\langle\psi_m|H'|\psi_1\rangle}{E_1-E_m}\psi_m$; only odd $m$ contribute.
A: $E_n^1=2\alpha/a$ (odd), 0 (even). $\psi_1^1=\frac{m\alpha a}{\pi^2\hbar^2}\left(\frac{\psi_3}{2}-\frac{\psi_5}{6}+\frac{\psi_7}{12}-\cdots\right)$.

@7.2 | Stiffer spring
H: Exact: $\omega\to\omega\sqrt{1+\epsilon}$; expand. Perturbation: $H'=\frac12\epsilon kx^2=\epsilon V$.
S: $\langle V\rangle=\frac12E_n$ (virial).
A: $E_n=(n+\tfrac12)\hbar\omega\left(1+\frac\epsilon2-\frac{\epsilon^2}8+\cdots\right)$; first order gives $\frac\epsilon2E_n$ ✓.

@7.3 | Two bosons with a contact interaction
H: Unperturbed: ground $\psi_1(x_1)\psi_1(x_2)$ ($2K$), first excited $\frac1{\sqrt2}[\psi_1\psi_2+\psi_2\psi_1]$ ($5K$). $H'$ only acts at $x_1=x_2$.
S: $E^1=-aV_0\int|\psi(x,x)|^2dx$.
A: Ground: $E^1=-\frac32V_0$. First excited: $E^1=-2V_0$.

@7.4 | General two-level system
H: Diagonalize the $2\times2$ matrix exactly (quadratic formula), then expand the square root in $\lambda$.
S: Compare with $E^1=V_{aa}$ and $E^2=\frac{|V_{ab}|^2}{E_a^0-E_b^0}$.
A: Expansion fails when $|V_{ab}|\gtrsim|E_a^0-E_b^0|$ — that's why near-degenerate states need degenerate theory.

@7.5 | Second-order correction for the delta bump
H: $E_n^2=\sum_{m\ne n}\frac{|V_{mn}|^2}{E_n^0-E_m^0}$, $V_{mn}=\frac{2\alpha}a\sin\frac{m\pi}2\sin\frac{n\pi}2$.
S: For odd $n$ the sum runs over odd $m\ne n$; use partial fractions $\frac1{n^2-m^2}$.
A: $E_n^2=-2m\left(\frac{\alpha}{\pi\hbar n}\right)^2$ for odd $n$; 0 for even $n$.

@7.6 | Oscillator in an electric field
H: $\langle n|x|n\rangle=0$. Second order uses $\langle n\pm1|x|n\rangle$ only.
S: $E^2=q^2\mathcal E^2\frac{\hbar}{2m\omega}\left[\frac{n+1}{-\hbar\omega}+\frac{n}{\hbar\omega}\right]$.
S: (b) Complete the square: $x'=x-q\mathcal E/m\omega^2$.
A: $E^2=-\frac{q^2\mathcal E^2}{2m\omega^2}$ — exact.

@7.7 | Step-bottomed well
H: Expand in infinite-well states; $\langle\psi_m|H'|\psi_1\rangle$ is an integral of $V_0\psi_m\psi_1$ over the half where $V=V_0$.
S: For the numerics use the Matrix Solver with $V_j=V_0$ on half of the grid.

@7.8 | Good states are orthogonal and diagonalize H'
H: Write $\alpha_\pm,\beta_\pm$ from 7.27 and compute directly using $W_{ab}=W_{ba}^*$.

@7.9 | Ring with a perturbation; degenerate pair
H: $\psi_n$ and $\psi_{-n}$ are degenerate; the $W$ matrix between them decides the good states.
S: For $H'=-V_0e^{-x^2/a^2}$ (with $a\ll L$), $W_{n,-n}$ involves the Fourier transform of the gaussian.
A: Good states are $\cos$ and $\sin$ combinations; first-order shifts are $W_{nn}\pm|W_{n,-n}|$.

@7.10 | First-order check of an exact solution
H: Expand the exact formula (7.21) to linear order in $\epsilon$ and compare term by term.

@7.11 | Delta bump in the cubical well
H: $E^1=a^3V_0|\psi(a/4,a/2,3a/4)|^2$; $\psi_{n_xn_yn_z}=(2/a)^{3/2}\sin\sin\sin$.
S: Ground: $8V_0\sin^2\frac\pi4\sin^2\frac\pi2\sin^2\frac{3\pi}4$.
S: First excited: the $W$ matrix is $8V_0f_if_j$ with $f_{112}=-\tfrac{\sqrt2}2$, $f_{121}=0$, $f_{211}=\tfrac{\sqrt2}2$.
A: Ground: $2V_0$. First excited: $0,0,8V_0$ (the $W$ matrix $8V_0ff^T$ has rank 1).

@7.12 | Three-state toy Hamiltonian
H: $H=V_0\begin{pmatrix}1-\epsilon&0&0\\0&1&\epsilon\\0&\epsilon&2\end{pmatrix}$: block-diagonal.
A: Exact: $V_0(1-\epsilon)$ and $\frac{V_0}2\left(3\pm\sqrt{1+4\epsilon^2}\right)\approx V_0(2+\epsilon^2),\ V_0(1-\epsilon^2)$. Note states 1 and 2 are degenerate at $\epsilon=0$ but $H'$ is already diagonal there.

@7.13 | n-fold degenerate perturbation theory
H: Plug $\psi^0=\sum\alpha_j\psi_j^0$ into the first-order equation and take inner products with each $\psi_i^0$.
A: You get $\sum_jW_{ij}\alpha_j=E^1\alpha_i$.

@7.14 | Fine-structure constant
H: $E_n=-\frac{m}{2\hbar^2}\left(\frac{e^2}{4\pi\epsilon_0}\right)^2\frac1{n^2}$; group into $\alpha=\frac{e^2}{4\pi\epsilon_0\hbar c}$.
A: $E_n=-\frac{\alpha^2mc^2}{2n^2}$; $\alpha\approx1/137.036$. (b) Nobody knows how — still an open question.

@7.15 | <1/r> from the virial theorem
H: $\langle V\rangle=2E_n$ and $V=-\frac{e^2}{4\pi\epsilon_0r}$.
A: $\langle1/r\rangle=\frac1{n^2a}$.

@7.16 | Checking <r^s> for ψ321
H: Use the 4.52 formula with $s=0,-1,-2,-3$ and compare to the general results.
A: $s=-7$: the integral diverges.

@7.17 | Relativistic correction to the oscillator
H: $E^1=-\frac{\langle p^4\rangle}{8m^3c^2}$; write $p$ in ladder operators.
S: $\langle n|(a_+-a_-)^4|n\rangle=6n^2+6n+3$.
A: $E^1_{rel}=-\frac{3(\hbar\omega)^2}{32mc^2}(2n^2+2n+1)$.

@7.18 | Hermiticity of p² and p⁴
H: Follow the hint; the boundary term at $r=0$ is $\propto r^2(fg'-gf')$, which vanishes for $\psi_{n00}$.
S: For $p^4$, the boundary term at the origin doesn't vanish because $\nabla^2(1/r)=-4\pi\delta^3(\mathbf r)$.

@7.19 | Commutators with L·S
H: Expand $\mathbf L\cdot\mathbf S=\sum L_iS_i$; use $[L_i,L_j]=i\hbar\epsilon_{ijk}L_k$ and $[L,S]=0$.
A: $[\mathbf L\cdot\mathbf S,\mathbf L]=i\hbar(\mathbf L\times\mathbf S)$, $[\mathbf L\cdot\mathbf S,\mathbf S]=i\hbar(\mathbf S\times\mathbf L)$, $[\mathbf L\cdot\mathbf S,\mathbf J]=0$, and it commutes with $L^2,S^2,J^2$.

@7.20 | Deriving the fine-structure formula
H: Add $E_r^1=-\frac{(E_n)^2}{2mc^2}\left[\frac{4n}{\ell+1/2}-3\right]$ and $E_{so}^1$; set $\ell=j\mp\frac12$.
A: $E_{fs}^1=\frac{(E_n)^2}{2mc^2}\left(3-\frac{4n}{j+1/2}\right)$.

@7.21 | Fine structure of H-alpha
H: Bohr: $1/\lambda=R(1/4-1/9)$. $n=2$ splits into $j=\frac12,\frac32$; $n=3$ into $j=\frac12,\frac32,\frac52$.
S: Compute each $E_{fs}$ and list transitions; dipole selection rule $\Delta j=0,\pm1$.
A: $\lambda\approx656$ nm, $\nu\approx4.57\times10^{14}$ Hz; 6 combinations, 5 allowed by $\Delta j$; spacings $\sim10^{-5}$ eV.

@7.22 | Expanding the Dirac formula
H: Let $\epsilon=\alpha^2$; expand $\sqrt{(j+\frac12)^2-\alpha^2}\approx(j+\frac12)-\frac{\alpha^2}{2(j+1/2)}$, then the outer square root.
A: Recover $E_{nj}=-\frac{13.6\text{ eV}}{n^2}\left[1+\frac{\alpha^2}{n^2}\left(\frac{n}{j+1/2}-\frac34\right)\right]$.

@7.23 | Internal field of hydrogen
H: Use the field seen by the electron from the orbiting proton: $B\sim\frac{\mu_0e}{4\pi mr^3}L$ with $r\sim a$, $L\sim\hbar$.
A: $B_{int}\sim10$ T; "weak" means $\ll10$ T, "strong" $\gg10$ T.

@7.24 | Weak-field Zeeman, n=2
H: $E=E_{2j}+g_J\mu_BB\,m_j$ with $g_J=1+\frac{j(j+1)-\ell(\ell+1)+3/4}{2j(j+1)}$.
A: $^2S_{1/2}$: $g=2$; $^2P_{1/2}$: $g=2/3$; $^2P_{3/2}$: $g=4/3$. Slopes $g_Jm_j$ (in units of $\mu_BB$).

@7.25 | Vector operators are proportional (Wigner–Eckart)
H: Both $V$ and $W$ have matrix elements = CG coefficient × reduced matrix element; the CG part is identical, so the ratio is constant.

@7.26 | Strong-field fine-structure formula
H: Compute $\langle\mathbf L\cdot\mathbf S\rangle=\hbar^2m_\ell m_s$ in $|n\ell m_\ell m_s\rangle$ and add the relativistic term.

@7.27 | Strong-field Zeeman, n=2
H: $E=-3.4\text{ eV}+E_{fs}+\mu_BB(m_\ell+2m_s)$.
A: Ignoring fine structure: values of $m_\ell+2m_s$ are $2,1,0,-1,-2$ with degeneracies $1,2,2,2,1$ (5 levels).

@7.28 | ℓ = 0 Zeeman
H: For $\ell=0$, $j=s$, so $g_J=2$; the "indeterminate" bracket should be interpreted as 1.
A: $E=E_n\left[1+\frac{\alpha^2}{n^2}\left(n-\frac34\right)\right]\pm\mu_BB$ for any field strength.

@7.29 | W matrix for n=2 Zeeman
H: Work in $|n\ell m_\ell m_s\rangle$; $H_Z$ is diagonal, $H_{fs}$ couples states with the same $m_j$.
A: Results in two $2\times2$ blocks plus four $1\times1$ — compare Table 7.2.

@7.30 | n=3 Zeeman in all regimes
H: Group the 18 states by $m_j$; diagonalize each block.
S: Check: small $B$ → weak-field formula; large $B$ → strong-field formula.

@7.31 | Angular average of (a·r̂)(b·r̂)
H: $\int\hat r_i\hat r_jd\Omega=\frac{4\pi}3\delta_{ij}$ by symmetry.
A: Hence $\langle3(\mathbf S_p\cdot\hat r)(\mathbf S_e\cdot\hat r)-\mathbf S_p\cdot\mathbf S_e\rangle=0$ for $\ell=0$.

@7.32 | Hyperfine splitting of exotic atoms
H: $\Delta E\propto\frac{g_N}{m_Nm_\ell}\cdot\frac{1}{a^3}$ with $a\propto1/\mu$. Scale from hydrogen's $5.88\times10^{-6}$ eV.
A: Muonic H: $\approx0.18$ eV; positronium: $\approx4.8\times10^{-4}$ eV; muonium: $\approx1.8\times10^{-5}$ eV.

@7.33 | Finite nuclear size
H: $H'=V_{shell}-V_{Coulomb}=\frac{e^2}{4\pi\epsilon_0}\left(\frac1r-\frac1b\right)$ for $r<b$, else 0.
S: Since $b\ll a$, set $e^{-2r/a}\approx1$: $E^1\approx\frac{4}{a^3}\frac{e^2}{4\pi\epsilon_0}\int_0^b\left(r-\frac{r^2}b\right)dr$.
A: $E^1\approx\frac23\frac{e^2}{4\pi\epsilon_0a}\left(\frac ba\right)^2\approx6\times10^{-9}$ eV for $b=10^{-15}$ m.

@7.34 | Alternative degenerate theory
H: Put the degenerate block of $H'$ into $\tilde H^0$; then nondegenerate theory applies to $\tilde H'$.

@7.35 | Applying 7.34 to a 3×3 example
H: $P_D=\mathrm{diag}(1,1,0)$; $\tilde H^0=H^0+P_DH'P_D$, $\tilde H'=H'-P_DH'P_D$ (only couples to the third state).
S: Get first- and second-order energies and compare to exact eigenvalues.

@7.36 | x²yz perturbation of the 3D oscillator
H: Ground: $\langle0|y|0\rangle=0$, so no shift. First excited ($|100\rangle,|010\rangle,|001\rangle$): only $|010\rangle\leftrightarrow|001\rangle$ couple.
S: $\langle010|x^2yz|001\rangle=\langle0|x^2|0\rangle\langle1|y|0\rangle\langle0|z|1\rangle=\left(\frac{\hbar}{2m\omega}\right)^2$.
A: Ground: 0. First excited: $0,\pm\lambda\left(\frac{\hbar}{2m\omega}\right)^2$.

@7.37 | Van der Waals interaction
H: Expand the Coulomb interaction to dipole order: $H'\approx-\frac{e^2x_1x_2}{2\pi\epsilon_0R^3}$. Normal modes $x_\pm=(x_1\pm x_2)/\sqrt2$ decouple it.
S: Exact energy: $\frac12\hbar(\omega_++\omega_-)$ with $\omega_\pm=\omega\sqrt{1\mp\frac{e^2}{2\pi\epsilon_0kR^3}}$; expand to second order.
A: $\Delta V\approx-\frac{\hbar}{8m^2\omega^3}\left(\frac{e^2}{2\pi\epsilon_0}\right)^2\frac1{R^6}$ — attractive, $1/R^6$.

@7.38 | Feynman–Hellmann theorem
H: Differentiate $E_n=\langle\psi_n|H|\psi_n\rangle$; terms with $\partial_\lambda\psi_n$ combine to $E_n\partial_\lambda\langle\psi_n|\psi_n\rangle=0$.
S: Applications: oscillator with $\lambda=\omega$, $\hbar$, or $m$ gives $\langle V\rangle$, $\langle T\rangle$.
A: $\langle T\rangle=\langle V\rangle=\frac12(n+\tfrac12)\hbar\omega$.

@7.39 | When W = 0 doesn't pick the good states
H: Exact eigenvalues: $a$ and $\frac{a+c}2\pm\sqrt{\left(\frac{a-c}2\right)^2+2V^2}$.
S: The degenerate pair splits only at second order; the good states are $(1,\pm1,0)/\sqrt2$.

@7.40 | Second-order degenerate theory
H: Project the second-order equation onto the degenerate subspace: an effective $2\times2$ matrix $W^{(2)}_{ij}=\sum_m\frac{\langle i|H'|m\rangle\langle m|H'|j\rangle}{E^0-E_m^0}$.

@7.41 | Ring with cos(2πx/L)
H: $H'$ connects $n\to n\pm1$ only. $\psi_n$ and $\psi_{-n}$ differ by $2n$, so $W=0$ at first order.
S: At second order, $n=\pm1$ couple via $n=0$: the degeneracy splits.

@7.42 | <1/r>, <1/r²> via Feynman–Hellmann
H: $\lambda=e$: $\partial H/\partial e$ gives $\langle1/r\rangle$. $\lambda=\ell$ (with $n=N+\ell+1$): gives $\langle1/r^2\rangle$.
A: $\langle1/r\rangle=\frac1{n^2a}$, $\langle1/r^2\rangle=\frac1{(\ell+1/2)n^3a^2}$.

@7.43 | Kramers' relation
H: Multiply the radial equation by $r^su'$ and by $r^{s-1}u$, integrate, and integrate by parts.

@7.44 | Using Kramers' relation
H: Plug in $s$ values recursively starting from $\langle r^0\rangle=1$.
A: $\langle r\rangle=\frac a2[3n^2-\ell(\ell+1)]$, $\langle r^2\rangle=\frac{n^2a^2}2[5n^2+1-3\ell(\ell+1)]$; with $\langle r^{-2}\rangle$ known, $\langle r^{-3}\rangle=\frac1{\ell(\ell+1/2)(\ell+1)n^3a^3}$.

@7.45 | Stark effect, n=1 and n=2
H: $z$ is odd: no first-order shift for $n=1$. For $n=2$ only $\langle200|z|210\rangle=-3a$ is nonzero.
A: $n=2$: shifts $\pm3ea\mathcal E$ for $\frac1{\sqrt2}(\psi_{200}\mp\psi_{210})$, and 0 for $\psi_{21\pm1}$.

@7.46 | Stark effect, n=3
H: $z$ conserves $m$ and changes $\ell$ by ±1. Block-diagonalize by $m$.
A: Shifts $0$ (×3), $\pm\frac92ea\mathcal E$ (×2 each), $\pm9ea\mathcal E$ (×1 each).

@7.47 | Hyperfine line of deuterium
H: Compare with hydrogen (21 cm): replace $g_p/m_p\to g_d/m_d$ and use $S_d=1$, so the splitting is between $F=3/2$ and $1/2$: $\Delta(\mathbf S_d\cdot\mathbf S_e)=\frac32\hbar^2$ (vs $\hbar^2$).
A: $\lambda\approx92$ cm.

@7.48 | Crystal-field splitting
H: Expand the point-charge potential to second order in $x,y,z$; first-order effect on $n=2$ states via $\langle x^2\rangle$, $\langle y^2\rangle$, $\langle z^2\rangle$.
S: Ground state shift involves $\langle r^2\rangle$ terms only.

@7.49 | Magnetic moment via Feynman–Hellmann
H: $\lambda=B_0$ in $H$ of 4.230; $\partial H/\partial B_0=-\mu_z$ including the diamagnetic piece.

@7.50 | Diamagnetic susceptibility
H: For a closed shell, linear term vanishes; the quadratic term gives $\Delta E=\frac{e^2B_0^2}{8m}\sum\langle x_i^2+y_i^2\rangle$.

@7.51 | Solving the first-order equation directly
H: (a) Try $\psi^1=(A+Br)z\,e^{-r/a}$; plug into $(H^0-E^0)\psi^1=-(H'-E^1)\psi^0$.
A: Second-order Stark shift of the ground state: $E^2=-\frac94(4\pi\epsilon_0)a^3\mathcal E^2$.

@7.52 | 2D oscillator in a magnetic field
H: Ground state $\psi_{00}$, first excited $\psi_{10},\psi_{01}$. Linear in $B$: $-\frac{qB_0}{2m}L_z$; diagonalize $L_z$ in the degenerate pair.
A: First excited shift: $\pm\frac{qB_0\hbar}{2m}$ (states $\psi_{10}\pm i\psi_{01}$).

@7.53 | Delta perturbation at x = pa
H: $E_n^1=\frac{2\alpha}a\sin^2(n\pi p)$. Small means $\alpha\ll aE_n$ — i.e. $\alpha\ll\hbar^2/ma$.
S: Second order: sum over $m\ne n$ of $\frac{(2\alpha/a)^2\sin^2(m\pi p)\sin^2(n\pi p)}{E_n-E_m}$.

@7.54 | First-order corrections to expectation values
H: Expand $\psi_n=\psi_n^0+\psi_n^1$; keep linear terms: $\langle\Omega\rangle\approx\langle\Omega\rangle^0+2\mathrm{Re}\langle\psi_n^0|\Omega|\psi_n^1\rangle$.

@7.55 | Crandall's puzzle
H: Combine a degenerate pair with a perturbation that's odd about the center; check which "rule of thumb" is violated (degeneracy, node counting, parity).

@7.56 | Helium: e-e repulsion as a perturbation
H: (a) Already done: $E^1=\frac54\cdot\frac{e^2}{4\pi\epsilon_0a}\approx34$ eV.
S: (b) Second-order corrections require excited-state sums — the series converges slowly.

@7.57 | k·p perturbation theory
H: $H^0=\frac{p^2}{2m}+V$, $H'=\frac{\hbar q}{m}p+\frac{\hbar^2q^2}{2m}$ acting on $u$.
A: $E_{nq}=E_{n0}+\frac{\hbar^2q^2}{2m}+\frac{\hbar^2q^2}{m^2}\sum_{m\ne n}\frac{|\langle m|p|n\rangle|^2}{E_{n0}-E_{m0}}$ — the effective mass.
`);
