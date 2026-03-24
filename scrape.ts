import { chromium } from 'playwright';
import fs from 'fs';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://files.fm/u/8zqxp86ech', { waitUntil: 'networkidle' });
  
  // Wait a bit for cloudflare
  await page.waitForTimeout(5000);
  
  const html = await page.content();
  fs.writeFileSync('page2.html', html);
  
  // Try to find image
  const img = await page.$('img');
  if (img) {
    const src = await img.getAttribute('src');
    console.log("Image src:", src);
  }
  
  await browser.close();
})();
