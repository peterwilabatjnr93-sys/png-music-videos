import { mkdir, copyFile, readFile, writeFile } from 'node:fs/promises';

await mkdir('www', { recursive: true });
for (const file of ['index.html', 'icon.svg', 'manifest.webmanifest', 'sw.js']) {
  await copyFile(file, 'www/' + file);
}

const indexPath = 'www/index.html';
let html = await readFile(indexPath, 'utf8');
if (!html.includes('src="./admob.js"')) {
  html = html.replace('</head>', '  <script src="./admob.js" defer></script>\n</head>');
}
await writeFile(indexPath, html);
console.log('Prepared PNG Music & Culture web assets in www/.');
