import { test, expect } from '@playwright/test';

test.describe('Smoke tests', () => {
  test('app loads successfully', async ({ page }) => {
    await page.goto('https://ecomunity.cl');
    await expect(page).toHaveTitle(/Sistema de Administración de Condominios/);
    await expect(page.locator('#root')).toBeVisible();
  });

  test('API is reachable', async ({ request }) => {
    const response = await request.get('https://api.ecomunity.cl/rest/v1/');
    expect(response.status()).toBe(200);
  });
});