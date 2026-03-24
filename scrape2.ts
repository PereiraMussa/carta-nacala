import { chromium } from 'playwright';
import fs from 'fs';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  // Intercept requests to find image
  let imgUrl = '';
  page.on('response', async (response) => {
    const url = response.url();
    if (url.includes('.jpg') || url.includes('.png') || url.includes('thumb_show')) {
      console.log("Found image response:", url);
      if (url.includes('thumb_show') || url.includes('files.fm/f/')) {
        imgUrl = url;
      }
    }
  });

  try {
    await page.goto('https://files.fm/u/8zqxp86ech', { waitUntil: 'domcontentloaded', timeout: 15000 });
    await page.waitForTimeout(5000);
  } catch (e) {
    console.log("Timeout, but checking if we got the image...");
  }
  
  const html = await page.content();
  fs.writeFileSync('page3.html', html);
  
  console.log("Final imgUrl:", imgUrl);
  await browser.close();
})();
