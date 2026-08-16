import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';

const SCREENSHOT_DIR = path.resolve('public/screenshots');
if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

// Find Chrome/Edge on Windows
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

async function capture() {
  const browser = await puppeteer.launch({
    executablePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();

  // 1. Desktop Dark Mode (1600x960)
  await page.setViewport({ width: 1600, height: 960, deviceScaleFactor: 2 });
  await page.goto('http://localhost:3002/', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 1200));

  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, 'cockpit-dark.png'),
    type: 'png',
  });
  console.log('Saved: cockpit-dark.png');

  // 2. Desktop Light Mode
  await page.evaluate(() => {
    const themeBtn = document.querySelector('button[aria-label="Toggle Theme"]');
    if (themeBtn) themeBtn.click();
  });
  await new Promise((r) => setTimeout(r, 600));

  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, 'cockpit-light.png'),
    type: 'png',
  });
  console.log('Saved: cockpit-light.png');

  // Switch back to dark for mobile & other captures
  await page.evaluate(() => {
    const themeBtn = document.querySelector('button[aria-label="Toggle Theme"]');
    if (themeBtn) themeBtn.click();
  });

  // 3. Mobile View (iPhone 16 Pro Max: 440 x 956)
  await page.setViewport({ width: 440, height: 956, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  await page.goto('http://localhost:3002/', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 1000));

  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, 'mobile-view.png'),
    type: 'png',
  });
  console.log('Saved: mobile-view.png');

  // 4. Science Biophysics Guide Dialog
  await page.setViewport({ width: 1400, height: 900, deviceScaleFactor: 2 });
  await page.goto('http://localhost:3002/', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 600));

  await page.evaluate(() => {
    const guideBtn = document.querySelector('button[aria-label="Science Guide"]');
    if (guideBtn) guideBtn.click();
  });
  await new Promise((r) => setTimeout(r, 600));

  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, 'science-guide.png'),
    type: 'png',
  });
  console.log('Saved: science-guide.png');

  await browser.close();
  console.log('All screenshots captured successfully in high-res!');
}

capture().catch(console.error);
