QM.addHints(String.raw`
@6.1 | Parity in 3D
H: Inversion $\mathbf r\to-\mathbf r$ = reflection through the $xy$ plane followed by a 180° rotation about $z$.
S: In spherical coordinates $-\mathbf r$ has $\theta\to\pi-\theta$, $\phi\to\phi+\pi$.
S: $Y_\ell^m(\pi-\theta,\phi+\pi)=(-1)^\ell Y_\ell^m(\theta,\phi)$ — check with $P_\ell^m(-x)=(-1)^{\ell+m}P_\ell^m(x)$ and $e^{im\pi}=(-1)^m$.
A: $\hat\Pi\psi_{n\ell m}=(-1)^\ell\psi_{n\ell m}$.

@6.2 | exp(iQ) is unitary
H: $(e^{iQ})^\dagger=\sum\frac{(-i)^n(Q^\dagger)^n}{n!}=e^{-iQ}$ since $Q^\dagger=Q$.
S: $e^{iQ}$ and $e^{-iQ}$ commute, so $U^\dagger U=e^0=1$.

@6.3 | Translated momentum operator
H: $\hat T=e^{-iap/\hbar}$ commutes with $\hat p$.
A: $\hat T^\dagger\hat p\hat T=\hat p$.

@6.4 | Transformation of a general operator
H: Show $\hat T^\dagger\hat x\hat T=\hat x+a$ and $\hat T^\dagger\hat p\hat T=\hat p$; then insert $\hat T\hat T^\dagger=1$ between every factor of $x^mp^n$.
A: $\hat T^\dagger Q(\hat x,\hat p)\hat T=Q(\hat x+a,\hat p)$.

@6.5 | Bloch's theorem form
H: Write $\psi=e^{iqx}u(x)$; use $\psi(x+a)=e^{iqa}\psi(x)$ to show $u(x+a)=u(x)$.

@6.6 | Equation for u and band structure numerically
H: Substitute $\psi=e^{iqx}u$ into the TISE; the derivative of the exponential generates the $q\,du/dx$ and $q^2$ terms.
S: Discretize with periodic boundary conditions (corner elements of the matrix) and diagonalize for each $q$.

@6.7 | Two-body translations
H: $\hat T(a)=e^{-iaP/\hbar}$ with $P=p_1+p_2$ (each factor shifts one coordinate; they commute).
S: $V(|x_1-x_2|)$ is unchanged by a common shift, so $[H,T]=0$.
A: Total momentum is conserved.

@6.8 | Parity is hermitian, eigenvalues ±1
H: $\langle f|\Pi g\rangle=\int f^*(x)g(-x)dx$; substitute $x\to-x$.
S: $\Pi^2=1\Rightarrow\lambda^2=1$.

@6.9 | Scalars vs pseudoscalars under parity
H: $\Pi^\dagger f\Pi=\pm f$ and $\Pi^\dagger=\Pi^{-1}=\Pi$; multiply on the left by $\Pi$.
A: True scalar: $[\Pi,f]=0$; pseudoscalar: $\{\Pi,f\}=0$. Vectors: $\{\Pi,\mathbf V\}=0$; pseudovectors: $[\Pi,\mathbf V]=0$.

@6.10 | x and p are odd
H: Act on a test function: $\Pi x\Pi f(x)=\Pi[xf(-x)]=-xf(x)$.

@6.11 | Parity selection rule for L
H: $\mathbf L$ is even (pseudovector), so $\langle\psi'|\mathbf L|\psi\rangle$ vanishes unless both states have the same parity.
A: Vanishes when $(-1)^{\ell'}\ne(-1)^\ell$, i.e. $\ell+\ell'$ odd.

@6.12 | Parity on spinors
H: A $2\times2$ matrix commuting with all three Pauli matrices must be a multiple of the identity (Schur).

@6.13 | Electric dipole moment of hydrogen
H: (a) $\mathbf p_e=-e\mathbf r$ is odd; $\psi_{100}$ has definite parity, so $\langle\mathbf r\rangle=0$.
S: (b) Mix opposite parities at $n=2$: $\psi=\frac1{\sqrt2}(\psi_{200}+\psi_{210})$.
S: $\langle200|z|210\rangle=-3a$.
A: $\langle\mathbf p_e\rangle=3ea\,\hat z$ (sign depends on phase conventions).

@6.14 | Infinitesimal rotations → finite rotation
H: Eigenvalues of $M$ are $1\pm i\varphi/N$; $(1\pm i\varphi/N)^N\to e^{\pm i\varphi}$.
S: Transform back with the eigenvector matrix.
A: You get the standard rotation matrix $\begin{pmatrix}\cos\varphi&-\sin\varphi\\\sin\varphi&\cos\varphi\end{pmatrix}$.

@6.15 | Scalars are rotation invariant
H: Eq. 6.34 says $[L_i,f]=0$ for all $i$, so $f$ commutes with $e^{-i\varphi\mathbf n\cdot\mathbf L/\hbar}$.

@6.16 | Infinitesimal rotation of a vector about y
H: Use $[L_i,V_j]=i\hbar\epsilon_{ijk}V_k$ and $\hat R\approx1-\frac{i\delta}\hbar L_y$; compute $\hat R^\dagger V_j\hat R\approx V_j+\frac{i\delta}{\hbar}[L_y,V_j]$.
A: $V_x'=V_x+\delta V_z$, $V_z'=V_z-\delta V_x$, $V_y'=V_y$ (check orientation with your convention).

@6.17 | Rotating |ℓ m⟩ infinitesimally
H: Write $\mathbf n\cdot\mathbf L=n_zL_z+\frac12(n_x-in_y)L_++\frac12(n_x+in_y)L_-$ and apply to $|\ell m\rangle$.
A: Only $m'=m,m\pm1$ appear; $D_{mm}=1-i\delta n_zm$, $D_{m\pm1,m}=-\frac{i\delta}2(n_x\mp in_y)\sqrt{\ell(\ell+1)-m(m\pm1)}$.

@6.18 | Free particle: translation + parity
H: $\Pi T(a)=T(-a)\Pi$, so they don't commute.
S: $\Pi e^{ipx/\hbar}=e^{-ipx/\hbar}$; $T$ applied to $\cos$ gives a combination of $\cos$ and $\sin$.
A: Both symmetries together explain the double degeneracy.

@6.19 | Raising/lowering components of a vector operator
H: Use $[L_i,V_j]=i\hbar\epsilon_{ijk}V_k$; combine into $V_\pm$.
A: $[L_z,V_\pm]=\pm\hbar V_\pm$; $[L^2,V_\pm]=2\hbar^2V_\pm\pm2\hbar(V_\pm L_z-V_zL_\pm)$.

@6.20 | Scalar selection rule from L−
H: Sandwich $[L_-,f]=0$ between $\langle n'\ell'm'|$ and $|n\ell m\rangle$ and act $L_-$ to the left (as $L_+$) and right.
A: Same rule: $\Delta\ell=\Delta m=0$, matrix element independent of $m$.

@6.21 | <r> for (ψ211 + ψ21−1)/√2
H: Laporte's rule: $\mathbf r$ is odd; both components have $\ell=1$ (same parity).
A: $\langle\mathbf r\rangle=0$.

@6.22 | Commutators of spherical vector components
H: Expand the definitions $V_\pm=V_x\pm iV_y$ and use 6.33 componentwise.

@6.23 | Clebsch–Gordan recursion
H: Act with $J_\pm=J_\pm^{(1)}+J_\pm^{(2)}$ on both sides of 6.64 and project onto $|j_1j_2m_1m_2\rangle$.
A: $\sqrt{(J\mp M)(J\pm M+1)}\,C^{j_1j_2J}_{m_1m_2,M\pm1}=\sqrt{(j_1\pm m_1)(j_1\mp m_1+1)}\,C_{m_1\mp1,m_2,M}+\sqrt{(j_2\pm m_2)(j_2\mp m_2+1)}\,C_{m_1,m_2\mp1,M}$.

@6.24 | Wigner–Eckart consistency
H: Sandwich each commutator; you'll get relations among neighboring matrix elements that match the CG recursion of 6.23.

@6.25 | Dipole moment of (ψ211 + ψ210)/√2
H: Both components have $\ell=1$ — same parity.
A: $\langle\mathbf p_e\rangle=0$ (Laporte); the reduced matrix element never gets used.

@6.26 | Heisenberg-picture momentum (oscillator)
H: Use $\hat p_H(t)=U^\dagger\hat pU$ with ladder operators: $a_\pm(t)=a_\pm e^{\pm i\omega t}$.
A: $\hat p_H(t)=\hat p\cos\omega t-m\omega\hat x\sin\omega t$ — the classical solution.

@6.27 | Free particle in the Heisenberg picture
H: $[\hat x,H^n]=n\frac{i\hbar}{m}\hat pH^{n-1}$ (since $[x,p^2]=2i\hbar p$ and $p$ commutes with $H$). Sum the exponential series.
A: $\hat x_H(t)=\hat x+\hat pt/m$; $\hat p_H=\hat p$ — Newton's first law.

@6.28 | Infinitesimal time evolution
H: Taylor expand $\Psi(x,t+\epsilon)=\Psi+\epsilon\partial_t\Psi$ and use $i\hbar\partial_t\Psi=H\Psi$.

@6.29 | Heisenberg equations of motion
H: Differentiate $Q_H=U^\dagger QU$ with $\dot U=-\frac i\hbar HU$.
A: $\frac{dx_H}{dt}=\frac{p_H}m$, $\frac{dp_H}{dt}=-V'(x_H)$.

@6.30 | The propagator
H: Expand $\Psi(x,0)=\sum c_n\psi_n$ with $c_n=\int\psi_n^*(x')\Psi(x',0)dx'$; swap sum and integral.
S: For the oscillator, sum the Hermite series with the given (Mehler) identity.
A: $K=\sqrt{\frac{m\omega}{2\pi i\hbar\sin\omega t}}\exp\left\{\frac{im\omega}{2\hbar\sin\omega t}[(x^2+x'^2)\cos\omega t-2xx']\right\}$.

@6.31 | Translation via spectral decomposition
H: Insert the momentum-space representation; $e^{-iap/\hbar}f_p(x)=f_p(x-a)$.

@6.32 | Rotating spin-1/2
H: $(\mathbf n\cdot\boldsymbol\sigma)^2=1$, so split the exponential series into even and odd terms.
A: $e^{-i\varphi\mathbf n\cdot\mathbf S/\hbar}=\cos\frac\varphi2-i\sin\frac\varphi2\,\mathbf n\cdot\boldsymbol\sigma$; a $2\pi$ rotation gives $-1$.

@6.33 | Symmetries of the square well
H: Identify the symmetry operations of the square (rotations by 90°, reflections) and how they act on $\psi_{n_xn_y}$.
S: Swapping $x\leftrightarrow y$ maps $\psi_{n_xn_y}\to\psi_{n_yn_x}$ — explains the $n_x\ne n_y$ degeneracy.
A: Extra "accidental" degeneracies (e.g. $1^2+7^2=5^2+5^2$) are not explained by the square's geometric symmetry.

@6.34 | Runge–Lenz vector and hydrogen degeneracy
H: Rescale $\mathbf M$ within a fixed-energy subspace so that $\mathbf L$ and $\mathbf M'$ form two commuting angular-momentum algebras $\mathbf J_\pm=\frac12(\mathbf L\pm\mathbf M')$.
A: Degeneracy $(2j+1)^2=n^2$ with $n=2j+1$.

@6.35 | Galilean boosts
H: For small $\delta$: $\hat G\approx1-\frac i\hbar\delta(t\hat p-m\hat x)$; compute $\hat x'=\hat x+\frac i\hbar\delta[t\hat p-m\hat x,\hat x]$ etc.
S: Use BCH (Problem 3.29) for the factorization in (b).
A: $\hat x'=\hat x+\delta t$, $\hat p'=\hat p+m\delta$ (sign as per the book's convention) — a boost.

@6.36 | Time reversal
H: Time reversal is anti-unitary: $\Theta\Psi=\Psi^*$ in position space; check $\Theta\hat x\Theta^{-1}=\hat x$, $\Theta\hat p\Theta^{-1}=-\hat p$.
A: If $H$ is real, $\Psi^*(x,-t)$ is a solution whenever $\Psi(x,t)$ is.

@6.37 | Time reversal on spinors
H: $\Theta=-i\sigma_yK$ ($K$ = complex conjugation) flips $\mathbf S$; compute $\Theta^2$.
A: $\Theta^2=-1$ for spin-1/2 → Kramers degeneracy.
`);
