QM.addHints(String.raw`
@10.1 | Rutherford scattering (classical)
H: Use conservation of energy and angular momentum; the orbit is a hyperbola. Then $D=\left|\frac{b}{\sin\theta}\frac{db}{d\theta}\right|$.
A: $b=\frac{q_1q_2}{8\pi\epsilon_0E}\cot\frac\theta2$; $D=\left(\frac{q_1q_2}{16\pi\epsilon_0E\sin^2(\theta/2)}\right)^2$.

@10.2 | Scattering wave functions in 1D and 2D
H: 1D: outgoing waves are $e^{\pm ikx}$. 2D: outgoing cylindrical waves fall off like $1/\sqrt r$.
A: 1D: $\psi\approx A[e^{ikx}+f(\pm)e^{ik|x|}]$; 2D: $\psi\approx A\left[e^{ikx}+f(\theta)\frac{e^{ikr}}{\sqrt r}\right]$.

@10.3 | Matching partial waves
H: Multiply by $P_{\ell'}(\cos\theta)$ and integrate; orthogonality isolates each $\ell$.

@10.4 | Delta-function shell (low energy)
H: Only $\ell=0$: inside $u=A\sin kr$, outside $u=B\sin(kr+\delta_0)$... or use the jump condition $u'(a^+)-u'(a^-)=\frac{2m\alpha}{\hbar^2}u(a)$ with $ka\ll1$.
S: Let $\beta=2m\alpha a/\hbar^2$.
A: $f=-\frac{a\beta}{1+\beta}$, $D=a^2\left(\frac{\beta}{1+\beta}\right)^2$, $\sigma=4\pi a^2\left(\frac{\beta}{1+\beta}\right)^2$.

@10.5 | 1D reflection from a well + wall
H: Inside $\psi=C\sin k'x$ (vanishing at the wall), outside $Ae^{ikx}+Be^{-ikx}$; match at $x=-a$.
S: $|B|=|A|$ since there's nowhere else for the wave to go; the phase is the 1D "phase shift".

@10.6 | Hard-sphere phase shifts
H: $u(a)=0$ for each $\ell$; outside $R=A[j_\ell(kr)-\tan\delta_\ell\,n_\ell(kr)]$ (check sign conventions).
A: $\tan\delta_\ell=\frac{j_\ell(ka)}{n_\ell(ka)}$.

@10.7 | Delta-shell S-wave phase shift
H: Inside $u=A\sin kr$, outside $u=B\sin(kr+\delta_0)$; continuity and derivative jump at $a$.
A: $\delta_0=-\cot^{-1}\left[\cot ka+\frac{ka}{\beta\sin^2ka}\right]$ with $\beta=2m\alpha a/\hbar^2$.

@10.8 | Green's function check
H: Apply $(\nabla^2+k^2)$ to $-\frac{e^{ikr}}{4\pi r}$; use $\nabla^2\frac1r=-4\pi\delta^3$ and the product rule.

@10.9 | Hydrogen ground state solves the integral equation
H: With $E<0$, $k=i\kappa$; Green's function becomes $-\frac{e^{-\kappa|\mathbf r-\mathbf r_0|}}{4\pi|\mathbf r-\mathbf r_0|}$. Do the angular integral first.

@10.10 | Soft sphere, Born, any energy
H: $f=-\frac{2m}{\hbar^2\kappa}\int_0^arV_0\sin(\kappa r)dr$, $\kappa=2k\sin(\theta/2)$.
A: $f=-\frac{2mV_0}{\hbar^2\kappa^3}(\sin\kappa a-\kappa a\cos\kappa a)\to-\frac{2mV_0a^3}{3\hbar^2}$ as $\kappa\to0$.

@10.11 | Yukawa Born integral
H: $\int_0^\infty e^{-\mu r}\sin(\kappa r)dr=\frac{\kappa}{\mu^2+\kappa^2}$.

@10.12 | Total cross-section for Yukawa (Born)
H: $f=-\frac{2m\beta}{\hbar^2(\mu^2+\kappa^2)}$; $\sigma=2\pi\int|f|^2\sin\theta\,d\theta$ with $\kappa^2=2k^2(1-\cos\theta)$.
A: $\sigma=\frac{16\pi m^2\beta^2}{\hbar^4\mu^2(\mu^2+8mE/\hbar^2)}$.

@10.13 | Delta shell in the Born approximation
H: $f=-\frac{2m}{\hbar^2\kappa}\int_0^\infty r\alpha\delta(r-a)\sin\kappa r\,dr=-\frac{2m\alpha a}{\hbar^2}\frac{\sin\kappa a}{\kappa}$.
A: Low energy: $f\approx-\frac{2m\alpha a^2}{\hbar^2}=-a\beta$, matching 10.4 for $\beta\ll1$.

@10.14 | Impulse approximation for Rutherford
H: Transverse impulse $I=\int F_\perp dt=\frac{q_1q_2}{4\pi\epsilon_0}\frac{2}{bv}$; $\theta\approx I/p$.
A: $b\approx\frac{q_1q_2}{4\pi\epsilon_0E\theta}$, matching $\cot(\theta/2)\approx2/\theta$ for small $\theta$.

@10.15 | Second Born for soft sphere
H: Second-order term: $\left(\frac{m}{2\pi\hbar^2}\right)^2\int\int\frac{V(r)V(r')}{|\mathbf r-\mathbf r'|}d^3rd^3r'$ at $k\to0$.
S: The double integral of $1/|\mathbf r-\mathbf r'|$ over a ball equals $\frac{32\pi^2a^5}{15}$.

@10.16 | 1D Green's function
H: Fourier transform: $G(x)=\frac1{2\pi}\int\frac{e^{isx}}{k^2-s^2}ds$; close the contour with the outgoing prescription.
A: $G(x)=-\frac{i}{2k}e^{ik|x|}$.

@10.17 | 1D Born approximation
H: For $x\to-\infty$, the reflected part is $-\frac{im}{\hbar^2k}e^{-ikx}\int e^{2ikx_0}V(x_0)dx_0$.
A: $R\approx\left(\frac m{\hbar^2k}\right)^2\left|\int e^{2ikx}V(x)dx\right|^2$.

@10.18 | 1D Born: delta and square well
H: Delta: $\int e^{2ikx}(-\alpha\delta(x))dx=-\alpha$. Square well: $\int_{-a}^a e^{2ikx}dx=\frac{\sin2ka}{k}$.
A: Delta: $T\approx1-\frac{m\alpha^2}{2\hbar^2E}$ — the first-order expansion of the exact $1/(1+m\alpha^2/2\hbar^2E)$.

@10.19 | Optical theorem
H: $f(0)=\frac1k\sum(2\ell+1)e^{i\delta_\ell}\sin\delta_\ell$ (since $P_\ell(1)=1$); compare $\mathrm{Im}f(0)$ with $\sigma=\frac{4\pi}{k^2}\sum(2\ell+1)\sin^2\delta_\ell$.

@10.20 | Gaussian potential (Born)
H: $f=-\frac{2m}{\hbar^2\kappa}\int_0^\infty rV_0e^{-r^2/a^2}\sin\kappa r\,dr=-\frac{\sqrt\pi mV_0a^3}{2\hbar^2}e^{-\kappa^2a^2/4}$.
A: $\sigma=\frac{\pi^2m^2V_0^2a^4}{2\hbar^4k^2}\left(1-e^{-2k^2a^2}\right)$.

@10.21 | Neutron diffraction
H: Born amplitude is a sum over nuclei: $f\propto\sum_ie^{i(\mathbf k-\mathbf k')\cdot\mathbf r_i}$, nonzero only when $\mathbf k-\mathbf k'$ is a reciprocal lattice vector.
A: Bragg condition $2d\sin(\theta/2)=n\lambda$.

@10.22 | 2D partial waves
H: Separate $\psi=R(r)e^{im\phi}$; radial equation is Bessel's. Asymptotically $J_m,Y_m\sim\sqrt{2/\pi kr}\cos(\ldots)$.
A: $f(\phi)=\sqrt{\frac{2}{\pi k}}e^{-i\pi/4}\sum_m e^{i\delta_m}\sin\delta_m e^{im\phi}$; $\sigma=\frac4k\sum\sin^2\delta_m$.

@10.23 | Identical-particle scattering
H: Symmetrize the spatial wave function: $f(\theta)\pm f(\pi-\theta)$.
A: $D=|f(\theta)\pm f(\pi-\theta)|^2$ (for spin-1/2 average singlet and triplet with weights 1/4, 3/4).
`);
