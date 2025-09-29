import { test, expect } from '@playwright/test';
import { assert } from 'console';

test("Online Shop Test", async({ page }) => {
    // Open the target website
    await page.goto('https://automationexercise.com/products')

    // Wait until the product is visible
    await page.isVisible('#nav nav-pills nav-justified')

    // add to car
    await page.hover('a[href="/product_details/1"]');
    await page.locator("/html/body/section[2]/div/div/div[2]/div/div[2]/div/div[1]/div[2]/div/a").click()

    // wait until confirmation is displayed and continue shoping 
    await page.isVisible('//*[@id="cartModal"]/div/div/div[3]/button')
    await page.locator('//*[@id="cartModal"]/div/div/div[3]/button').click()

    // open the product and add 3 more 
    await page.locator("#nav nav-pills nav-justified").click()
    await page.isVisible("/html/body/section/div/div/div[2]/div[2]/div[2]/div/span")
    await page.locator('//*[@id="quantity"]').clear()
    await page.locator('//*[@id="quantity"]').fill('3')
    await page.locator('//*[@id="quantity"]').press('Tab')
    await page.locator("/html/body/section/div/div/div[2]/div[2]/div[2]/div/span/button").click()
    await page.locator('//*[@id="cartModal"]/div/div/div[3]/button').click()

    // Validate car
    await page.locator('//*[@id="header"]/div/div/div/div[2]/div/ul/li[3]/a').click()
    await page.locator('//*[@id="product-1"]').isVisible()
    await expect(page.locator('//*[@id="product-1"]/td[4]/button')).toContainText('4')
})