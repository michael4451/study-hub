QM.addHints(String.raw`
@12.1 | Entangled vs product states
H: A two-spin state $a\uparrow\uparrow+b\uparrow\downarrow+c\downarrow\uparrow+d\downarrow\downarrow$ is a product iff $ad=bc$.
A: Singlet: $a=d=0$, $b=-c\neq0$, so $ad\ne bc$ — entangled in any basis.

@12.2 | Einstein's boxes
H: Before opening, the state is $\frac1{\sqrt2}(\psi_1+\psi_2)$ across the two halves. Opening box 1 collapses the other instantly.
S: Discuss what "realist", "orthodox", and "agnostic" answers say about where the particle was.

@12.3 | Classical Bell experiment
H: For classical spins with random orientation, the correlation is $\langle A(\mathbf a)B(\mathbf b)\rangle=-1+\frac{2\theta}\pi$ (linear in the angle).
S: Compare with the quantum $-\cos\theta$; check that the classical result satisfies Bell's inequality.

@12.4 | Density operator properties
H: $\hat\rho=|\Psi\rangle\langle\Psi|$: $\rho^2=\rho$, $\mathrm{Tr}\rho=1$, $\langle A\rangle=\mathrm{Tr}(\rho A)$. Differentiate $\rho$ using the Schrödinger equation for the ket and the bra.
A: $i\hbar\dot\rho=[H,\rho]$.

@12.5 | Density matrix for spin down along y
H: $\chi_-^{(y)}=\frac1{\sqrt2}(1,-i)^T$; $\rho=\chi\chi^\dagger$.
A: $\rho=\frac12\begin{pmatrix}1&i\\-i&1\end{pmatrix}$.

@12.6 | Mixed-state density matrices
H: $\rho=\sum p_k|\psi_k\rangle\langle\psi_k|$; $\mathrm{Tr}\rho^2=\sum p_jp_k|\langle\psi_j|\psi_k\rangle|^2\le\sum p_jp_k=1$.

@12.7 | A specific mixture
H: $\rho=\frac13\rho_{+x}+\frac23\rho_{-y}$ with $\rho_{+x}=\frac12\begin{pmatrix}1&1\\1&1\end{pmatrix}$.
A: $\rho=\begin{pmatrix}\frac12&\frac16+\frac i3\\\frac16-\frac i3&\frac12\end{pmatrix}$, $\langle S_y\rangle=-\hbar/3$.

@12.8 | The Bloch vector
H: Hermitian with trace 1 ⇒ $\rho=\frac12(1+\mathbf a\cdot\boldsymbol\sigma)$ with real $\mathbf a$; positivity ⇒ $|\mathbf a|\le1$.
A: $\mathbf a=\langle\boldsymbol\sigma\rangle$; pure states lie on the sphere $|\mathbf a|=1$.
`);
