
const { test, expect } = require("@playwright/test");
const { iniciarSesion } = require("../apoyo");

// CA-RB5: Permisos del administrador
test("CA-RB5: el administrador ve la opción de eliminar clientes", async ({ page }) => {
  await iniciarSesion(page, "admin", "admin");
  await expect(page).toHaveURL(/\/home/);

  await page.goto("/clientes");

  await expect(
    page.getByTestId("button-cliente-eliminar-1")
  ).toBeVisible();
});

// CA-RB4: Restricciones del editor
test("CA-RB4: el editor NO ve la opción de eliminar clientes", async ({ page }) => {
  await iniciarSesion(page, "editor", "editor");
  await expect(page).toHaveURL(/\/home/);

  await page.goto("/clientes");

  await expect(
    page.getByTestId("button-cliente-editar-1")
  ).toBeVisible();

  await expect(
    page.getByTestId("button-cliente-eliminar-1")
  ).toHaveCount(0);
});
