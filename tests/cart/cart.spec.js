import { test, expect } from '@playwright/test';
import { users } from '../../fixtures/testData.js';

test.describe("adiconar produtos ao carrinho", () => {
    
    test.beforeEach(async({page}) =>{
        await page.goto('/')
        await page.locator('[data-test="username"]').fill(users.standard.username);    
        await page.locator('[data-test="password"]').fill(users.standard.password);
        await page.locator('[data-test="login-button"]').click();
    })

    test("adicionar um produto ao carrinho", async({ page }) =>{
        await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
    })

    test("adicionar vários produtos ao carrinho", async({ page }) =>{
        await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
        await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();
        await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('3');
    })

    test("adiconar e remover um produto do carrinho", async({ page }) =>{   
        await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
        await expect(page.locator('[data-test="shopping-cart-badge"]')).not.toBeVisible();
    })
})