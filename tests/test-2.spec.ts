import { test, expect } from '@playwright/test';

test.describe('Navegacion en MercadoLibre', () => {
  test('Navegacion a la sección Ofertas', async ({ page }) => {

    await test.step('Estando en la web principal de MercadoLibre', async () => {
      await page.goto('https://www.mercadolibre.com.ar/');
      await expect(page).toHaveTitle(/Mercado Libre Argentina - Envíos Gratis en el día/i);
    });

    await test.step('Cuando hago click en "Ofertas"', async () => {
      // Click en el link "Ofertas"
      await page.locator('a[title="Ofertas"]').click();

      // Esperar que aparezca un elemento característico de la sección Ofertas
      // Por ejemplo, el título h1 de la sección
      await page.locator('h1', { hasText: 'Ofertas' }).waitFor({ state: 'visible', timeout: 60000 });
    });

    await test.step('Soy redirigido a la sección de "Ofertas"', async () => {
      // Verificar que el título esté visible
      await expect(page.locator('h1', { hasText: 'Ofertas' })).toBeVisible();
    });

  }, 60000); // Timeout extendido del test a 60s
});