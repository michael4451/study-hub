# Quantum Workbench

A study app for *Introduction to Quantum Mechanics* (Griffiths & Schroeter, 3rd ed.) — all 491 problems (chapters 1–12 + Appendix).

## Start it
Double-click **Start Quantum Workbench.bat**. It runs a tiny local server (Node.js) and opens
`http://localhost:8642/app/index.html` with your PDF loaded automatically. Keep the black window open while you study.

No Node? Open `app/index.html` directly and pick the PDF once (it's remembered in that browser).
An internet connection is needed the first time for the math and PDF libraries.

## What's inside
- **Problem view** — the book page with the problem marked, plus a hint → steps → answer check you reveal one at a time,
  a notes area with live LaTeX, and status tracking (not started / working / stuck / solved, plus stars).
- **Chapters** — the big picture, a problem-solving toolkit, key equations, and section links into the book.
- **Tools** — plotter with root finder & integrator, matrix-method Schrödinger solver, "wag the dog" shooting solver,
  complex matrix calculator (eigenvalues/vectors, det, inverse, commutators), JavaScript sandbox, unit converter.
- **Formula sheet**, search across all problems, random-problem picker, day streak.

Progress is saved in your browser; use **Backup / Restore** in the sidebar to keep a copy.

Hints and answer checks were written for this app — not taken from the official solutions manual. If an answer check
disagrees with your careful work, trust your work and double-check both.
