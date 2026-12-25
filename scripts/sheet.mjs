// Tiles screenshots into one contact sheet: node scripts/sheet.mjs out.png columns width file...
import { readFileSync } from 'node:fs';
import { webkit } from '@playwright/test';

const [out, cols, width, ...files] = process.argv.slice(2);
const browser = await webkit.launch();
const page = await browser.newPage({ viewport: { width: cols * width, height: 400 } });
const cells = files.map((f) => `<img style="width:${width}px;display:block" src="data:image/png;base64,${readFileSync(f, 'base64')}">`).join('');
await page.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(${cols},${width}px)">${cells}`);
await page.screenshot({ path: out, fullPage: true });
await browser.close();
