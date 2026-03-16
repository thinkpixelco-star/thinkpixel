import fs from 'fs';
import puppeteer from 'puppeteer';

(async () => {
    try {
        const browser = await puppeteer.launch({
            headless: "new",
            executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
        });
        const page = await browser.newPage();
        await page.goto('http://localhost:5174');
        await new Promise(r => setTimeout(r, 3000));

        const html = await page.evaluate(() => {
            const viewer = document.querySelector('spline-viewer');
            if (viewer && viewer.shadowRoot) {
                return viewer.shadowRoot.innerHTML;
            }
            return 'Not found';
        });

        fs.writeFileSync('shadow_dom.html', html);
        console.log('Shadow DOM saved');
        await browser.close();
    } catch (e) {
        console.error(e);
    }
})();
