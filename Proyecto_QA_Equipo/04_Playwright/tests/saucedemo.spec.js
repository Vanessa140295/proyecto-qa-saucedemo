// @ts-check
// Pruebas automatizadas de SauceDemo. Cada prueba conserva el ID del caso manual (MAN-xx)
// para relacionar su resultado con la matriz de Excel (02_Casos/Casos.xlsx).
// Cada prueba prepara su propio estado: abre el sitio e inicia sesión por su cuenta,
// así que se pueden ejecutar solas, en cualquier orden o en paralelo.
const { test, expect } = require('@playwright/test');

const CLAVE = 'secret_sauce'; // contraseña pública de demostración publicada en la página de inicio de SauceDemo

async function iniciarSesion(page, usuario = 'standard_user', clave = CLAVE) {
  await page.goto('/');
  await page.getByTestId('username').fill(usuario);
  await page.getByTestId('password').fill(clave);
  await page.getByTestId('login-button').click();
}

const precioANumero = (texto) => Number(texto.replace('$', ''));

test.describe('SauceDemo - acceso', () => {
  test('MAN-01 Inicio de sesión con credenciales válidas', async ({ page }) => {
    await iniciarSesion(page);
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByTestId('title')).toHaveText('Products');
    await expect(page.getByTestId('inventory-item')).toHaveCount(6);
  });

  test('MAN-02 Inicio de sesión con contraseña incorrecta', async ({ page }) => {
    await iniciarSesion(page, 'standard_user', 'clave_incorrecta');
    await expect(page.getByTestId('error')).toContainText('Username and password do not match');
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  test('MAN-03 Inicio de sesión con usuario bloqueado', async ({ page }) => {
    await iniciarSesion(page, 'locked_out_user');
    await expect(page.getByTestId('error')).toContainText('Sorry, this user has been locked out.');
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  test('MAN-06 Cierre de sesión y acceso protegido', async ({ page }) => {
    await iniciarSesion(page);
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByTestId('logout-sidebar-link').click();
    await expect(page.getByTestId('login-button')).toBeVisible();

    // Después de cerrar sesión, el inventario no debe abrirse escribiendo la URL.
    await page.goto('/inventory.html');
    await expect(page.getByTestId('error')).toContainText('when you are logged in');
    await expect(page.getByTestId('inventory-item')).toHaveCount(0);
  });
});

test.describe('SauceDemo - catálogo y carrito', () => {
  test('MAN-05 Ordenar productos por precio de menor a mayor', async ({ page }) => {
    await iniciarSesion(page);
    await page.getByTestId('product-sort-container').selectOption('lohi');

    const precios = (await page.getByTestId('inventory-item-price').allTextContents()).map(precioANumero);
    const ordenados = [...precios].sort((a, b) => a - b);
    expect(precios).toEqual(ordenados);
    expect(precios[0]).toBe(7.99);
    expect(precios[precios.length - 1]).toBe(49.99);
  });

  test('MAN-07 Agregar y quitar un producto del carrito', async ({ page }) => {
    await iniciarSesion(page);
    await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);

    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

    await page.getByTestId('remove-sauce-labs-backpack').click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);
    await expect(page.getByTestId('add-to-cart-sauce-labs-backpack')).toBeVisible();
  });
});

test.describe('SauceDemo - compra', () => {
  test('MAN-09 Valor límite: datos de envío de un carácter', async ({ page }) => {
    await iniciarSesion(page);
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('shopping-cart-link').click();
    await page.getByTestId('checkout').click();

    await page.getByTestId('firstName').fill('A');
    await page.getByTestId('lastName').fill('B');
    await page.getByTestId('postalCode').fill('1');
    await page.getByTestId('continue').click();

    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(page.getByTestId('error')).toHaveCount(0);
  });

  test('MAN-10 Compra completa con verificación del total', async ({ page }) => {
    await iniciarSesion(page);
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await page.getByTestId('shopping-cart-link').click();
    await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Backpack');
    await page.getByTestId('checkout').click();

    await page.getByTestId('firstName').fill('Laura');
    await page.getByTestId('lastName').fill('Prueba');
    await page.getByTestId('postalCode').fill('110111');
    await page.getByTestId('continue').click();

    await expect(page.getByTestId('subtotal-label')).toContainText('$29.99');
    await expect(page.getByTestId('tax-label')).toContainText('$2.40');
    await expect(page.getByTestId('total-label')).toContainText('$32.39');

    await page.getByTestId('finish').click();
    await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
    await expect(page.getByTestId('shopping-cart-badge')).toHaveCount(0);
  });
});
