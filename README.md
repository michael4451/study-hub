# Study Hub

One home screen for all the study apps. It works offline, keeps progress on the device, and reads the book PDFs from the device (they are never uploaded).

| App | Folder | Book it needs |
|---|---|---|
| OChem Studio | `Organic Chemistry Learning App/` | `Paula Yurkanis Bruice - Organic chemistry-Pearson (2017).pdf` (the whole book, one file) |
| לומדים ביוכימיה | `Biochemistry App/` | `ביוכימיה א.pdf`, `ביוכימיה ב.pdf` |
| Quantum Workbench | `Quantum Mechanics App/` | `Introduction to Quantum Mechanics.pdf` |
| Orbital Lab | `Chemistry Helpful App/` | none |
| Bioinformatics | (app not built yet) | `Bioinformatics.pdf`, readable in the hub's book reader |

## Publish to GitHub Pages
1. Rebuild the offline file list after any change: `node tools/build-sw.mjs`
2. Push this folder to a GitHub repository. `.gitignore` keeps all PDFs and the packed `app/book/` files out of it.
3. In the repository, go to Settings → Pages → Deploy from a branch → `main` / root.

## On the iPad
1. Open the Pages URL in Safari → Share → **Add to Home Screen**.
2. Open **Study Hub** from the Home Screen. Under *Books on this device*, tap **Choose PDF…** for each book and pick it in the Files app. Each book is copied into the app's storage once.
3. Make a backup now and then under *Progress* → **Save backup file**. **Restore from file** loads it back. It also accepts the single-app backups the apps make themselves.

The Home Screen app has its own storage, separate from Safari. Load the books from inside the installed app.

## How it fits together
- `index.html` is the home page: app cards, the book library, and backup/restore.
- `shared/hub.js` is added to every app. It shows the floating **Home** button and turns on offline mode.
- `shared/books.js` lists the books and where each one is stored on the device (IndexedDB).
- `shared/viewer.html` is the book reader for the Biochemistry and Bioinformatics books. It reads large PDFs piece by piece, so 800 MB books open on an iPad.
- `sw.js` is the service worker that keeps every app available offline.
