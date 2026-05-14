import { test, expect } from '@playwright/test';
import { users } from '../../fixtures/testData.js';

test.describe('Efectuar Checkout', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/')
        await page.locator('[data-test="username"]').fill(users.standard.username);    
        await page.locator('[data-test="password"]').fill(users.standard.password);
        await page.locator('[data-test="login-button"]').click();
    })

    test("adiconar um produto ao carrinho e efectuar checkout", async({ page }) =>{
        await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        await page.locator('[data-test="shopping-cart-link"]').click();
        await page.locator('[data-test="checkout"]').click();
        await page.locator('[data-test="firstName"]').fill('Miguel');
        await page.locator('[data-test="lastName"]').fill('Guedes');
        await page.locator('[data-test="postalCode"]').fill('4410-269');
        await page.locator('[data-test="continue"]').click();
        await expect(page.locator('[data-test="payment-info-label"]')).toBeVisible();
        await expect(page).toHaveURL('/checkout-step-two.html');
       
        await page.locator('[data-test="finish"]').click();
        await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
        await expect(page).toHaveURL('/checkout-complete.html');    
    
    })


});

test.describe("checkout com user com probelmas",() => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/')
        await page.locator('[data-test="username"]').fill(users.problem_user.username);    
        await page.locator('[data-test="password"]').fill(users.problem_user.password);
        await page.locator('[data-test="login-button"]').click();
    })

    test("adiconar um produto ao carrinho e efectuar checkout", async({ page }) =>{
        await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        await page.locator('[data-test="shopping-cart-link"]').click();
        await page.locator('[data-test="checkout"]').click();
        await page.locator('[data-test="firstName"]').fill('Miguel');
        await page.locator('[data-test="lastName"]').fill('Guedes');
        await page.locator('[data-test="continue"]').click();
        await expect(page.locator('[data-test="error-button"]')).toBeVisible();
    })
})