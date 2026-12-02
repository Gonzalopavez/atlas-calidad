
const { test, expect } = require("@playwright/test");
const { iniciarSesion } = require("../apoyo");

// CA-RF1-a: Inicio de sesión exitoso
test("CA-RF1: un login exitoso abre la sesión y muestra el panel", async ({ page }) => {
  // Dado un usuario registrado
  // Cuando ingresa sus credenciales correctas
  await iniciarSesion(page, "admin", "admin");

  // Entonces entra al panel principal
  await expect(page).toHaveURL(/\/home/);
  await expect(page.getByText("Bienvenido")).toBeVisible();
});

// CA-RF1-b: Cierre de sesión
test("CA-RF1: el cierre de sesión invalida el acceso", async ({ page, isMobile }) => {
  test.skip(isMobile, "En celular el menú lateral está oculto");

  // Dado un usuario con sesión iniciada
  await iniciarSesion(page, "admin", "admin");
  await expect(page).toHaveURL(/\/home/);

  // Cuando cierra la sesión
  await page.getByTestId("button-layout-logout").click();

  // Entonces vuelve al login
  await expect(page).toHaveURL(/\/login/);

  // Y no puede volver a entrar a páginas protegidas
  await page.goto("/clientes");
  await expect(page).toHaveURL(/\/login/);
});
