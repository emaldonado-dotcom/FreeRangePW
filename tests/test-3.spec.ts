import { test, expect } from '@playwright/test';

test.describe('Navegacion en The Internet (Herokuapp)', () => {
  test('Navegacion a la sección "Add/Remove Elements"', async ({ page }) => {

    await test.step('Estando en la web principal de The Internet', async () => {
      console.log('➡️ Abriendo https://the-internet.herokuapp.com/');
      await page.goto('https://the-internet.herokuapp.com/', { waitUntil: 'domcontentloaded', timeout: 60000 });
      await expect(page).toHaveTitle(/The Internet/i);
    });

    await test.step('Cuando hago click en "Add/Remove Elements"', async () => {
      console.log('🖱️ Haciendo click en el link "Add/Remove Elements"');
      const link = page.getByRole('link', { name: 'Add/Remove Elements' });
      await expect(link).toBeVisible();
      await link.click();
      await page.waitForURL('**/add_remove_elements/');
    });

    await test.step('Verifico que la sección se cargó correctamente', async () => {
      const heading = page.locator('h3', { hasText: 'Add/Remove Elements' });
      await expect(heading).toBeVisible();
      console.log('✅ Sección cargada correctamente');
    });

  });
});

