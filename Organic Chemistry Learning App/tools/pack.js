// Packs the book PDFs into base64 <script> files so the app works from file:// with no server.
const fs = require('fs'), path = require('path');
const BOOK = path.join(__dirname, '..', 'Book'), OUT = path.join(__dirname, '..', 'app', 'book');
fs.mkdirSync(OUT, { recursive: true });
const files = fs.readdirSync(BOOK).filter(f => f.endsWith('.pdf'));
for (const f of files) {
  let key = null;
  const m = f.match(/^C-(\d\d)/);
  if (m) key = 'C-' + m[1];
  else if (f === 'OC_Answers.pdf') key = 'ANS';
  else if (f === 'OC_Appendices.pdf') key = 'APP';
  else if (f === 'OC_FunctionalGroups.pdf') key = 'FG';
  else if (f === 'OC_Table.pdf') key = 'PT';
  else if (f === 'Molecular Models Tutorial.pdf') key = 'MM';
  if (!key) continue;
  const b64 = fs.readFileSync(path.join(BOOK, f)).toString('base64');
  fs.writeFileSync(path.join(OUT, key + '.js'), `(window.OCPDF=window.OCPDF||{})[${JSON.stringify(key)}]="${b64}";\nwindow.dispatchEvent(new CustomEvent('ocpdf',{detail:${JSON.stringify(key)}}));\n`);
  console.log(key, f);
}
