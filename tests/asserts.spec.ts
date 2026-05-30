import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://uitestingplayground.com/textinput');
  // await page.getByRole('textbox', { name: 'Set New Button Name' })
  await expect(page.locator('#newButtonName')).toBeVisible;
  await page.locator('#newButtonName').fill('Mauro');
  await page.pause();

  await page.locator('#updatingButton').click();

  await expect(page.locator('#updatingButton')).toContainText('Mauro');
});