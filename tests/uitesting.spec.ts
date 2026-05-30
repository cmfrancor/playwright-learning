import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://uitestingplayground.com/');

  await page.locator('#title');
  await page.locator('.alert');
  await page.locator('a.navbar-brand').click();
  // // await page.getByText('Aristotle').click();
  // await page.locator('text=Aristotle').click();
  // // await page.getByRole('link', { name: 'Resources' }).click();
  // await page.locator('a.nav-link:has-text("Resources")').click();
  // await expect(page.locator('#navbarSupportedContent')).toContainText('Resources');
  // // await page.getByRole('link', { name: 'Home' }).click();
  // await page.locator('a.nav-link:has-text("Home")').click();
  // await expect(page.getByRole('list')).toContainText('Home');
  // // await page.getByRole('link', { name: 'Click', exact: true }).click();
  // await page.locator('div.col-sm a[href="/click"]').click();
  // await page.getByRole('button', { name: 'Button That Ignores DOM Click' }).click();
});