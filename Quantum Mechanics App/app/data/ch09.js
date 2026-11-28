QM.addHints(String.raw`
@9.1 | WKB for the shelf well
H: Two vertical walls: $\int_0^ap(x)dx=n\pi\hbar$. Split the integral at $a/2$.
S: For $E>V_0$: $\frac a2\left[\sqrt{2mE}+\sqrt{2m(E-V_0)}\right]=n\pi\hbar$.
S: Let $K=2n\pi\hbar/a$; solve $\sqrt{2mE}=\frac{K^2+2mV_0}{2K}$.
A: $E_n=\frac{(K^2+2mV_0)^2}{8mK^2}\approx\frac{n^2\pi^2\hbar^2}{2ma^2}+\frac{V_0}2+\ldots$ (matches first-order perturbation theory for large $n$).

@9.2 | WKB from an ħ expansion
H: $\psi=e^{if/\hbar}$ gives $i\hbar f''-(f')^2+p^2=0$. Expand $f=f_0+\hbar f_1+\ldots$.
S: Order $\hbar^0$: $f_0'=\pm p$. Order $\hbar^1$: $if_0''=2f_0'f_1'\Rightarrow f_1=\frac i2\ln p$.
A: $\psi\approx\frac{C}{\sqrt p}e^{\pm\frac i\hbar\int p\,dx}$.

@9.3 | WKB tunneling through a square barrier
H: $\gamma=\frac1\hbar\int|p|dx=\frac{2a}\hbar\sqrt{2m(V_0-E)}$; $T\approx e^{-2\gamma}$.
S: Compare the exact result for large $\kappa a$: $\sinh^2(2\kappa a)\approx\frac14e^{4\kappa a}$.
A: Exact $\approx\frac{16E(V_0-E)}{V_0^2}e^{-4\kappa a}$ — same exponential; WKB misses the prefactor.

@9.4 | Alpha-decay lifetimes
H: Gamow: $\tau\approx\frac{2r_1}ve^{2\gamma}$, $\gamma\approx K_1\frac{Z}{\sqrt E}-K_2\sqrt{Zr_1}$. Get $E$ from mass differences ($E=\Delta mc^2$).
S: Use $Z$ of the daughter nucleus; $r_1=1.07\,A^{1/3}$ fm.
A: U-238: $\sim10^{9}$–$10^{10}$ yr (actual $4.5\times10^9$); Po-212: $\sim10^{-7}$ s (actual 0.3 μs). Exponential sensitivity makes order-of-magnitude agreement a success.

@9.5 | Zener tunneling
H: Treat the gap as a triangular barrier of height $E_g$ and width $E_g/(eE_0)$.
A: $T\approx\exp\left(-\frac{4\sqrt{2m}E_g^{3/2}}{3e\hbar E_0}\right)$.

@9.6 | Bouncing ball (exact)
H: $V=mgx$ for $x>0$; solution is $\mathrm{Ai}$ shifted (see 2.59). Energies from the zeros $a_n$ of Ai.
A: $E_n=|a_n|\left(\frac{mg^2\hbar^2}{2}\right)^{1/3}$; for macroscopic balls these are absurdly tiny spacings.

@9.7 | Bouncing ball (WKB)
H: One wall + one turning point: $\int_0^{x_2}p\,dx=(n-\frac14)\pi\hbar$.
S: $\int_0^{E/mg}\sqrt{2m(E-mgx)}dx=\frac23\frac{\sqrt{2m}}{mg}E^{3/2}$.
A: $E_n=\left[\frac98\pi^2\left(n-\frac14\right)^2\right]^{1/3}(mg^2\hbar^2)^{1/3}$; $n=1$: $1.842$ vs exact $1.856$ (in units of $(mg^2\hbar^2)^{1/3}$).

@9.8 | WKB for the oscillator
H: Two turning points: $\int p\,dx=(n-\frac12)\pi\hbar$; $\int_{-A}^A\sqrt{2m(E-\frac12m\omega^2x^2)}dx=\pi E/\omega$.
A: $E_n=(n-\frac12)\hbar\omega$, $n=1,2,\ldots$ — exact!

@9.9 | Validity of the linear approximation
H: $V(x_2+d)-V_{lin}(x_2+d)=\frac12m\omega^2d^2$; set it to $0.01V(x_2)$.
S: Compare $d$ to the width of the Airy patching region $\sim(\hbar^2/2mV')^{1/3}$.
A: $x_2=\sqrt{(2n+1)\hbar/m\omega}$, $d=0.1x_2$; the patch fits only for large $n$.

@9.10 | Connection formulas, downward slope
H: Mirror the derivation of 9.51: linearize $V$ near the turning point and use the asymptotic forms of Ai and Bi on each side.

@9.11 | Sloping-wall barrier
H: Use connection formulas at both turning points; relate $A,B$ (left) to $C,D$ (inside) to $F$ (right).
A: $T\approx\frac{e^{-2\gamma}}{(1+e^{-2\gamma}/4)^2}\approx e^{-2\gamma}$ for thick barriers.

@9.12 | WKB vs exact wave function
H: Away from turning points use $\frac{C}{\sqrt p}\sin(\ldots)$ and $\frac{D}{\sqrt{|p|}}e^{-\ldots}$; near them use Airy. Normalize numerically.
S: Use the Sandbox to plot both curves.

@9.13 | Power-law potentials
H: $\int_{-x_0}^{x_0}\sqrt{2m(E-\alpha|x|^\nu)}dx=(n-\frac12)\pi\hbar$; substitute $u=x/x_0$ and use the Beta function.
S: $\int_0^1\sqrt{1-u^\nu}du=\frac{\Gamma(1/\nu+1)\Gamma(3/2)}{\Gamma(1/\nu+3/2)}$.
A: For $\nu=2$ you recover $(n-\frac12)\hbar\omega$.

@9.14 | WKB for the sech² well
H: With $u=ax$: $\int\sqrt{2\,\mathrm{sech}^2u-(\kappa/a)^2}\,du=\pi(\sqrt2-\kappa/a)$.
S: Set $\hbar\pi(\sqrt2-\kappa/a)=(n-\frac12)\pi\hbar$ with $n=1$.
A: WKB: $E=-\left(\frac98-\frac1{\sqrt2}\right)\frac{\hbar^2a^2}{m}\approx-0.418\frac{\hbar^2a^2}{m}$ (exact $-0.5\frac{\hbar^2a^2}{m}$).

@9.15 | WKB in 3D (ℓ = 0)
H: Use $\int_0^{r_0}p\,dr=(n-\frac14)\pi\hbar$.
S: (a) Linear $V=\alpha r$: like the bouncing ball. (b) Power law: same Beta-function trick as 9.13.
A: (a) $E_n=\left[\frac32\pi\hbar\alpha(n-\frac14)\right]^{2/3}(2m)^{-1/3}$.

@9.16 | WKB for hydrogen
H: Two turning points of $V_{eff}=-\frac{e^2}{4\pi\epsilon_0r}+\frac{\hbar^2\ell(\ell+1)}{2mr^2}$; use the given integral.
A: $E_n\approx\frac{-13.6\text{ eV}}{\left[n-\frac12-\ell+\sqrt{\ell(\ell+1)}\right]^2}$ — Bohr when $\ell(\ell+1)\to(\ell+\frac12)^2$.

@9.17 | Symmetric double well
H: Connect through the central barrier; even/odd solutions give $\tan\theta=\pm2e^{\phi}$ with $\theta=\frac1\hbar\int_{x_1}^{x_2}p\,dx$, $\phi=\frac1\hbar\int_{-x_1}^{x_1}|p|dx$.
A: Splitting $\Delta E\approx\frac{\hbar\omega}{\pi}e^{-\phi}$ — tunneling splits each level.

@9.18 | Stark-effect tunneling
H: Model: deep well + field $-eEx$ outside forms a triangular barrier; $\gamma=\frac{4\sqrt{2m}}{3e\hbar E}|E_b|^{3/2}$.
A: For lab fields ($\sim10^7$ V/m), $e^{-2\gamma}$ is astronomically small — ionization is negligible.

@9.19 | Toppling beer can
H: Barrier height $\sim mg(\sqrt{R^2+h^2/4}-h/2)$, width $\sim$ cm; mass $\sim0.4$ kg. $\gamma\sim\frac{\sqrt{2mV}}{\hbar}\times$ width.
A: $\gamma\sim10^{30}$, so $\tau\sim10^{10^{30}}$ — effectively forever.

@9.20 | Above-barrier reflection
H: Continue the WKB phase into the complex plane: the reflection amplitude is controlled by the complex turning point $x_c$ where $E=V(x_c)$.
A: $R\approx e^{-\frac4\hbar\mathrm{Im}\int_0^{x_c}p\,dx}$.
`);
