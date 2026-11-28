# OChem Studio

An offline study app for the organic chemistry book in `Book/` (Bruice, 8th ed.).

**To open it:** double-click **`OChem Studio.html`**. It runs in Edge or Chrome and needs no internet and no server.

## What's inside

| Section | What it does |
|---|---|
| **Today** | A daily session that mixes the reviews that are due with new problems, concept checks and reactions from the chapter you're studying. Shows your XP goal, streak and mastery for each chapter. |
| **Problems** | All 2,071 problems in the book (in-chapter and end-of-chapter), each shown exactly as printed. Reveal the book's answer (601 problems have one), or the worked solution for "SOLVED" problems. Then grade yourself: *missed / shaky / got it*. A sketch pad lets you draw structures and curved arrows. |
| **Concepts** | 287 auto-graded questions, each with an explanation, plus 100 key-idea cards across all 28 chapters. Includes a 90-second sprint mode. |
| **Reactions** | 117 reaction cards (substrate + reagents → product, mechanism notes). Use them as flashcards or as "pick the product" quizzes. |
| **Read** | The whole book, rendered offline, with a section index. Chips on each page take you to that page's problems. It remembers where you stopped. Reference material (appendices, functional groups, periodic table) is also here. |
| **Progress** | Activity heatmap and per-chapter mastery. Change your daily goal here, and export or import a backup of your progress. |

Spaced repetition schedules everything: items you miss come back soon, and items you know come back later and later.

**Shortcuts:** Space/Enter = reveal or continue · 1–3 = grade · 1–4 = pick an option · D = sketch pad · S = star · +/− = zoom (reader). The **☾ Pages** toggle inverts the book pages for reading at night.

Progress is saved in the browser's local storage on this computer. Use *Export progress* on the Progress page to back it up or move it.

## Folder layout

- `OChem Studio.html`: the app.
- `app/`: code, styles, pdf.js (Mozilla, Apache-2.0), and the data:
  - `app/data/index.js`: problem positions in the book, generated from the PDFs.
  - `app/data/content/part1–4.js`: hand-written concept questions, key ideas and reactions. Edit these files to add your own.
  - `app/book/*.js`: the book PDFs packed so they load without a server.
- `tools/`: scripts that rebuild the generated data if the PDFs change. They need `npm i pdfjs-dist@3.11.174` in `tools/`:
  1. `node tools/pack.js` repacks `Book/*.pdf` into `app/book/`.
  2. `node tools/dump.js <pdf> <out.json>` dumps text positions for each `C-xx` PDF and `OC_Answers.pdf`, saved as `C-xx.json` / `ANS.json` in one folder.
  3. `node tools/extract.js <that folder> app/data/index.js` rebuilds the problem and answer index.
