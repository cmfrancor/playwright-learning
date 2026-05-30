import { test, expect } from '@playwright/test';

test('Add items to cart', async ({ page }) => {
  // Visita el sitio web
  await page.goto('https://automationexercise.com/');

  // Haz click en ver más detalles del primer producto
  await page.locator('ul.nav-justified').first().scrollIntoViewIfNeeded();
  await page.locator('ul.nav-justified').first().click();

  // Añade 3 unidades del producto

  await page.locator('#quantity').clear();
  await page.locator('#quantity').fill('3');


  // Haz click en añadir al carrito

  await page.getByRole('button', {name:'Add to cart'}).click();

  // Verifica el modal de success

  await expect(page.locator('.modal-title')).toBeVisible({ timeout: 5000 });
  await expect(page.locator('.modal-title')).toContainText('Added!');

  // Haz click en el botón continue shopping

  await page.getByRole('button', {name: 'Continue Shopping'}).click();

  // Verifica que el modal ya no es visible

  await expect(page.locator('.modal-title')).toBeHidden();
});