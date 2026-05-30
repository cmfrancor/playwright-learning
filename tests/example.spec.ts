import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://codepen.io/');
  await page.getByRole('link', { name: 'Search Pens' }).click();
  await expect(page).toHaveURL('https://codepen.io/search/pens?q=');
  
});
