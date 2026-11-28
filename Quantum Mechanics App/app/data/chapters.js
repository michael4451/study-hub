QM.chapters = [
{ id:'1', title:'The Wave Function', part:'I · Theory',
  big:String.raw`The state of a particle is a complex wave function $\Psi(x,t)$. It evolves by the Schrödinger equation, and $|\Psi|^2$ is a probability density. Everything else in the chapter is learning to compute averages ("expectation values") and spreads from $\Psi$.`,
  formulas:[
    ['Schrödinger equation', String.raw`i\hbar\frac{\partial\Psi}{\partial t}=-\frac{\hbar^2}{2m}\frac{\partial^2\Psi}{\partial x^2}+V\Psi`],
    ['Born rule', String.raw`P(a\le x\le b)=\int_a^b|\Psi(x,t)|^2dx`],
    ['Normalization', String.raw`\int_{-\infty}^{\infty}|\Psi|^2dx=1`],
    ['Expectation values', String.raw`\langle x\rangle=\int x|\Psi|^2dx,\quad\langle p\rangle=\int\Psi^*\left(-i\hbar\frac{\partial}{\partial x}\right)\Psi\,dx`],
    ['Variance', String.raw`\sigma^2=\langle x^2\rangle-\langle x\rangle^2`],
    ['Ehrenfest', String.raw`\langle p\rangle=m\frac{d\langle x\rangle}{dt},\quad\frac{d\langle p\rangle}{dt}=\left\langle-\frac{\partial V}{\partial x}\right\rangle`],
    ['Uncertainty principle', String.raw`\sigma_x\sigma_p\ge\frac{\hbar}{2}`],
    ['de Broglie', String.raw`\lambda=\frac{h}{p}`],
    ['Probability current', String.raw`J=\frac{i\hbar}{2m}\left(\Psi\frac{\partial\Psi^*}{\partial x}-\Psi^*\frac{\partial\Psi}{\partial x}\right),\quad\frac{\partial|\Psi|^2}{\partial t}=-\frac{\partial J}{\partial x}`]
  ],
  toolkit:[
    String.raw`Normalize first: almost every problem starts with $\int|\Psi|^2=1$.`,
    String.raw`Exploit symmetry: odd integrands over symmetric intervals vanish.`,
    String.raw`Real wave functions (at one instant) have $\langle p\rangle=0$.`,
    String.raw`For $\langle p^2\rangle$ use $\hbar^2\int|\partial_x\Psi|^2dx$ — it avoids second derivatives of kinks.`,
    String.raw`Gaussian integrals: $\int e^{-ax^2}dx=\sqrt{\pi/a}$, $\int x^2e^{-ax^2}dx=\frac{1}{2a}\sqrt{\pi/a}$.`
  ]},
{ id:'2', title:'Time-Independent Schrödinger Equation', part:'I · Theory',
  big:String.raw`For time-independent $V$, separate variables: $\Psi=\psi(x)e^{-iEt/\hbar}$. Solve the TISE $H\psi=E\psi$ for the allowed energies, then build any state as a superposition $\sum c_n\psi_ne^{-iE_nt/\hbar}$. You meet the core 1D systems: infinite well, harmonic oscillator, free particle, delta potential, finite well.`,
  formulas:[
    ['TISE', String.raw`-\frac{\hbar^2}{2m}\psi''+V\psi=E\psi`],
    ['General solution', String.raw`\Psi(x,t)=\sum_nc_n\psi_n(x)e^{-iE_nt/\hbar},\quad c_n=\int\psi_n^*\Psi(x,0)dx`],
    ['Infinite well', String.raw`\psi_n=\sqrt{\tfrac2a}\sin\tfrac{n\pi x}{a},\quad E_n=\frac{n^2\pi^2\hbar^2}{2ma^2}`],
    ['Oscillator energies', String.raw`E_n=\left(n+\tfrac12\right)\hbar\omega`],
    ['Ladder operators', String.raw`a_\pm=\frac{1}{\sqrt{2\hbar m\omega}}(\mp ip+m\omega x),\quad a_+\psi_n=\sqrt{n+1}\psi_{n+1},\ a_-\psi_n=\sqrt n\psi_{n-1}`],
    ['x and p via ladders', String.raw`x=\sqrt{\tfrac{\hbar}{2m\omega}}(a_++a_-),\quad p=i\sqrt{\tfrac{\hbar m\omega}{2}}(a_+-a_-)`],
    ['Oscillator ground state', String.raw`\psi_0=\left(\frac{m\omega}{\pi\hbar}\right)^{1/4}e^{-m\omega x^2/2\hbar}`],
    ['Free particle', String.raw`\Psi(x,t)=\frac{1}{\sqrt{2\pi}}\int\phi(k)e^{i(kx-\hbar k^2t/2m)}dk,\quad\phi(k)=\frac1{\sqrt{2\pi}}\int\Psi(x,0)e^{-ikx}dx`],
    ['Delta well', String.raw`V=-\alpha\delta(x):\ \psi=\frac{\sqrt{m\alpha}}{\hbar}e^{-m\alpha|x|/\hbar^2},\ E=-\frac{m\alpha^2}{2\hbar^2}`],
    ['Derivative jump at a delta', String.raw`\Delta\psi'=\frac{2m}{\hbar^2}\lim_{\epsilon\to0}\int_{-\epsilon}^{\epsilon}V\psi\,dx`],
    ['Finite well (even)', String.raw`\tan z=\sqrt{(z_0/z)^2-1},\quad z=la,\ z_0=\frac a\hbar\sqrt{2mV_0}`],
    ['Transmission (finite well)', String.raw`T^{-1}=1+\frac{V_0^2}{4E(E+V_0)}\sin^2\left(\frac{2a}{\hbar}\sqrt{2m(E+V_0)}\right)`]
  ],
  toolkit:[
    String.raw`Expansion problems: use Fourier's trick $c_n=\langle\psi_n|\Psi(0)\rangle$ and $\sum|c_n|^2=1$; $\langle H\rangle=\sum|c_n|^2E_n$.`,
    String.raw`Oscillator expectation values: always use ladder operators, never integrate Hermite polynomials.`,
    String.raw`Bound states: match $\psi$ and $\psi'$ at every boundary (except $\psi'$ at delta functions/infinite walls).`,
    String.raw`Scattering: incoming $Ae^{ikx}$, reflected $Be^{-ikx}$, transmitted $Fe^{ikx}$; $R=|B/A|^2$, $T=|F/A|^2\times$(velocity ratio).`,
    String.raw`Transcendental equations: plot both sides (Plotter tool) and read intersections.`
  ]},
{ id:'3', title:'Formalism', part:'I · Theory',
  big:String.raw`States are vectors in Hilbert space; observables are hermitian operators. Measurement yields an eigenvalue with probability $|\langle e_n|\Psi\rangle|^2$. Non-commuting observables obey a generalized uncertainty principle. Dirac notation turns all of this into linear algebra.`,
  formulas:[
    ['Inner product', String.raw`\langle f|g\rangle=\int f^*g\,dx`],
    ['Hermitian', String.raw`\langle f|\hat Qg\rangle=\langle\hat Qf|g\rangle`],
    ['Generalized statistical interpretation', String.raw`P(q_n)=|\langle f_n|\Psi\rangle|^2`],
    ['Generalized uncertainty', String.raw`\sigma_A^2\sigma_B^2\ge\left(\frac{1}{2i}\langle[\hat A,\hat B]\rangle\right)^2`],
    ['Canonical commutator', String.raw`[x,p]=i\hbar`],
    ['Time evolution of <Q>', String.raw`\frac{d\langle Q\rangle}{dt}=\frac{i}{\hbar}\langle[\hat H,\hat Q]\rangle+\left\langle\frac{\partial\hat Q}{\partial t}\right\rangle`],
    ['Energy–time', String.raw`\Delta t\,\Delta E\ge\frac\hbar2,\quad\Delta t=\frac{\sigma_Q}{|d\langle Q\rangle/dt|}`],
    ['Momentum space', String.raw`\Phi(p,t)=\frac{1}{\sqrt{2\pi\hbar}}\int e^{-ipx/\hbar}\Psi(x,t)dx`],
    ['Completeness', String.raw`\sum_n|e_n\rangle\langle e_n|=1`],
    ['Commutator identities', String.raw`[AB,C]=A[B,C]+[A,C]B,\quad[f(x),p]=i\hbar f'(x)`]
  ],
  toolkit:[
    String.raw`To find possible measurement results: find eigenvalues; probabilities = squared overlaps with eigenvectors.`,
    String.raw`Matrix problems: write $H$ as a matrix in the given basis, diagonalize (Matrix Solver), expand the initial state, attach phases.`,
    String.raw`Commutators: act on a test function $f$ to avoid losing terms.`,
    String.raw`Hermiticity proofs: integrate by parts and check boundary terms.`
  ]},
{ id:'4', title:'Quantum Mechanics in Three Dimensions', part:'I · Theory',
  big:String.raw`For central potentials, $\psi=R(r)Y_\ell^m(\theta,\phi)$. The angular part is universal (spherical harmonics); the radial equation looks like a 1D problem with an effective potential. Hydrogen gives $E_n=-13.6/n^2$ eV. Angular momentum and spin share one algebra; adding them uses Clebsch–Gordan coefficients.`,
  formulas:[
    ['Radial equation', String.raw`-\frac{\hbar^2}{2m}u''+\left[V+\frac{\hbar^2\ell(\ell+1)}{2mr^2}\right]u=Eu,\quad u=rR`],
    ['Bohr energies', String.raw`E_n=-\frac{m}{2\hbar^2}\left(\frac{e^2}{4\pi\epsilon_0}\right)^2\frac{1}{n^2}=\frac{-13.6\text{ eV}}{n^2}`],
    ['Bohr radius', String.raw`a=\frac{4\pi\epsilon_0\hbar^2}{me^2}=0.529\times10^{-10}\text{ m}`],
    ['Ground state', String.raw`\psi_{100}=\frac{1}{\sqrt{\pi a^3}}e^{-r/a}`],
    ['Angular momentum', String.raw`L^2Y_\ell^m=\hbar^2\ell(\ell+1)Y_\ell^m,\quad L_zY_\ell^m=\hbar mY_\ell^m`],
    ['Commutators', String.raw`[L_x,L_y]=i\hbar L_z,\quad[L^2,L_i]=0`],
    ['Ladder', String.raw`L_\pm f_\ell^m=\hbar\sqrt{\ell(\ell+1)-m(m\pm1)}f_\ell^{m\pm1}`],
    ['Pauli matrices', String.raw`\sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix},\ \sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\ \sigma_z=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\ \mathbf S=\tfrac\hbar2\boldsymbol\sigma`],
    ['Larmor precession', String.raw`H=-\gamma\mathbf B\cdot\mathbf S,\quad\omega=\gamma B_0`],
    ['Adding angular momenta', String.raw`|s\,m\rangle=\sum C^{s_1s_2s}_{m_1m_2m}|s_1m_1\rangle|s_2m_2\rangle,\quad s=|s_1-s_2|,\ldots,s_1+s_2`],
    ['Minimal coupling', String.raw`H=\frac{1}{2m}(\mathbf p-q\mathbf A)^2+q\varphi`]
  ],
  toolkit:[
    String.raw`Radial integrals: $\int_0^\infty r^ne^{-r/b}dr=n!\,b^{n+1}$.`,
    String.raw`Probability between $r$ and $r+dr$: $|R|^2r^2dr$ (don't forget $r^2$).`,
    String.raw`Spin problems: write the spinor, normalize, project onto eigenspinors.`,
    String.raw`Use the Clebsch–Gordan table, not brute force, for combining angular momenta.`
  ]},
{ id:'5', title:'Identical Particles', part:'I · Theory',
  big:String.raw`Identical particles must have totally symmetric (bosons) or antisymmetric (fermions) wave functions. This produces "exchange forces", the Pauli principle, the structure of the periodic table, and — in solids — the Fermi gas and band structure.`,
  formulas:[
    ['(Anti)symmetrization', String.raw`\psi_\pm=\frac{1}{\sqrt2}[\psi_a(1)\psi_b(2)\pm\psi_b(1)\psi_a(2)]`],
    ['Exchange effect', String.raw`\langle(x_1-x_2)^2\rangle_\pm=\langle x^2\rangle_a+\langle x^2\rangle_b-2\langle x\rangle_a\langle x\rangle_b\mp2|\langle x\rangle_{ab}|^2`],
    ['Reduced mass', String.raw`\mu=\frac{m_1m_2}{m_1+m_2}`],
    ['Fermi energy', String.raw`E_F=\frac{\hbar^2}{2m}(3\pi^2\rho)^{2/3}`],
    ['Total energy', String.raw`E_{tot}=\frac35NE_F`],
    ['Degeneracy pressure', String.raw`P=\frac23\frac{E_{tot}}{V}`],
    ['Dirac comb', String.raw`\cos(qa)=\cos(ka)+\frac{m\alpha}{\hbar^2k}\sin(ka)`]
  ],
  toolkit:[
    String.raw`Spin-1/2 pairs: symmetric space × singlet, or antisymmetric space × triplet.`,
    String.raw`Count states carefully: list single-particle states, then allowed occupations.`,
    String.raw`Fermi-gas problems: get $\rho$ (electrons per volume) first, then plug into $E_F$.`
  ]},
{ id:'6', title:'Symmetries & Conservation Laws', part:'I · Theory',
  big:String.raw`Symmetry operations (translations, parity, rotations, time translation) are unitary operators. If one commutes with $H$, the corresponding quantity is conserved and energy eigenstates can be labeled by it. Symmetry also explains degeneracies and selection rules (Wigner–Eckart theorem).`,
  formulas:[
    ['Translation', String.raw`\hat T(a)=e^{-ia\hat p/\hbar},\quad\hat T^\dagger\hat x\hat T=\hat x+a`],
    ['Rotation', String.raw`\hat R_{\mathbf n}(\varphi)=e^{-i\varphi\,\mathbf n\cdot\hat{\mathbf L}/\hbar}`],
    ['Parity', String.raw`\hat\Pi\psi(\mathbf r)=\psi(-\mathbf r),\quad\hat\Pi\psi_{n\ell m}=(-1)^\ell\psi_{n\ell m}`],
    ['Conservation', String.raw`[\hat H,\hat Q]=0\Rightarrow\frac{d\langle Q\rangle}{dt}=0`],
    ['Bloch theorem', String.raw`\psi(x+a)=e^{iqa}\psi(x)`],
    ['Heisenberg picture', String.raw`\hat Q_H(t)=\hat U^\dagger\hat Q\hat U,\quad\frac{d\hat Q_H}{dt}=\frac{i}{\hbar}[\hat H,\hat Q_H]`],
    ['Laporte rule', String.raw`\langle n'\ell'm'|\mathbf r|n\ell m\rangle=0\text{ unless }\ell'-\ell\text{ odd}`],
    ['Vector selection rules', String.raw`\Delta\ell=0,\pm1;\ \Delta m=0,\pm1`]
  ],
  toolkit:[
    String.raw`Selection-rule problems: check parity first, then $\Delta m$, then Wigner–Eckart.`,
    String.raw`To prove an operator identity, act on a test function or expand in a power series.`
  ]},
{ id:'7', title:'Time-Independent Perturbation Theory', part:'II · Applications',
  big:String.raw`Split $H=H^0+H'$ with $H^0$ solvable. Energies shift by $\langle H'\rangle$ at first order and by a sum over intermediate states at second order. With degeneracy, diagonalize $H'$ within the degenerate subspace first ("good" states). Applications: fine structure, Zeeman effect, hyperfine splitting.`,
  formulas:[
    ['First-order energy', String.raw`E_n^1=\langle\psi_n^0|H'|\psi_n^0\rangle`],
    ['First-order state', String.raw`\psi_n^1=\sum_{m\ne n}\frac{\langle\psi_m^0|H'|\psi_n^0\rangle}{E_n^0-E_m^0}\psi_m^0`],
    ['Second-order energy', String.raw`E_n^2=\sum_{m\ne n}\frac{|\langle\psi_m^0|H'|\psi_n^0\rangle|^2}{E_n^0-E_m^0}`],
    ['Degenerate (2-fold)', String.raw`E_\pm^1=\frac12\left[W_{aa}+W_{bb}\pm\sqrt{(W_{aa}-W_{bb})^2+4|W_{ab}|^2}\right]`],
    ['Fine structure', String.raw`E_{nj}^1=\frac{(E_n)^2}{2mc^2}\left(3-\frac{4n}{j+1/2}\right)`],
    ['Weak-field Zeeman', String.raw`E_Z^1=\mu_Bg_JB_{ext}m_j,\quad g_J=1+\frac{j(j+1)-\ell(\ell+1)+3/4}{2j(j+1)}`],
    ['Strong-field Zeeman', String.raw`E=-\frac{13.6\text{ eV}}{n^2}+\mu_BB_{ext}(m_\ell+2m_s)`],
    ['Hyperfine (21 cm)', String.raw`\Delta E=\frac{4g_p\hbar^4}{3m_p^2m_e^2c^2a^4}=5.88\times10^{-6}\text{ eV}`],
    ['Useful hydrogen averages', String.raw`\left\langle\tfrac1r\right\rangle=\tfrac{1}{n^2a},\ \left\langle\tfrac1{r^2}\right\rangle=\tfrac{1}{(\ell+1/2)n^3a^2},\ \left\langle\tfrac1{r^3}\right\rangle=\tfrac{1}{\ell(\ell+\frac12)(\ell+1)n^3a^3}`],
    ['Feynman–Hellmann', String.raw`\frac{\partial E_n}{\partial\lambda}=\left\langle\psi_n\left|\frac{\partial H}{\partial\lambda}\right|\psi_n\right\rangle`]
  ],
  toolkit:[
    String.raw`Check degeneracy first. If degenerate, build the $W$ matrix and diagonalize.`,
    String.raw`Many matrix elements vanish by parity or $\Delta m$ — look before you integrate.`,
    String.raw`For oscillator perturbations, use ladder operators for $\langle m|x^k|n\rangle$.`
  ]},
{ id:'8', title:'The Variational Principle', part:'II · Applications',
  big:String.raw`For any normalized trial function, $\langle H\rangle\ge E_{gs}$. Pick a trial function with adjustable parameters, compute $\langle H\rangle$, and minimize. Applications: helium, H₂⁺, H₂ (chemical bonding).`,
  formulas:[
    ['Variational principle', String.raw`E_{gs}\le\langle\psi|H|\psi\rangle`],
    ['Helium with screening', String.raw`\langle H\rangle=\left[2Z^2-\tfrac{27}{4}Z\right]E_1\ \Rightarrow\ Z=\tfrac{27}{16},\ \langle H\rangle_{min}\approx-77.5\text{ eV}`],
    ['Kinetic energy (safe form)', String.raw`\langle T\rangle=\frac{\hbar^2}{2m}\int|\nabla\psi|^2d^3r`]
  ],
  toolkit:[
    String.raw`Choose trial functions that satisfy the boundary conditions and the symmetry of the ground state.`,
    String.raw`Compute $\langle T\rangle$ via $|\psi'|^2$ to handle kinks automatically.`,
    String.raw`For excited states, make the trial function orthogonal to the ground state (e.g. odd parity).`
  ]},
{ id:'9', title:'The WKB Approximation', part:'II · Applications',
  big:String.raw`When the potential varies slowly compared with the wavelength, $\psi\approx\frac{C}{\sqrt p}e^{\pm\frac{i}{\hbar}\int p\,dx}$. This gives quantization conditions for bound states and exponential tunneling rates (alpha decay).`,
  formulas:[
    ['Local momentum', String.raw`p(x)=\sqrt{2m[E-V(x)]}`],
    ['Two vertical walls', String.raw`\int_0^ap\,dx=n\pi\hbar`],
    ['One wall, one turning point', String.raw`\int_0^{x_2}p\,dx=\left(n-\tfrac14\right)\pi\hbar`],
    ['Two turning points', String.raw`\int_{x_1}^{x_2}p\,dx=\left(n-\tfrac12\right)\pi\hbar`],
    ['Tunneling', String.raw`T\approx e^{-2\gamma},\quad\gamma=\frac1\hbar\int_0^a|p(x)|dx`],
    ['Gamow factor', String.raw`\gamma\approx K_1\frac{Z}{\sqrt E}-K_2\sqrt{Zr_1}`]
  ],
  toolkit:[
    String.raw`Identify the turning points ($E=V$) and the type of boundaries before choosing the quantization rule.`,
    String.raw`Many WKB integrals reduce to $\int\sqrt{1-u^2}du=\pi/4$ or Beta functions.`
  ]},
{ id:'10', title:'Scattering', part:'II · Applications',
  big:String.raw`An incident plane wave scatters into an outgoing spherical wave with amplitude $f(\theta)$; $D(\theta)=|f|^2$. Partial-wave analysis (phase shifts) works best at low energy; the Born approximation (Fourier transform of $V$) works for weak potentials.`,
  formulas:[
    ['Asymptotic form', String.raw`\psi\approx A\left[e^{ikz}+f(\theta)\frac{e^{ikr}}{r}\right]`],
    ['Cross sections', String.raw`D(\theta)=|f(\theta)|^2,\quad\sigma=\int D\,d\Omega`],
    ['Partial waves', String.raw`f=\frac1k\sum_\ell(2\ell+1)e^{i\delta_\ell}\sin\delta_\ell P_\ell(\cos\theta),\quad\sigma=\frac{4\pi}{k^2}\sum(2\ell+1)\sin^2\delta_\ell`],
    ['Born approximation', String.raw`f(\theta)\approx-\frac{2m}{\hbar^2\kappa}\int_0^\infty rV(r)\sin(\kappa r)dr,\quad\kappa=2k\sin\frac\theta2`],
    ['Low-energy Born', String.raw`f\approx-\frac{m}{2\pi\hbar^2}\int V(\mathbf r)d^3r`],
    ['Optical theorem', String.raw`\sigma=\frac{4\pi}{k}\mathrm{Im}f(0)`]
  ],
  toolkit:[
    String.raw`Low energy ($ka\ll1$): keep only $\ell=0$.`,
    String.raw`Born integrals for spherically symmetric $V$: use the $\sin(\kappa r)$ formula.`
  ]},
{ id:'11', title:'Quantum Dynamics', part:'II · Applications',
  big:String.raw`With time-dependent perturbations, expand in unperturbed states with time-dependent coefficients. First-order theory gives transition probabilities; sinusoidal perturbations near resonance lead to absorption, stimulated and spontaneous emission, Fermi's golden rule, and selection rules. Slow changes obey the adiabatic theorem (dynamic + Berry phases).`,
  formulas:[
    ['First-order amplitude', String.raw`c_b(t)\approx-\frac i\hbar\int_0^tH'_{ba}(t')e^{i\omega_0t'}dt'`],
    ['Sinusoidal perturbation', String.raw`P_{a\to b}(t)\approx\frac{|V_{ab}|^2}{\hbar^2}\frac{\sin^2[(\omega_0-\omega)t/2]}{(\omega_0-\omega)^2}`],
    ['Rabi formula', String.raw`P_{a\to b}=\left(\frac{|V_{ab}|}{\hbar\Omega}\right)^2\sin^2\frac{\Omega t}{2},\ \Omega=\sqrt{(\omega-\omega_0)^2+|V_{ab}|^2/\hbar^2}`],
    ['Spontaneous emission rate', String.raw`A=\frac{\omega^3|\boldsymbol{\wp}|^2}{3\pi\epsilon_0\hbar c^3},\quad\boldsymbol\wp=q\langle b|\mathbf r|a\rangle`],
    ['Fermi golden rule', String.raw`R_{i\to f}=\frac{2\pi}{\hbar}|V_{fi}|^2\rho(E_f)`],
    ['Selection rules', String.raw`\Delta\ell=\pm1,\quad\Delta m=0,\pm1`],
    ['Adiabatic phases', String.raw`\theta_n=-\frac1\hbar\int_0^tE_n\,dt',\quad\gamma_n=i\int\langle\psi_n|\nabla_R\psi_n\rangle\cdot d\mathbf R`]
  ],
  toolkit:[
    String.raw`Two-level problems: write the coupled ODEs for $c_a$, $c_b$; differentiate once to decouple.`,
    String.raw`Sudden approximation: the wave function doesn't change; expand it in the new eigenstates.`,
    String.raw`Lifetime $\tau=1/\sum A$ over all allowed decay channels.`
  ]},
{ id:'12', title:'Afterword', part:'II · Applications',
  big:String.raw`Interpretation: EPR, Bell's theorem (no local hidden variables), density matrices for mixed states, no-cloning, and Schrödinger's cat.`,
  formulas:[
    ['Singlet correlation', String.raw`\langle(\mathbf S_1\cdot\mathbf a)(\mathbf S_2\cdot\mathbf b)\rangle=-\frac{\hbar^2}4\cos\theta`],
    ['Bell inequality', String.raw`|P(\mathbf a,\mathbf b)-P(\mathbf a,\mathbf c)|\le1+P(\mathbf b,\mathbf c)`],
    ['Density matrix', String.raw`\hat\rho=\sum_kp_k|\psi_k\rangle\langle\psi_k|,\quad\langle A\rangle=\mathrm{Tr}(\hat\rho\hat A)`],
    ['Evolution', String.raw`i\hbar\frac{d\hat\rho}{dt}=[\hat H,\hat\rho]`],
    ['Purity', String.raw`\mathrm{Tr}\,\rho^2\le1\ (=1\text{ iff pure})`]
  ],
  toolkit:[String.raw`Spin-1/2 density matrices: $\rho=\frac12(1+\mathbf a\cdot\boldsymbol\sigma)$ with Bloch vector $|\mathbf a|\le1$.`]},
{ id:'A', title:'Appendix: Linear Algebra', part:'Appendix',
  big:String.raw`Vectors, inner products, matrices, changes of basis, eigenvalue problems, and hermitian/unitary transformations — the mathematical backbone of Chapter 3.`,
  formulas:[
    ['Schwarz inequality', String.raw`|\langle\alpha|\beta\rangle|^2\le\langle\alpha|\alpha\rangle\langle\beta|\beta\rangle`],
    ['Hermitian conjugate', String.raw`T^\dagger=\tilde T^*,\quad(ST)^\dagger=T^\dagger S^\dagger`],
    ['Similarity', String.raw`T_f=ST_eS^{-1}`],
    ['Characteristic equation', String.raw`\det(T-\lambda I)=0`],
    ['Invariants', String.raw`\mathrm{Tr}\,T=\sum\lambda_i,\quad\det T=\prod\lambda_i`]
  ],
  toolkit:[String.raw`Use the Matrix Solver to check eigenvalues, determinants and inverses.`]}
];
QM.constants = [
  ['\\hbar','1.054571817\\times10^{-34}','J·s'],['h','6.62607015\\times10^{-34}','J·s'],['c','2.99792458\\times10^{8}','m/s'],
  ['m_e','9.1093837\\times10^{-31}','kg'],['m_p','1.67262192\\times10^{-27}','kg'],['e','1.602176634\\times10^{-19}','C'],
  ['\\epsilon_0','8.8541878\\times10^{-12}','C²/J·m'],['k_B','1.380649\\times10^{-23}','J/K'],['a_0','5.29177\\times10^{-11}','m'],
  ['E_1','-13.6057','eV'],['\\alpha','1/137.036',''],['\\mu_B','5.78838\\times10^{-5}','eV/T'],['m_ec^2','0.51100','MeV'],
  ['\\hbar c','197.327','MeV·fm'],['G','6.674\\times10^{-11}','N·m²/kg²']
];
QM.integrals = [
  String.raw`\int_0^\infty x^ne^{-x/a}dx=n!\,a^{n+1}`,
  String.raw`\int_0^\infty x^{2n}e^{-x^2/a^2}dx=\sqrt\pi\frac{(2n)!}{n!}\left(\frac a2\right)^{2n+1}`,
  String.raw`\int_0^\infty x^{2n+1}e^{-x^2/a^2}dx=\frac{n!}{2}a^{2n+2}`,
  String.raw`\int_{-\infty}^\infty e^{-ax^2+bx}dx=\sqrt{\frac\pi a}e^{b^2/4a}`,
  String.raw`\int x\sin(ax)dx=\frac{\sin ax}{a^2}-\frac{x\cos ax}{a}`,
  String.raw`\int x^2\sin^2(ax)\,dx=\frac{x^3}6-\left(\frac{x^2}{4a}-\frac1{8a^3}\right)\sin2ax-\frac{x\cos2ax}{4a^2}`,
  String.raw`\int_0^a\sin^2\frac{n\pi x}{a}dx=\frac a2,\quad\int_0^ax\sin^2\frac{n\pi x}adx=\frac{a^2}4`,
  String.raw`\int_0^a\sin\frac{n\pi x}a\sin\frac{m\pi x}adx=\frac a2\delta_{nm}`,
  String.raw`\int_{-\infty}^\infty\frac{dx}{(x^2+a^2)^2}=\frac{\pi}{2a^3},\quad\int_{-\infty}^\infty\frac{x^2dx}{(x^2+a^2)^2}=\frac\pi{2a}`,
  String.raw`\int_0^\infty\frac{x^{s-1}}{e^x-1}dx=\Gamma(s)\zeta(s)`
];
