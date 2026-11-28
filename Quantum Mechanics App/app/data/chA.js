QM.addHints(String.raw`
@A.1 | Subsets of C³
H: A subset is a vector space iff it contains 0 and is closed under addition and scalar multiplication.
A: (a) Yes, dimension 2. (b) No — sum of two has $z=2$, and no zero vector. (c) Vectors with $a_x=a_y=a_z$: yes, dimension 1.

@A.2 | Polynomials as vectors
H: Basis $1,x,x^2,\ldots,x^{N-1}$.
A: (a) Yes, dimension $N$. (b) Even: yes, dim $\lceil N/2\rceil$. (c) Leading coefficient 1: no. (d) Value 0 at $x=1$: yes, dim $N-1$. (e) Value 1 at $x=0$: no.

@A.3 | Components are unique
H: Suppose two expansions; subtract them and use linear independence.

@A.4 | Gram–Schmidt
H: Normalize $e_1$; subtract from $e_2$ its projection on $e_1'$, normalize; continue.

@A.5 | Schwarz inequality
H: Follow the hint: $\langle\gamma|\gamma\rangle\ge0$ with $|\gamma\rangle=|\beta\rangle-\frac{\langle\alpha|\beta\rangle}{\langle\alpha|\alpha\rangle}|\alpha\rangle$.

@A.6 | Angle between complex vectors
H: $\cos\theta=\frac{|\langle\alpha|\beta\rangle|}{\|\alpha\|\|\beta\|}$; conjugate the first vector's components.
A: $\langle\alpha|\beta\rangle=1-7i$, norms 2 and 5, $\cos\theta=\frac{\sqrt{50}}{10}$, so $\theta=45°$.

@A.7 | Triangle inequality
H: Expand $\|\alpha+\beta\|^2$ and use $\mathrm{Re}\langle\alpha|\beta\rangle\le|\langle\alpha|\beta\rangle|\le\|\alpha\|\|\beta\|$.

@A.8 | Matrix arithmetic
H: Do it by hand, then check with the Matrix Solver in this app. $\det A=0$ means no inverse.
S: $B^{-1}=\frac{1}{\det B}\tilde C$ (transpose of cofactor matrix).

@A.9 | Matrix–vector products
H: $\tilde a$ = transpose; $a^\dagger$ = conjugate transpose. Be careful which one each part asks for.

@A.10 | Decomposing a matrix
A: $S=\frac12(T+\tilde T)$, $A=\frac12(T-\tilde T)$; $R=\frac12(T+T^*)$, $M=\frac12(T-T^*)$; $H=\frac12(T+T^\dagger)$, $K=\frac12(T-T^\dagger)$.

@A.11 | Products and sums of special matrices
H: $(ST)^\dagger=T^\dagger S^\dagger$.
A: Product of unitaries is unitary; product of hermitians is hermitian iff they commute; sum of unitaries need not be unitary; sum of hermitians is hermitian.

@A.12 | Rows/columns of a unitary matrix
H: Write $U^\dagger U=1$ in components: $\sum_kU_{ki}^*U_{kj}=\delta_{ij}$.

@A.13 | Determinants of special matrices
H: $\det(T^\dagger)=(\det T)^*$ and $\det(AB)=\det A\det B$.

@A.14 | Rotation matrices
H: (a) Standard $z$-rotation. (b) 120° about (1,1,1) cyclically permutes the axes: $\hat x\to\hat y\to\hat z\to\hat x$.
A: (b) $\begin{pmatrix}0&0&1\\1&0&0\\0&1&0\end{pmatrix}$.

@A.15 | Change of basis for rotation matrices
H: $S$ maps old components to new; check $ST_xS^{-1}$ looks like a rotation about the new $x$ axis (old $y$).

@A.16 | Similarity transformations
H: $A_fB_f=SA_eS^{-1}SB_eS^{-1}=SC_eS^{-1}$. For hermiticity use $S^{-1}=S^\dagger$.

@A.17 | Cyclic property of trace
H: $\mathrm{Tr}(T_1T_2)=\sum_{ij}(T_1)_{ij}(T_2)_{ji}$ — symmetric under swap.
A: $\mathrm{Tr}(T_1T_2T_3)\ne\mathrm{Tr}(T_2T_1T_3)$ in general: try Pauli matrices, $\mathrm{Tr}(\sigma_x\sigma_y\sigma_z)=2i$ vs $\mathrm{Tr}(\sigma_y\sigma_x\sigma_z)=-2i$.

@A.18 | 2D rotation eigenvalues
H: Characteristic equation $\lambda^2-2\lambda\cos\theta+1=0$.
A: $\lambda=e^{\pm i\theta}$; real only for $\theta=0,\pi$. Eigenvectors $(1,\mp i)/\sqrt2$.

@A.19 | A non-diagonalizable matrix
H: $\lambda=1$ (double); solve $(M-1)v=0$.
A: Only one eigenvector, $(1,0)^T$ — not diagonalizable.

@A.20 | Coefficients of the characteristic polynomial
H: Expand $\det(T-\lambda)$; the $\lambda^{n-1}$ term comes only from the product of diagonal entries.
A: For $3\times3$: $C_1=$ sum of principal $2\times2$ minors $=T_{11}T_{22}-T_{12}T_{21}+T_{11}T_{33}-T_{13}T_{31}+T_{22}T_{33}-T_{23}T_{32}$.

@A.21 | Trace and determinant from eigenvalues
H: Factor $\det(T-\lambda)=\prod(\lambda_i-\lambda)$ and compare with A.20's coefficients.

@A.22 | Normal? Diagonalizable?
H: Compare $MM^\dagger$ with $M^\dagger M$; diagonalizable if eigenvalues are distinct.
A: Not normal; but diagonalizable (discriminant $4-2i\ne0$, distinct eigenvalues).

@A.23 | Commuting in any basis
H: $[T_1^f,T_2^f]=S[T_1^e,T_2^e]S^{-1}$.

@A.24 | Eigenvectors of a 3D rotation
H: Plug in and simplify; the rotation axis is the eigenvector with eigenvalue 1.

@A.25 | Commuting matrices with nondegenerate spectrum
H: Check $AB=BA$ directly, find $A$'s eigenvectors, then apply $B$ to each.
S: Nondegenerate ⇒ each eigenvector of $A$ is automatically an eigenvector of $B$.

@A.26 | Commuting matrices with degenerate spectrum
H: Within $A$'s degenerate eigenspace, diagonalize $B$ to get simultaneous eigenvectors.

@A.27 | Sufficient condition for hermiticity
H: Same polarization trick as Problem 3.3.

@A.28 | A 2×2 hermitian matrix
H: $T=\begin{pmatrix}1&1-i\\1+i&0\end{pmatrix}$; $\lambda^2-\lambda-2=0$.
A: $\lambda=2,-1$; eigenvectors $\propto(1-i,1)$ and $(-1+i,2)$ (normalize). $\det=-2$, $\mathrm{Tr}=1$.

@A.29 | A 3×3 hermitian matrix with degeneracy
H: Write $T=2+K$; $\det(K-\lambda)=-(\lambda^3-3\lambda+2)=-(\lambda-1)^2(\lambda+2)$.
A: Eigenvalues $3,3,0$; $\det T=0$, $\mathrm{Tr}T=6$. Eigenvector for 0: $(1,i,-1)/\sqrt3$; any two orthonormal vectors perpendicular to it span the degenerate sector.

@A.30 | Unitary transformations
H: $\langle U\alpha|U\beta\rangle=\langle\alpha|U^\dagger U\beta\rangle$; for eigenvalues take $\alpha=\beta$ = eigenvector.

@A.31 | Matrix exponentials
H: (i) $M$ is nilpotent ($M^3=0$), so the series stops. (ii) $M^2=-\theta^2\cdot1$, separate even/odd terms.
A: (i) $\begin{pmatrix}1&1&5\\0&1&4\\0&0&1\end{pmatrix}$. (ii) $\begin{pmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{pmatrix}$.
`);
