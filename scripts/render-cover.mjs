import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';

const possiblePaths = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
];

const executablePath = possiblePaths.find((p) => fs.existsSync(p));

if (!executablePath) {
  console.error('No Chrome or Edge executable found.');
  process.exit(1);
}

async function renderCover() {
  const browser = await puppeteer.launch({
    executablePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 500, deviceScaleFactor: 2 });

  const svgPath = path.resolve('public/devto-cover.svg');
  const svgContent = fs.readFileSync(svgPath, 'utf8');

  await page.setContent(`
    <!DOCTYPE html>
    <html>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;700;800;900&family=JetBrains+Mono:wght@600&display=swap" rel="stylesheet">
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { background: #020617; overflow: hidden; width: 1200px; height: 500px; }
        </style>
      </head>
      <body>
        ${svgContent}
      </body>
    </html>
  `, { waitUntil: 'networkidle0' });

  await new Promise((r) => setTimeout(r, 1200));

  const outPath = path.resolve('public/devto-cover.png');
  await page.screenshot({
    path: outPath,
    type: 'png',
  });

  console.log(`Rendered high-res DEV.to cover: ${outPath}`);
  await browser.close();
}

renderCover().catch(console.error);
