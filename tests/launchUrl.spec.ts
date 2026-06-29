import {test, expect} from '@playwright/test';

test('launch Ndosi Dev Url',async ({page}) => {
    await page.goto('https://ndosisimplifiedautomation.vercel.app/');
    
    await expect(page).toHaveTitle('Ndosi Test Automation');

});