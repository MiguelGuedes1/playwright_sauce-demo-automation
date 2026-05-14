import { test, expect } from '@playwright/test';
import { users } from '../../fixtures/testData.js';

test.describe('Authentication', () => {

  test('login com credenciais válidas', async ({ page }) => {
  
    await page.goto('/')
    await page.locator('[data-test="username"]').fill(users.standard.username);    
    await page.locator('[data-test="password"]').fill(users.standard.password);
    await page.locator('[data-test="login-button"]').click();

    await expect(page).toHaveURL('/inventory.html');
  });

  test("login com utizador bloqueado", async({ page }) =>{
    await page.goto('/')
    await page.locator('[data-test="username"]').fill(users.locked.username);    
    await page.locator('[data-test="password"]').fill(users.locked.password);
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Sorry, this user has been locked out.');
  });

  test("login com credenciais inválidas", async({ page }) =>{
    await page.goto('/')
    await page.locator('[data-test="username"]').fill(users.invalid.username);    
    await page.locator('[data-test="password"]').fill(users.invalid.password);
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');
  });

  test("login com campos vazios", async({ page }) =>{
    await page.goto('/')
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username is required');

  })


});