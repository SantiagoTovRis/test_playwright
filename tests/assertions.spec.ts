import { test, expect } from '@playwright/test';
import { assert } from 'console';

test('playing with assertions', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    // make login
    await page.locator('#user-name').click();
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('#user-name').press('Tab');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('#login-button').click();
    // start our assertions
    await page.getByText("Sauce Labs Backpack").click();
    await page.locator('#add-to-cart').click()
    expect(page.locator('#remove')).toBeVisible
    expect(page.getByText('remove')).toContainText('Remove')
});