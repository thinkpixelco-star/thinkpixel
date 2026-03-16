import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch({ 
      headless: 'new',
      executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  });
  const page = await browser.newPage();
  
  await page.setViewport({ width: 1440, height: 900 });
  
  await page.goto('http://localhost:5174');
  
  await new Promise(r => setTimeout(r, 6000));
  
  await page.screenshot({ path: 'test_screenshot_4.png' });
  console.log("Screenshot saved to test_screenshot_4.png");
  
  await browser.close();
})();
