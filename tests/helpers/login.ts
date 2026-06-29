import type { Page } from '@playwright/test';

export async function loginAsAdmin(page: Page) {
  await page.goto('https://ndosisimplifiedautomation.vercel.app/#practice', { waitUntil: 'domcontentloaded' });

  await page.fill('#login-email', 'admin@gmail.com');
  await page.fill('#login-password', '@12345678');
  await page.evaluate(() => {
    const button = document.getElementById('login-submit') as HTMLButtonElement | null;
    button?.click();
  });

  await page.waitForURL(/#dashboard/);
  await page.locator('.nav-burger').waitFor({ state: 'visible' });
}
