import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('#user-name').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('#user-name').press('Tab');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('#login-button').click();
});