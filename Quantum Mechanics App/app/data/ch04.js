QM.addHints(String.raw`
@4.1 | 3D canonical commutators, Ehrenfest, uncertainty
H: Act on a test function $f(x,y,z)$; different coordinates commute because partial derivatives with respect to other variables don't touch them.
S: $[x,p_x]f=-i\hbar(x\partial_xf-\partial_x(xf))=i\hbar f$.
S: (b) Generalized Ehrenfest holds in 3D unchanged; use $[H,x]=-i\hbar p_x/m$ and $[H,p_x]=i\hbar\partial_xV$.
A: $\sigma_x\sigma_{p_x}\ge\hbar/2$ (and cyclic); no constraint on $\sigma_x\sigma_{p_y}$.

@4.2 | Particle in a cubical box
H: Separate $\psi=X(x)Y(y)Z(z)$; each factor is a 1D infinite-well state.
S: $E=\frac{\pi^2\hbar^2}{2ma^2}(n_x^2+n_y^2+n_z^2)$.
S: List sums of three squares in order and count permutations.
A: In units of $\pi^2\hbar^2/2ma^2$: $3(1),6(3),9(3),11(3),12(1),14(6)$. $E_{14}=27$: $(3,3,3)$ and permutations of $(5,1,1)$ — degeneracy 4, an "accidental" degeneracy not due to permutation symmetry alone.

@4.3 | Reverse-engineering V(r)
H: For $\ell=0$, $\nabla^2\psi=\psi''+\frac2r\psi'$. Plug in, then read off $E$ and $V$ by the boundary condition.
S: (a) $\nabla^2\psi=\left(\frac1{a^2}-\frac2{ar}\right)\psi$.
S: (b) $\nabla^2\psi=\left(-\frac6{a^2}+\frac{4r^2}{a^4}\right)\psi$.
A: (a) $E=-\frac{\hbar^2}{2ma^2}$, $V=-\frac{\hbar^2}{mar}$ (Coulomb). (b) $E=\frac{3\hbar^2}{ma^2}$, $V=\frac{2\hbar^2r^2}{ma^4}$ (oscillator).

@4.4 | Constructing Y_0^0 and Y_2^1
H: $P_0=1$; $P_2^1(x)=3x\sqrt{1-x^2}$ from the derivative formula. Plug into the normalization formula.
A: $Y_0^0=\frac1{\sqrt{4\pi}}$; $Y_2^1=-\sqrt{\frac{15}{8\pi}}\sin\theta\cos\theta e^{i\phi}$. Orthogonality is automatic from the $\phi$ integral.

@4.5 | The unacceptable second solution
H: Differentiate $\ln\tan(\theta/2)$: $\frac{d}{d\theta}=\frac1{\sin\theta}$.
S: Then $\sin\theta\frac{d\Theta}{d\theta}=A$ is constant, so the $\ell=m=0$ equation is satisfied.
A: It blows up at $\theta=0$ and $\pi$ (the z axis).

@4.6 | Y_ℓ^{-m} = (-1)^m (Y_ℓ^m)*
H: Use $P_\ell^{-m}=(-1)^m\frac{(\ell-m)!}{(\ell+m)!}P_\ell^m$ (footnote 5) and the normalization factor; the $e^{-im\phi}$ is the conjugate of $e^{im\phi}$.

@4.7 | Y_3^0 and Y_3^2
H: $P_3=\frac12(5x^3-3x)$; $P_3^2=(1-x^2)\frac{d^2P_3}{dx^2}$ (up to sign convention) $=15x(1-x^2)$.
A: $Y_3^0=\sqrt{\frac7{16\pi}}(5\cos^3\theta-3\cos\theta)$; $Y_3^2=\sqrt{\frac{105}{32\pi}}\sin^2\theta\cos\theta e^{2i\phi}$.

@4.8 | Orthonormality of Legendre polynomials
H: Rodrigues: $P_\ell=\frac1{2^\ell\ell!}\frac{d^\ell}{dx^\ell}(x^2-1)^\ell$. Integrate by parts $\ell$ times; boundary terms vanish since $(x^2-1)^\ell$ has zeros of order $\ell$ at $\pm1$.
S: For $\ell'<\ell$ you end up differentiating a degree-$\ell'$ polynomial $\ell$ times → 0.
S: For $\ell'=\ell$: $\int_{-1}^1(1-x^2)^\ell dx=\frac{2^{2\ell+1}(\ell!)^2}{(2\ell+1)!}$.
A: $\int P_\ell P_{\ell'}dx=\frac2{2\ell+1}\delta_{\ell\ell'}$.

@4.9 | Spherical Neumann functions
H: Apply $\left(-\frac1x\frac d{dx}\right)^\ell\frac{\cos x}{x}$ with the sign in Eq. 4.46.
A: $n_1=-\frac{\cos x}{x^2}-\frac{\sin x}x$, $n_2=-\left(\frac3{x^3}-\frac1x\right)\cos x-\frac3{x^2}\sin x$. Small $x$: $n_1\approx-1/x^2$, $n_2\approx-3/x^3$.

@4.10 | Infinite spherical well, ℓ=1
H: $j_1(x)=\frac{\sin x}{x^2}-\frac{\cos x}x$; zero when $\tan x=x$.
S: Plot $\tan x$ and $x$: intersections approach $x\approx(N+\tfrac12)\pi$ from below.
A: $E_{N1}\approx\frac{\pi^2\hbar^2}{2ma^2}(N+\tfrac12)^2$ for large $N$.

@4.11 | Finite spherical well: ground state
H: With $u=rR$ the $\ell=0$ radial equation is the 1D equation with $u(0)=0$ — like the odd states of the 1D finite well.
S: Inside $u=A\sin lr$, outside $u=Be^{-\kappa r}$.
S: Matching gives $-\cot(la)=\kappa/l$; need $z_0=\frac a\hbar\sqrt{2mV_0}>\pi/2$.
A: No bound state if $V_0a^2<\pi^2\hbar^2/8m$.

@4.12 | Hydrogen R_30, R_31, R_32
H: Use the recursion $c_{j+1}=\frac{2(j+\ell+1-n)}{(j+1)(j+2\ell+2)}c_j$ with $\rho=r/na$ ($n=3$), $R=\rho^\ell e^{-\rho}v(\rho)/r\cdot r$ etc.
A: $R_{30}\propto\left(1-\frac{2r}{3a}+\frac{2r^2}{27a^2}\right)e^{-r/3a}$, $R_{31}\propto r\left(1-\frac r{6a}\right)e^{-r/3a}$, $R_{32}\propto r^2e^{-r/3a}$.

@4.13 | Normalizing n=2 hydrogen states
H: $\int_0^\infty R^2r^2dr=1$; use $\int_0^\infty r^ne^{-r/a}dr=n!a^{n+1}$.
A: $R_{20}=\frac1{\sqrt2}a^{-3/2}\left(1-\frac r{2a}\right)e^{-r/2a}$; $R_{21}=\frac1{\sqrt{24}}a^{-3/2}\frac rae^{-r/2a}$; multiply by $Y_\ell^m$.

@4.14 | Laguerre polynomials
H: Apply the Rodrigues-type formula; then get $v(\rho)$ for $n=5,\ell=2$ two ways.
S: Recursion with $n=5,\ell=2$: $c_1=-\frac23c_0$, $c_2=\frac2{21}c_0$, $c_3=0$.
A: $v(\rho)=c_0\left(1-\frac{2\rho}3+\frac{2\rho^2}{21}\right)$.

@4.15 | <r>, <r²>, <x²> in hydrogen
H: $\psi_{100}=\frac{1}{\sqrt{\pi a^3}}e^{-r/a}$; use $\int r^ne^{-2r/a}dr=n!(a/2)^{n+1}$.
S: By symmetry $\langle x^2\rangle=\langle r^2\rangle/3$.
S: (c) For $\psi_{211}$: $\langle r^2\rangle=30a^2$ and $\langle\sin^2\theta\cos^2\phi\rangle=2/5$.
A: $\langle r\rangle=\frac32a$, $\langle r^2\rangle=3a^2$, $\langle x\rangle=0$, $\langle x^2\rangle=a^2$; (c) $\langle x^2\rangle=12a^2$.

@4.16 | Most probable r
H: Radial probability density is $P(r)=4\pi r^2|\psi|^2\propto r^2e^{-2r/a}$; maximize.
A: $r=a$.

@4.17 | <z H z> in the ground state
H: Use the hint: $[z,[H,z]]=\hbar^2/m$ (from $[H,z]=-i\hbar p_z/m$). Expand the double commutator.
S: $\langle[z,[H,z]]\rangle=2\langle zHz\rangle-2E_1\langle z^2\rangle$ (since $H\psi=E_1\psi$).
S: $\langle z^2\rangle=a^2$, $E_1=-\hbar^2/2ma^2$.
A: $\langle zHz\rangle=\frac{\hbar^2}{2m}+E_1a^2=0$.

@4.18 | Superposition of m=±1, n=2
H: Both terms share $E_2$, so time dependence is an overall phase. Combine $Y_1^1+Y_1^{-1}\propto\sin\theta\sin\phi$.
S: $\langle V\rangle=-\frac{e^2}{4\pi\epsilon_0}\langle\frac1r\rangle$ with $\langle1/r\rangle=\frac1{n^2a}$.
A: $\Psi=-\frac{i}{\sqrt{2}}\ldots R_{21}\sqrt{\frac3{2\pi}}\sin\theta\sin\phi\,e^{-iE_2t/\hbar}$ (a $2p_y$ orbital); $\langle V\rangle=2E_2=-6.8$ eV, time independent.

@4.19 | Hydrogenic atoms
H: Replace $e^2\to Ze^2$ everywhere in the derivation.
A: $E_n(Z)=Z^2E_n$, $E_1(Z)=-13.6Z^2$ eV, $a(Z)=a/Z$, $R(Z)=Z^2R$.

@4.20 | Gravitational "hydrogen atom"
H: $V=-GMm/r$: replace $\frac{e^2}{4\pi\epsilon_0}\to GMm$.
S: $a_g=\frac{\hbar^2}{GMm^2}$; $E_n=-\frac{G^2M^2m^3}{2\hbar^2n^2}$.
S: Circular orbit: $E=-GMm/2r_0$; equate and solve for $n$: $r_0=n^2a_g$.
A: $a_g\approx2.3\times10^{-138}$ m; $n\approx2.5\times10^{74}$; $\Delta E\approx2\times10^{-41}$ J, $\lambda\approx10^{16}$ m (~1 light-year).

@4.21 | Normalizing L± action
H: $\langle L_+f|L_+f\rangle=\langle f|L_-L_+f\rangle$ with $L_-L_+=L^2-L_z^2-\hbar L_z$.
A: $|A_\ell^m|^2=\hbar^2[\ell(\ell+1)-m(m+1)]$; at the top $A_\ell^\ell=0$ and at the bottom $B_\ell^{-\ell}=0$.

@4.22 | L_z commutators; [H,L]=0
H: $L_z=xp_y-yp_x$; use 4.10 and $[AB,C]=A[B,C]+[A,C]B$.
S: (c) $[L_z,x^2]=x[L_z,x]+[L_z,x]x=2i\hbar xy$, etc.; they cancel in $r^2$.
S: (d) $V(r)$ depends only on $r^2$; use (c) and cyclic permutations.
A: $[L_z,r^2]=[L_z,p^2]=0$.

@4.23 | Torque theorem
H: $d\langle\mathbf L\rangle/dt=\frac i\hbar\langle[H,\mathbf L]\rangle$; kinetic part commutes, potential part gives $\mathbf r\times(-\nabla V)$.
S: For $V(r)$, $\nabla V\parallel\mathbf r$, so the torque vanishes.

@4.24 | L± and L² in spherical coordinates
H: Use a test function; expand $L_+L_-f$ carefully keeping cross derivatives.
S: Then $L^2=L_+L_-+L_z^2-\hbar L_z$.

@4.25 | Y_ℓ^ℓ from L+ Y_ℓ^ℓ = 0
H: $L_+=\hbar e^{i\phi}(\partial_\theta+i\cot\theta\partial_\phi)$ with $Y\propto e^{i\ell\phi}\Theta$ gives $\Theta'=\ell\cot\theta\,\Theta$.
A: $Y_\ell^\ell\propto e^{i\ell\phi}\sin^\ell\theta$; e.g. $Y_3^3=-\sqrt{\frac{35}{64\pi}}\sin^3\theta e^{3i\phi}$.

@4.26 | Raising Y_2^1 to Y_2^2
H: Apply $L_+$ in spherical form to $Y_2^1$ and divide by $\hbar\sqrt{(2-1)(2+1+1)}=2\hbar$.
A: $Y_2^2=\sqrt{\frac{15}{32\pi}}\sin^2\theta e^{2i\phi}$.

@4.27 | Rigid rotor
H: Classical $E=L^2/2I$; quantum $L^2\to\hbar^2n(n+1)$.
S: Eigenfunctions are $Y_n^m(\theta,\phi)$; degeneracy $2n+1$.
A: Transitions $n\to n-1$ emit $\Delta E=\hbar^2n/I$: equally spaced lines in frequency.

@4.28 | Classical spinning electron
H: Solid sphere: $L=\frac25mr_c^2\omega=\hbar/2\Rightarrow v=\omega r_c=\frac{5\hbar}{4mr_c}$.
A: $v\approx5\times10^{10}$ m/s $\gg c$ — the model makes no sense.

@4.29 | Spin matrices obey angular momentum algebra
H: Multiply the $2\times2$ matrices explicitly; e.g. $\sigma_x\sigma_y=i\sigma_z$.
A: $\sigma_j\sigma_k=\delta_{jk}+i\epsilon_{jkl}\sigma_l$.

@4.30 | Spinor A(3i, 4)
H: $|A|^2(9+16)=1$. Use $\langle\sigma_x\rangle=2\mathrm{Re}(a^*b)$, $\langle\sigma_y\rangle=2\mathrm{Im}(a^*b)$, $\langle\sigma_z\rangle=|a|^2-|b|^2$.
S: Every $S_i^2=\hbar^2/4$, so $\sigma_{S_i}^2=\hbar^2/4-\langle S_i\rangle^2$.
A: $A=1/5$; $\langle S_x\rangle=0$, $\langle S_y\rangle=-\frac{12\hbar}{25}$, $\langle S_z\rangle=-\frac{7\hbar}{50}$; $\sigma_{S_x}=\frac\hbar2$, $\sigma_{S_y}=\frac{7\hbar}{50}$, $\sigma_{S_z}=\frac{12\hbar}{25}$.

@4.31 | General spinor expectation values
H: Same formulas as 4.30 with general $a,b$.
A: $\langle S_x^2\rangle=\langle S_y^2\rangle=\langle S_z^2\rangle=\hbar^2/4$, summing to $\frac34\hbar^2=\langle S^2\rangle$.

@4.32 | Eigenspinors of S_y
H: $S_y=\frac\hbar2\begin{pmatrix}0&-i\\i&0\end{pmatrix}$; characteristic equation $\lambda^2=\hbar^2/4$.
A: $\chi_\pm^{(y)}=\frac1{\sqrt2}(1,\pm i)^T$; $P_\pm=\frac12|a\mp ib|^2$; $S_y^2$ gives $\hbar^2/4$ with certainty.

@4.33 | Spin along an arbitrary direction
H: $S_r=\sin\theta\cos\phi S_x+\sin\theta\sin\phi S_y+\cos\theta S_z=\frac\hbar2\begin{pmatrix}\cos\theta&e^{-i\phi}\sin\theta\\e^{i\phi}\sin\theta&-\cos\theta\end{pmatrix}$.
S: Eigenvalues $\pm\hbar/2$; use half-angle identities for the eigenvectors.

@4.34 | Spin-1 matrices
H: Basis $|1\rangle,|0\rangle,|-1\rangle$; $S_\pm|s\,m\rangle=\hbar\sqrt{s(s+1)-m(m\pm1)}|s\,m\pm1\rangle$ gives $\sqrt2\hbar$ for every step.
A: $S_x=\frac\hbar{\sqrt2}\begin{pmatrix}0&1&0\\1&0&1\\0&1&0\end{pmatrix}$, $S_y=\frac\hbar{\sqrt2}\begin{pmatrix}0&-i&0\\i&0&-i\\0&i&0\end{pmatrix}$, $S_z=\hbar\,\mathrm{diag}(1,0,-1)$.

@4.35 | Larmor precession probabilities
H: Project $\chi(t)$ from Example 4.3 onto $\chi_+^{(x)}$, $\chi_+^{(y)}$, $\chi_+^{(z)}$.
A: $P_x^+=\frac12[1+\sin\alpha\cos(\gamma B_0t)]$, $P_y^+=\frac12[1-\sin\alpha\sin(\gamma B_0t)]$, $P_z^+=\cos^2(\alpha/2)$.

@4.36 | Oscillating field along z
H: $H=-\gamma B_0\cos(\omega t)S_z$ is diagonal, so each component just picks up a phase: $i\hbar\dot a=-\frac{\gamma B_0\hbar}2\cos(\omega t)a$.
S: Integrate: $a(t)=a(0)e^{i\frac{\gamma B_0}{2\omega}\sin\omega t}$; $b$ gets the opposite phase.
A: $P(-\hbar/2)=\sin^2\left(\frac{\gamma B_0}{2\omega}\sin\omega t\right)$; full flip requires $B_0\ge\pi\omega/\gamma$.

@4.37 | Lowering the triplet
H: $S_-=S_-^{(1)}+S_-^{(2)}$; each acts on its own particle: $S_-\uparrow=\hbar\downarrow$.
A: $S_-|1\,0\rangle=\sqrt2\hbar|1\,{-1}\rangle$; $S_\pm|0\,0\rangle=0$; $S^2$ eigenvalue $2\hbar^2$.

@4.38 | Quark spins
H: Add spins: $\frac12\otimes\frac12=1\oplus0$; then add another $\frac12$.
A: Baryons: $3/2$ or $1/2$. Mesons: 1 or 0.

@4.39 | Triplet/singlet via Clebsch–Gordan
H: Look at the $\frac12\times\frac12$ table: rows give the uncoupled states, columns the total.

@4.40 | Clebsch–Gordan practice
H: (a) Read the $2\times1$ table for $|3\,1\rangle$. (b) $\psi_{510}$ has $\ell=1$, $m=0$; combine with $m_s=-\frac12$ using the $1\times\frac12$ table.
A: (a) $m_2=2$: 1/15, $m_2=1$: 8/15, $m_2=0$: 6/15. (b) $J^2=\frac{15}4\hbar^2$ (2/3) or $\frac34\hbar^2$ (1/3).

@4.41 | [S², S_z^(1)]
H: $S^2=S^{(1)2}+S^{(2)2}+2\mathbf S^{(1)}\cdot\mathbf S^{(2)}$; only the dot product fails to commute with $S_z^{(1)}$.
A: $[S^2,\mathbf S^{(1)}]=2i\hbar(\mathbf S^{(1)}\times\mathbf S^{(2)})$.

@4.42 | Velocity with a vector potential
H: $[H,x]$ with $H=\frac1{2m}(\mathbf p-q\mathbf A)^2+q\varphi$; $\mathbf A$ commutes with $x$.
A: $d\langle\mathbf r\rangle/dt=\langle\mathbf p-q\mathbf A\rangle/m$ — the mechanical, not canonical, momentum.

@4.43 | Landau levels + z oscillator
H: $\mathbf B=\nabla\times\mathbf A=B_0\hat z$, $\mathbf E=-\nabla\varphi=-2Kz\hat z$. Expand $H$: you get a 2D oscillator-like part plus $L_z$ term plus a 1D oscillator in $z$.
S: Choose states with definite $L_z$; or use the gauge to map to a shifted oscillator.
A: $E=(n_1+\tfrac12)\hbar\omega_1+(n_2+\tfrac12)\hbar\omega_2$, $\omega_1=qB_0/m$, $\omega_2=\sqrt{2qK/m}$.

@4.44 | Aharonov–Bohm solution
H: Substitute the given $\Psi$ (a free solution times $e^{ig}$); the gradient of the phase cancels $q\mathbf A$.

@4.45 | Derivations for the Aharonov–Bohm section
H: Expand $(\mathbf p-q\mathbf A)^2$ in cylindrical coordinates on a ring of radius $b$ ($A_\phi=\Phi/2\pi b$).

@4.46 | 3D oscillator in Cartesian coordinates
H: Separate into three 1D oscillators.
S: $E=(n_x+n_y+n_z+\tfrac32)\hbar\omega$; count non-negative solutions of $n_x+n_y+n_z=n$.
A: $d(n)=\frac{(n+1)(n+2)}2$.

@4.47 | 3D oscillator in spherical coordinates
H: Peel off asymptotics: $u=r^{\ell+1}e^{-m\omega r^2/2\hbar}v$; only even powers survive in $v$.
S: The series terminates at $j_{max}$; $E=(2j_{max}+\ell+\tfrac32)\hbar\omega$.
A: $n=2j_{max}+\ell$; at fixed $n$, $\ell=n,n-2,\dots$, giving $(n+1)(n+2)/2$ states.

@4.48 | 3D virial theorem
H: Generalize 3.37 with $Q=\mathbf r\cdot\mathbf p$.
A: Hydrogen ($\mathbf r\cdot\nabla V=-V$): $\langle T\rangle=-E_n$, $\langle V\rangle=2E_n$. Oscillator: $\langle T\rangle=\langle V\rangle=E_n/2$.

@4.49 | 3D probability current
H: Compute $\nabla\cdot\mathbf J$ using the Schrödinger equation for $\Psi$ and $\Psi^*$, just like in 1D.
S: For $\psi_{211}$: only $J_\phi$ survives, $J_\phi=\frac{\hbar m}{\mu r\sin\theta}|\psi|^2$ with $m=1$.
A: Integrate $\mu\,\mathbf r\times\mathbf J$ weighted by mass to get $L_z=\hbar$.

@4.50 | Hydrogen ground state in momentum space
H: Polar axis along $\mathbf p$; do the angular integral first: $\int_{-1}^1e^{-ipr\cos\theta/\hbar}d(\cos\theta)=\frac{2\hbar}{pr}\sin\frac{pr}\hbar$.
S: Radial integral: $\int_0^\infty re^{-r/a}\sin(kr)dr=\frac{2k/a}{(k^2+1/a^2)^2}$.
A: $\langle p^2\rangle=\hbar^2/a^2$; $\langle T\rangle=\frac{\hbar^2}{2ma^2}=-E_1$.

@4.51 | Finite circular well (2D)
H: In 2D the radial equation involves Bessel functions $J_0$ (inside) and $K_0$ (outside).
S: For small $\kappa$, $K_0(\kappa r)\approx-\ln(\kappa r/2)-\gamma$; the log lets you always match.
A: There is always a bound state in 2D (binding energy $\sim e^{-c/V_0a^2}$, exponentially small).

@4.52 | ψ_321 explicitly
H: $R_{32}=\frac{4}{81\sqrt{30}}a^{-3/2}\left(\frac ra\right)^2e^{-r/3a}$, $Y_2^1=-\sqrt{\frac{15}{8\pi}}\sin\theta\cos\theta e^{i\phi}$.
S: $\langle r^s\rangle=\frac{\int r^{s+6}e^{-2r/3a}dr}{\int r^6e^{-2r/3a}dr}$.
A: $\psi_{321}=-\frac1{81\sqrt\pi\,a^{3/2}}\frac{r^2}{a^2}e^{-r/3a}\sin\theta\cos\theta e^{i\phi}$; $\langle r^s\rangle=\frac{(s+6)!}{720}\left(\frac{3a}2\right)^s$, finite for $s>-7$.

@4.53 | ψ_433
H: Use the $\ell=n-1$ formula (4.55) or table: $R_{43}\propto r^3e^{-r/4a}$, $Y_3^3\propto\sin^3\theta e^{3i\phi}$.
S: $\langle r\rangle=\frac{\int r^9e^{-r/2a}}{\int r^8e^{-r/2a}}=9\cdot2a$.
A: $\psi_{433}=-\frac{1}{6144\sqrt\pi}a^{-3/2}\left(\frac ra\right)^3e^{-r/4a}\sin^3\theta e^{3i\phi}$; $\langle r\rangle=18a$; $L_x^2+L_y^2=L^2-L_z^2=3\hbar^2$ with certainty.

@4.54 | Electron inside the nucleus
H: $P=\int_0^b4\pi r^2|\psi_{100}|^2dr$ with $\epsilon=2b/a$.
S: Exact: $P=1-\left(1+\epsilon+\frac{\epsilon^2}2\right)e^{-\epsilon}$.
S: Expand: the $\epsilon^0,\epsilon^1,\epsilon^2$ terms cancel, leaving $\epsilon^3/6$.
A: $P\approx\frac43(b/a)^3\approx9\times10^{-15}$ for $b=10^{-15}$ m.

@4.55 | Circular orbits ℓ = n−1
H: The recursion terminates immediately ($c_1=0$), so $R=N_nr^{n-1}e^{-r/na}$.
S: $N_n=\left(\frac2{na}\right)^{n+1/2}\frac1{\sqrt{(2n)!}}$.
A: $\langle r\rangle=n(n+\tfrac12)a$, $\langle r^2\rangle=n^2(n+\tfrac12)(n+1)a^2$, $\sigma_r=\langle r\rangle/\sqrt{2n+1}$.

@4.56 | Coincident spectral lines
H: Need $\frac1{n_f^2}-\frac1{n_i^2}=\frac1{n_f'^2}-\frac1{n_i'^2}$. A computer search over small integers finds many.
S: Use the Sandbox: loop over pairs, reduce the fraction, store in a map, report collisions.
A: e.g. $\{7,5\}$ and $\{35,7\}$: both give $24/1225$.

@4.57 | Uncertainty for x² and L_z
H: $[x^2,L_z]=-2i\hbar xy$, so $\sigma_{x^2}\sigma_{L_z}\ge\hbar|\langle xy\rangle|$.
S: In $\psi_{n\ell m}$, $\sigma_{L_z}=0$.
A: $\langle xy\rangle=0$ in any $\psi_{n\ell m}$.

@4.58 | Spinor A(1−2i, 2)
H: $|A|^2(5+4)=1$. Then project onto $\chi_\pm^{(z)},\chi_\pm^{(x)},\chi_\pm^{(y)}$.
A: $A=1/3$. $S_z$: $+$ 5/9, $-$ 4/9, $\langle S_z\rangle=\hbar/18$. $S_x$: $+$ 13/18, $-$ 5/18, $\langle S_x\rangle=2\hbar/9$. $S_y$: $+$ 17/18, $-$ 1/18, $\langle S_y\rangle=4\hbar/9$.

@4.59 | Singlet correlations
H: Choose $\mathbf a=\hat z$ and $\mathbf b$ in the $xz$ plane; $S_b^{(2)}=\cos\theta S_z^{(2)}+\sin\theta S_x^{(2)}$.
S: Apply to the singlet and take the inner product.
A: $\langle S_a^{(1)}S_b^{(2)}\rangle=-\frac{\hbar^2}4\cos\theta$.

@4.60 | CG coefficients for s1 = 1/2
H: Write $S^2=S^{(1)2}+S^{(2)2}+2S_z^{(1)}S_z^{(2)}+S_+^{(1)}S_-^{(2)}+S_-^{(1)}S_+^{(2)}$ and demand an eigenvector.
A: $A=\sqrt{\frac{s_2\pm m+1/2}{2s_2+1}}$, $B=\pm\sqrt{\frac{s_2\mp m+1/2}{2s_2+1}}$ for $s=s_2\pm\frac12$.

@4.61 | Spin-3/2 S_x
H: $S_+$ matrix elements: $\hbar\sqrt3$, $2\hbar$, $\hbar\sqrt3$.
A: $S_x=\frac\hbar2\begin{pmatrix}0&\sqrt3&0&0\\\sqrt3&0&2&0\\0&2&0&\sqrt3\\0&0&\sqrt3&0\end{pmatrix}$; eigenvalues $\pm\frac32\hbar,\pm\frac12\hbar$.

@4.62 | Spin matrices for arbitrary s
H: Generalize: $\langle m+1|S_+|m\rangle=\hbar\sqrt{s(s+1)-m(m+1)}$.
A: $b_j=\sqrt{(s+j)(s-j+1)}$.

@4.63 | Normalization of spherical harmonics
H: Apply $L_+$ (spherical form) to $K_\ell^me^{im\phi}P_\ell^m$ and use the given identity; compare with $\hbar\sqrt{\ell(\ell+1)-m(m+1)}Y_\ell^{m+1}$.
S: Recursion $K_\ell^{m+1}=-K_\ell^m/\sqrt{(\ell-m)(\ell+m+1)}$; solve and fix with $Y_\ell^\ell$ from 4.25.

@4.64 | Combined spin & orbital measurements
H: Read off directly: both terms have $\ell=1$. For $J^2$, re-expand in the $|j\,m_j\rangle$ basis using the $1\times\frac12$ CG table.
S: $m_j=\frac12$ for both terms.
A: $L^2=2\hbar^2$ (1); $L_z$: 0 (1/3), $\hbar$ (2/3); $S^2=\frac34\hbar^2$; $S_z$: $+$ 1/3, $-$ 2/3; $J^2=\frac{15}4\hbar^2$ (8/9), $\frac34\hbar^2$ (1/9); $J_z=\hbar/2$ (1); density $|R_{21}|^2/4\pi$ (spherical!).

@4.65 | Three spin-1/2 particles
H: Lower $|\uparrow\uparrow\uparrow\rangle$ repeatedly for the quartet; doublets must be orthogonal to the quartet state with the same $m$.
A: $|\tfrac32\tfrac12\rangle=\frac1{\sqrt3}(\uparrow\uparrow\downarrow+\uparrow\downarrow\uparrow+\downarrow\uparrow\uparrow)$; doublet 1: $\frac1{\sqrt2}(\uparrow\downarrow-\downarrow\uparrow)\uparrow$; doublet 2: $\frac1{\sqrt6}(2\uparrow\uparrow\downarrow-\uparrow\downarrow\uparrow-\downarrow\uparrow\uparrow)$.

@4.66 | Minimum uncertainty in S_x, S_y
H: With $a$ real, compute $\sigma_{S_x}^2=\frac{\hbar^2}4(1-4a^2(\mathrm{Re}\,b)^2)$, etc., and impose equality.

@4.67 | Magnetic frustration on a triangle
H: $S^2=\sum S_i^2+2\sum_{i<j}\mathbf S_i\cdot\mathbf S_j$, so $H=\frac J2\left(S^2-\frac94\hbar^2\right)$.
S: Total spin can be 3/2 or 1/2 (two doublets).
A: Ground state $S=1/2$: $E=-\frac34J\hbar^2$, fourfold degenerate.

@4.68 | Hydrogen in a box — numerically
H: Discretize $u(r)$ as in 2.61 with the effective potential including $\hbar^2\ell(\ell+1)/2mr^2$.
S: Use the Matrix Solver with the given $\beta$ and $N$.
A: Lowest eigenvalues should approximate $-1/n^2$ (in units of 13.6 eV) with $n\ge\ell+1$.

@4.69 | Wagging the dog for hydrogen
H: Use the dimensionless radial equation with $\rho_0=2n$ and scan $n$; watch the tail's sign flip.
A: $n=1,2,3$ ($\ell=0$); $2,3,4$ ($\ell=1$); $3,4,5$ ($\ell=2$).

@4.70 | Sequential spin measurements
H: Treat the two subgroups separately. For those measured along $z$ at $t_1$: they're definitely up. For those along $x$: the $t_2$ measurement along $x$ reproduces the $t_1$ result.
S: Use Bayes: P(first = up | second = up along x) for each subgroup.

@4.71 | Cartesian p orbitals
H: $x=r\sin\theta\cos\phi$, $\sin\theta e^{\pm i\phi}$ relates to $Y_1^{\pm1}$.
A: $2p_z=\psi_{210}$, $2p_x=\frac1{\sqrt2}(\psi_{21-1}-\psi_{211})$, $2p_y=\frac i{\sqrt2}(\psi_{211}+\psi_{21-1})$. Each $2p_i$ has $L_i=0$.

@4.72 | Hamiltonian in a uniform field
H: Check $\nabla\times(-\frac12\mathbf r\times\mathbf B_0)=\mathbf B_0$. Expand $(\mathbf p-q\mathbf A)^2$; $\mathbf p\cdot\mathbf A=\mathbf A\cdot\mathbf p$ here since $\nabla\cdot\mathbf A=0$.
S: $\mathbf A\cdot\mathbf p=-\frac12(\mathbf r\times\mathbf B_0)\cdot\mathbf p=-\frac12\mathbf B_0\cdot\mathbf L$.

@4.73 | Stern–Gerlach via Ehrenfest
H: Apply Eq. 3.73 twice to $z$: first $d\langle z\rangle/dt=\langle p_z\rangle/m$, then $d\langle p_z\rangle/dt=\langle-\partial_zH\rangle$.
A: $m\frac{d^2\langle z\rangle}{dt^2}=\gamma\alpha\langle S_z\rangle$.

@4.74 | Stern–Gerlach Schrödinger equation
H: Substitute the spinor and separate components; the $\alpha x$ coupling term is averaged out by fast precession.
S: Each component then sees a force $\pm\gamma\alpha\hbar/2$ and moves as a gaussian packet.

@4.75 | Time-dependent flux through a solenoid
H: Plug in: $\partial_t$ hits only $f(t)$; $H$ has the instantaneous $\Phi(t)$. Match term by term.

@4.76 | Classical view of the AB energy shift
H: (a) Faraday: emf $=-d\Phi/dt$; work $dW=q\,\mathcal E\,(\omega\,dt/2\pi)$. (b) Mechanical momentum $p-qA$ with $A=\Phi/2\pi b$.
A: $L_z^{mech}=\hbar n-q\Phi/2\pi$: not quantized in integer units.
`);
