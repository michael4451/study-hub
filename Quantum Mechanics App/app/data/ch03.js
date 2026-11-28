QM.addHints(String.raw`
@3.1 | L² is a vector space; the inner product
H: Closure under addition is the key: use the Schwarz inequality $|\langle f|g\rangle|^2\le\langle f|f\rangle\langle g|g\rangle$ to bound $\int|f+g|^2$.
S: $\int|f+g|^2=\int|f|^2+\int|g|^2+2\mathrm{Re}\int f^*g\le(\|f\|+\|g\|)^2$.
S: Normalized functions: is $0$ in the set? Is the sum of two normalized functions normalized?
S: (b) Check linearity in the second slot, conjugate symmetry, and positivity.
A: $L^2$ is a vector space; normalized functions are not (no zero vector, not closed under addition).

@3.2 | Which powers of x are in Hilbert space?
H: $\int_0^1x^{2\nu}dx$ converges iff $2\nu>-1$.
S: Then test $x^{1/2}$, $x\cdot x^{1/2}$, and $\frac{d}{dx}x^{1/2}=\frac12x^{-1/2}$.
A: $\nu>-1/2$. For $\nu=1/2$: $f$ and $xf$ are in; $f'$ is not (log divergence).

@3.3 | Two definitions of hermitian are equivalent
H: Expand $\langle h|Qh\rangle=\langle Qh|h\rangle$ with $h=f+g$ and then $h=f+ig$.
S: The first gives $\langle f|Qg\rangle+\langle g|Qf\rangle=\langle Qf|g\rangle+\langle Qg|f\rangle$.
S: The second gives the same with a relative minus sign (factors of $i$).
S: Add/subtract to isolate $\langle f|Qg\rangle=\langle Qf|g\rangle$.

@3.4 | Sums, multiples, products of hermitian operators
H: Use $\langle f|Qg\rangle=\langle Qf|g\rangle$ and pull constants out: $\langle\alpha Qf|g\rangle=\alpha^*\langle Qf|g\rangle$.
S: Product: $\langle f|QRg\rangle=\langle RQf|g\rangle$, so $QR$ is hermitian iff $QR=RQ$.
S: $\hat x$: trivial. $\hat H$: integrate by parts twice; boundary terms vanish.
A: (b) $\alpha$ real. (c) when $[Q,R]=0$.

@3.5 | Hermitian conjugates
H: Find $Q^\dagger$ by moving $Q$ from the right slot to the left: $\langle f|Qg\rangle=\langle Q^\dagger f|g\rangle$.
S: $d/dx$: integrate by parts once — picks up a minus sign.
S: $(QR)^\dagger$: move $Q$ first, then $R$.
A: $x^\dagger=x$, $i^\dagger=-i$, $(d/dx)^\dagger=-d/dx$, $(a_+)^\dagger=a_-$.

@3.6 | d²/dφ² on periodic functions
H: Integrate by parts twice on $[0,2\pi]$; periodicity kills boundary terms.
S: Eigen-equation $f''=qf$ with $f(\phi+2\pi)=f(\phi)$.
A: Hermitian. Eigenfunctions $e^{\pm in\phi}$, eigenvalues $q=-n^2$ ($n=0,1,2,\dots$); spectrum discrete, doubly degenerate except $n=0$.

@3.7 | Degenerate eigenfunctions, orthogonal combinations
H: Linearity of $Q$ does (a). For (b) try even and odd combinations on the symmetric interval.
A: $\cosh x$ and $\sinh x$ (eigenvalue 1) are orthogonal on $(-1,1)$.

@3.8 | Reality and orthogonality checks
H: Example 3.1 eigenfunctions are $e^{-iq\phi}$-type with $q$ integer; just compute $\int_0^{2\pi}f_m^*f_n\,d\phi$.
A: $\int_0^{2\pi}e^{i(n-m)\phi}d\phi=2\pi\delta_{mn}$.

@3.9 | Classifying spectra
H: Think through Chapter 2's potentials: which have only bound states, only scattering, or both?
A: (a) infinite square well; (b) delta-function barrier or step potential; (c) delta-function well.

@3.10 | Is psi_1 a momentum eigenstate?
H: Apply $-i\hbar\,d/dx$ to $\sin(\pi x/a)$: do you get a constant multiple back?
A: No — you get a cosine. It's a superposition of $e^{\pm i\pi x/a}$, but not an eigenfunction (and it's cut off at the walls; see 3.34).

@3.11 | Oscillator ground state in momentum space
H: $\Phi(p)=\frac1{\sqrt{2\pi\hbar}}\int e^{-ipx/\hbar}\psi_0(x)dx$ — a gaussian integral (complete the square).
S: Result is again gaussian: $\Phi(p)=(\pi m\hbar\omega)^{-1/4}e^{-p^2/2m\hbar\omega}e^{-i\omega t/2}$.
S: Classical $p$ range: $|p|\le\sqrt{m\hbar\omega}$. In units $p/\sqrt{m\hbar\omega}$ it's the same integral as 2.14.
A: $P\approx0.16$.

@3.12 | Free particle in momentum space
H: Insert $\Psi(x,t)=\frac1{\sqrt{2\pi}}\int\phi(k)e^{i(kx-\hbar k^2t/2m)}dk$ into the definition of $\Phi(p,t)$; use $\int e^{i(k-p/\hbar)x}dx=2\pi\delta(k-p/\hbar)$.
A: $\Phi(p,t)=\frac{1}{\sqrt\hbar}\phi(p/\hbar)e^{-ip^2t/2m\hbar}$, so $|\Phi|^2$ is time independent.

@3.13 | Position operator in momentum space
H: Write $\Psi(x)$ in terms of $\Phi(p)$; replace $x\,e^{ipx/\hbar}$ by $-i\hbar\,\partial_pe^{ipx/\hbar}$; integrate by parts in $p$.
S: The $x$-integral then produces $\delta(p-p')$.
A: $\langle x\rangle=\int\Phi^*\left(i\hbar\frac{\partial}{\partial p}\right)\Phi\,dp$.

@3.14 | Commutator identities
H: Act on a test function $f$. (c): use (b) term-by-term on the Taylor series, or directly compute $[f,p]g$.
S: $[f(x),p]g=-i\hbar(fg'-(fg)')=i\hbar f'g$.
S: (d) Use $H=\hbar\omega(a_+a_-+\tfrac12)$ and $[a_-,a_+]=1$.
A: $[x^n,p]=i\hbar nx^{n-1}$; $[H,a_\pm]=\pm\hbar\omega a_\pm$.

@3.15 | Position–energy uncertainty
H: Apply the generalized uncertainty principle with $A=x$, $B=H$; compute $[x,H]=[x,p^2]/2m$.
S: $[x,p^2]=2i\hbar p$.
A: $\sigma_x\sigma_H\ge\frac{\hbar}{2m}|\langle p\rangle|$. Stationary states have $\sigma_H=0$ and $\langle p\rangle=0$, so it says $0\ge0$.

@3.16 | No complete common eigenbasis for noncommuting operators
H: Expand an arbitrary $f$ in common eigenfunctions $f=\sum c_nf_n$ with $Pf_n=p_nf_n$, $Qf_n=q_nf_n$.
S: Then $[P,Q]f=\sum c_n(p_nq_n-q_np_n)f_n=0$ for every $f$, so $[P,Q]=0$.

@3.17 | Minimum-uncertainty wave packet
H: Equation 3.69 is a first-order ODE: $\left(-i\hbar\frac d{dx}-\langle p\rangle\right)\psi=ia(x-\langle x\rangle)\psi$. Separate variables.
A: $\psi=Ae^{-a(x-\langle x\rangle)^2/2\hbar}e^{i\langle p\rangle x/\hbar}$: a gaussian ($a$ real, positive for normalizability).

@3.18 | Generalized Ehrenfest theorem
H: $\frac{d\langle Q\rangle}{dt}=\frac i\hbar\langle[H,Q]\rangle+\langle\partial_tQ\rangle$. Compute the commutators.
S: $Q=1$: normalization conserved. $Q=H$: energy conserved. $Q=x$: $[H,x]=-i\hbar p/m$. $Q=p$: $[H,p]=i\hbar V'$.
A: $d\langle x\rangle/dt=\langle p\rangle/m$; $d\langle p\rangle/dt=-\langle V'\rangle$.

@3.19 | Newton's first law and SHO oscillation
H: Use 3.18(c),(d).
S: Free: $d\langle p\rangle/dt=0\Rightarrow\langle x\rangle$ linear in $t$.
S: Oscillator: $d^2\langle x\rangle/dt^2=-\omega^2\langle x\rangle$.

@3.20 | Energy-time uncertainty for the well superposition
H: Use the 2.5 results: $\sigma_H=(E_2-E_1)/2$; compute $\sigma_x(t)$ and $d\langle x\rangle/dt$ exactly.
S: $\Delta t=\sigma_x/|d\langle x\rangle/dt|$.
A: $\Delta E\,\Delta t\ge\hbar/2$ at all times (check at a sample time numerically).

@3.21 | Energy-time uncertainty for the gaussian packet
H: For the traveling gaussian: $d\langle x\rangle/dt=\hbar l/m$, $\sigma_x=1/(2w)$; get $\sigma_H$ from $\langle p^2\rangle$, $\langle p^4\rangle$.
S: $\sigma_H^2=\frac{1}{4m^2}(\langle p^4\rangle-\langle p^2\rangle^2)$ — use momentum-space gaussian moments.
S: Gaussian moments in $k$ (mean $l$, variance $a$): $\langle(k-l)^2\rangle=a$, $\langle(k-l)^4\rangle=3a^2$.
A: $\Delta x\,\Delta E\ge\hbar/2$ holds, with equality only at $t=0$ when $l=0$… verify your expression in that limit.

@3.22 | Energy-time → "your name" principle
H: Plug $Q=x$ into $\sigma_H\sigma_Q\ge\frac\hbar2|d\langle Q\rangle/dt|$ with $d\langle x\rangle/dt=\langle p\rangle/m$.

@3.23 | Projection operators
H: $P=|\alpha\rangle\langle\alpha|$ with $\langle\alpha|\alpha\rangle=1$; compute $P^2$.
S: $P^2=P\Rightarrow\lambda^2=\lambda$.
A: Eigenvalues 0 and 1; eigenvalue 1: multiples of $|\alpha\rangle$; eigenvalue 0: everything orthogonal to $|\alpha\rangle$.

@3.24 | Hermitian matrices
H: $Q_{mn}=\langle e_m|Qe_n\rangle=\langle Qe_m|e_n\rangle=\langle e_n|Qe_m\rangle^*$.

@3.25 | Two-level Hamiltonian
H: Matrix is $\epsilon\begin{pmatrix}1&1\\1&-1\end{pmatrix}$; characteristic equation $\lambda^2=2\epsilon^2$.
A: $E_\pm=\pm\sqrt2\epsilon$; eigenvectors $\propto(1\pm\sqrt2)|1\rangle+|2\rangle$.

@3.26 | Bras, kets, outer products
H: A bra has the complex-conjugated components. $A_{mn}=\alpha_m\beta_n^*$.
S: $\langle\alpha|=-i\langle1|-2\langle2|+i\langle3|$; $\langle\beta|=-i\langle1|+2\langle3|$.
A: $\langle\alpha|\beta\rangle=1+2i$, $\langle\beta|\alpha\rangle=1-2i$; $A=\begin{pmatrix}1&0&2i\\2i&0&-4\\-1&0&-2i\end{pmatrix}$, not hermitian.

@3.27 | Spectral decomposition
H: Expand $|\alpha\rangle=\sum|e_n\rangle\langle e_n|\alpha\rangle$ and apply $Q$.
S: (b) Expand $e^Q=\sum Q^k/k!$ and use $Q^k|e_n\rangle=q_n^k|e_n\rangle$.

@3.28 | Functions of the derivative operator
H: (a) Taylor-expand $\sin D$; $D^kx^5=0$ for $k>5$. (b) $\cos x=\mathrm{Re}\,e^{ix}$ and $De^{ix}=ie^{ix}$.
A: (a) $5x^4-10x^2+1$. (b) $\frac45\cos x-\frac25\sin x$.

@3.29 | BCH formula (special case)
H: (a) Induction: $[A^{n+1},B]=A[A^n,B]+[A,B]A^n$. (b) Sum the power series with (a).
S: (c) Show $\frac{dg}{d\lambda}=(A+B)g$ using (b) to move $B$ past $e^{\lambda A}$.
S: Uniqueness of the ODE solution with $f(0)=g(0)=1$ gives $f=g$; set $\lambda=1$.

@3.30 | Position space → energy space
H: Insert completeness: $c_n(t)=\langle\psi_n|\Psi\rangle=\int\psi_n^*(x)\Psi(x,t)dx$, using $\sum|\psi_n\rangle\langle\psi_n|=1$ and $\int|x\rangle\langle x|dx=1$.

@3.31 | Gram–Schmidt → Legendre
H: Start with $e_0=1/\sqrt2$; subtract projections and normalize at each step.
A: $e_0=\frac1{\sqrt2}$, $e_1=\sqrt{\frac32}x$, $e_2=\sqrt{\frac58}(3x^2-1)$, $e_3=\sqrt{\frac78}(5x^3-3x)$.

@3.32 | Anti-hermitian operators
H: Repeat the hermitian proofs with a minus sign: $\langle Q\rangle^*=\langle Q^\dagger\rangle=-\langle Q\rangle$.
S: (d) $[A,B]^\dagger=[B^\dagger,A^\dagger]=-[A,B]$.
A: (e) $A=\frac12(Q+Q^\dagger)$, $B=\frac12(Q-Q^\dagger)$. Commutator of two anti-hermitians is anti-hermitian.

@3.33 | Sequential measurements
H: After measuring $a_1$, the state is $\psi_1$. Expand $\psi_1$ in the $\phi$ basis (invert the given relations).
S: $\psi_1=(3\phi_1+4\phi_2)/5$.
S: (c) After $B$, the state is $\phi_1$ or $\phi_2$; compute $P(a_1)$ in each and weight.
A: (b) $b_1$: 9/25, $b_2$: 16/25. (c) $P(a_1)=\frac{9}{25}\cdot\frac{9}{25}+\frac{16}{25}\cdot\frac{16}{25}=\frac{337}{625}$.

@3.34 | Infinite well in momentum space
H: $\Phi_n(p)=\frac1{\sqrt{2\pi\hbar}}\sqrt{\frac2a}\int_0^ae^{-ipx/\hbar}\sin\frac{n\pi x}adx$ — write sine as exponentials.
S: $\Phi_n(p)=\sqrt{\frac{a\pi}{\hbar}}\frac{n\left[1-(-1)^ne^{-ipa/\hbar}\right]}{(n\pi)^2-(ap/\hbar)^2}e^{-iE_nt/\hbar}$.
S: For large $n$ the peaks sit near $p=\pm n\pi\hbar/a$.
A: $\langle p^2\rangle=(n\pi\hbar/a)^2$, as in 2.4.

@3.35 | Truncated sinusoid
H: Fourier transform over $[-n\lambda,n\lambda]$ gives a sinc function centered at $p_0=h/\lambda$.
S: $\Phi(p)\propto\frac{\sin[n\lambda(p_0-p)/\hbar]}{p_0-p}$.
A: $w_x=2n\lambda$, $w_p=h/(n\lambda)$, so $w_xw_p=2h$; as $n\to\infty$, $w_p\to0$.

@3.36 | Lorentzian wave function
H: $\int\frac{dx}{(x^2+a^2)^2}=\frac{\pi}{2a^3}$; the Fourier transform of $1/(x^2+a^2)$ is an exponential.
S: $A=a\sqrt{2a/\pi}$; $\langle x\rangle=0$, $\langle x^2\rangle=a^2$.
S: $\Phi(p)=\sqrt{a/\hbar}\,e^{-a|p|/\hbar}$.
A: $\langle p^2\rangle=\hbar^2/(2a^2)$; $\sigma_x\sigma_p=\hbar/\sqrt2$.

@3.37 | Virial theorem
H: Apply Eq. 3.73 with $Q=xp$; compute $[H,xp]=[H,x]p+x[H,p]$.
S: In a stationary state every $\langle Q\rangle$ is constant, so LHS $=0$.
S: Oscillator: $x\,dV/dx=2V$.
A: $\langle T\rangle=\langle V\rangle$ for oscillator stationary states.

@3.38 | Time to become orthogonal
H: $\langle\Psi(0)|\Psi(t)\rangle=\frac12(e^{-iE_1t/\hbar}+e^{-iE_2t/\hbar})$; set it to zero.
A: $\Delta t=\pi\hbar/(E_2-E_1)$, $\Delta E=(E_2-E_1)/2$, so $\Delta t\,\Delta E=\pi\hbar/2=h/4$.

@3.39 | X and P matrices for the oscillator
H: Use $x=\sqrt{\hbar/2m\omega}(a_++a_-)$, $a_+|n\rangle=\sqrt{n+1}|n+1\rangle$, $a_-|n\rangle=\sqrt n|n-1\rangle$.
S: $\langle n'|p|n\rangle=i\sqrt{\frac{m\hbar\omega}2}(\sqrt{n'}\delta_{n,n'-1}-\sqrt n\delta_{n',n-1})$.
S: Multiply the infinite matrices (truncate to 4×4 to see the pattern; the corner element is off — why?).
A: $H$ is diagonal with entries $(n+\tfrac12)\hbar\omega$.

@3.40 | <x>(t) for a general oscillator state
H: $\langle x\rangle=\sum_{n,n'}c_{n'}^*c_n\langle n'|x|n\rangle e^{i(E_{n'}-E_n)t/\hbar}$; only $n'=n\pm1$ survive.
S: The two families are complex conjugates; combine into $2\mathrm{Re}[\ldots e^{-i\omega t}]$.
A: For 2.40 ($c_0=1/\sqrt3$, $c_1=-\sqrt{2/3}$): $C=\frac23\sqrt{\hbar/m\omega}$, $\phi=\pi$.

@3.41 | Maximizing <p> in a 50/50 state
H: $\Psi=\frac1{\sqrt2}(\psi_0+e^{i\theta}\psi_1)$; $\langle p\rangle$ involves $\langle0|p|1\rangle=-i\sqrt{m\hbar\omega/2}$.
A: $\langle p\rangle_{max}=\sqrt{m\hbar\omega/2}$, with $\Psi(x,t)=\frac1{\sqrt2}\left(\psi_0e^{-i\omega t/2}+i\psi_1e^{-3i\omega t/2}\right)$.

@3.42 | Coherent states
H: Use $a_-|\alpha\rangle=\alpha|\alpha\rangle$ and $\langle\alpha|a_+=\alpha^*\langle\alpha|$; write $x$, $p$, $x^2$, $p^2$ in ladder operators and normal-order using $a_-a_+=a_+a_-+1$.
S: $\langle x\rangle=\sqrt{\frac{2\hbar}{m\omega}}\mathrm{Re}\,\alpha$, $\langle p\rangle=\sqrt{2\hbar m\omega}\,\mathrm{Im}\,\alpha$; $\sigma_x\sigma_p=\hbar/2$.
S: Expansion: $c_n=e^{-|\alpha|^2/2}\alpha^n/\sqrt{n!}$.
S: Time evolution: $\alpha\to\alpha e^{-i\omega t}$ — stays coherent.
A: Ground state is the coherent state with $\alpha=0$.

@3.43 | Extended (Schrödinger–Robertson) uncertainty
H: In the proof of the generalized principle, keep $|z|^2=(\mathrm{Re}z)^2+(\mathrm{Im}z)^2$ instead of dropping the real part.
S: $\mathrm{Re}\langle f|g\rangle=\frac12\langle\hat A\hat B+\hat B\hat A\rangle-\langle A\rangle\langle B\rangle$ with $f=(\hat A-\langle A\rangle)\Psi$.
A: For $B=A$: both sides equal $\sigma_A^4$.

@3.44 | Three-level time evolution
H: Find eigenvectors: $(0,1,0)$ with $E=c$; $(1,0,\pm1)/\sqrt2$ with $E=a\pm b$. Expand the initial state and attach phases.
A: (a) $e^{-ict/\hbar}(0,1,0)^T$. (b) $e^{-iat/\hbar}\left(\cos\frac{bt}\hbar,\,0,\,-i\sin\frac{bt}\hbar\right)^T$.

@3.45 | x-hat in the energy basis
H: $\langle n|\hat x|S\rangle=\sum_{n'}\langle n|x|n'\rangle c_{n'}$ with the matrix of 3.39.
A: $\sqrt{\frac{\hbar}{2m\omega}}\left(\sqrt{n+1}\,c_{n+1}+\sqrt n\,c_{n-1}\right)$.

@3.46 | Three observables on a 3-level system
H: All matrices are block-diagonal — diagonalize the $2\times2$ blocks.
S: $A$: eigenvalues $\pm\lambda$ (vectors $(1,\pm1,0)/\sqrt2$) and $2\lambda$ ($(0,0,1)$).
S: $B$: $2\mu$ ($(1,0,0)$) and $\pm\mu$ ($(0,1,\pm1)/\sqrt2$).
A: $\langle H\rangle=\hbar\omega(|c_1|^2+2|c_2|^2+2|c_3|^2)$, $\langle A\rangle=\lambda(2\mathrm{Re}\,c_1^*c_2+2|c_3|^2)$, $\langle B\rangle=\mu(2|c_1|^2+2\mathrm{Re}\,c_2^*c_3)$.

@3.47 | Supersymmetric partner potentials
H: Multiply out $A^\dagger A$ and $AA^\dagger$ acting on a test function; $[p,W]=-i\hbar W'$.
S: $V_{1,2}=W^2\mp\frac{\hbar}{\sqrt{2m}}W'$.
S: $H_2(A\psi^{(1)})=AA^\dagger A\psi^{(1)}=A H_1\psi^{(1)}=E(A\psi^{(1)})$.
A: The spectra coincide except possibly for the ground state of $H_1$ (where $A\psi_0=0$).

@3.48 | Domains, self-adjointness
H: Write out $\langle f|Qg\rangle-\langle Qf|g\rangle$ as a boundary term; ask which boundary conditions on $f$ kill it given $g$'s domain.
S: For $p$ on $[0,1]$ with $g(0)=g(1)=0$, the adjoint's domain is bigger (no conditions) — hermitian but not self-adjoint.
S: Periodic-type conditions $g(1)=e^{i\phi}g(0)$ fix it.

@3.49 | Free particle in momentum space
H: In $p$-space $H=p^2/2m$ is multiplication, so $i\hbar\partial_t\Phi=\frac{p^2}{2m}\Phi$ integrates immediately.
S: Fourier transform the traveling gaussian: a gaussian centered at $p=\hbar l$.
A: $\langle p\rangle=\hbar l$, $\langle p^2\rangle=\hbar^2(l^2+a)$; $\langle H\rangle=\frac{\langle p\rangle^2}{2m}+\langle H\rangle_0$ — bulk kinetic energy plus internal (spreading) energy.
`);
