const { chromium } = await import('@playwright/test');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://admin.globaltechanalytics.in/login');
  await page.fill('input[type=email]', 'user@example.com');
  await page.fill('input[type=password]', 'admin');
  await page.click('button:has-text("Login")');
  await page.waitForTimeout(10000);
  console.log('URL:', await page.url());
  const heading = await page.locator('h1, h2, h3, [role="heading"]').first().innerText();
  console.log('First heading:', heading);
  const bodyText = await page.locator('body').innerText();
  console.log('Body starts:', bodyText.slice(0, 500));
  await browser.close();
})();
