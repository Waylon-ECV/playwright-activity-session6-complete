const { test, expect } = require('@playwright/test');
const BasePage = require('../pages/BasePage');

test.describe('Navigation', () => {
  let basePage;

  test.beforeEach(async ({ page }) => {
    basePage = new BasePage(page);
    await basePage.navigate('/');
  });

  test('should navigate to Products page', async ({ page }) => {
    await basePage.clickProducts();
    await expect(page).toHaveURL(/products/, { timeout: 15000 });
    await expect(page.locator('h2.title').first()).toBeVisible();
  });

  test('should navigate to Cart page', async ({ page }) => {
    await basePage.clickCart();
    await expect(page).toHaveURL(/view_cart/);
  });

  test('should navigate to Login page', async ({ page }) => {
    await basePage.clickSignupLogin();
    await expect(page).toHaveURL(/login/);
  });

  test('should navigate to Contact Us page', async ({ page }) => {
    await basePage.clickContactUs();
    await expect(page).toHaveURL(/contact_us/);
  });

  test('should navigate to Test Cases page', async ({ page }) => {
    await page.locator('.shop-menu a[href="/test_cases"]').click();
    await expect(page).toHaveURL(/test_cases/, { timeout: 15000 });
  });

  test('should navigate to API Testing page', async ({ page }) => {
    await page.locator('.shop-menu a[href="/api_list"]').click();
    await expect(page).toHaveURL(/api_list/, { timeout: 15000 });
  });

  test('should navigate back to home from logo', async ({ page }) => {
    await basePage.clickProducts();
    await expect(page).toHaveURL(/products/);
    await page.locator('.logo a').click();
    await expect(page).toHaveURL(/automationexercise\.com\/?$/);
  });

  test('should navigate to Women Dress category', async ({ page }) => {
    await page.locator('a[href="#Women"]').click();
    await page.locator('a[href="/category_products/1"]').click();
    await expect(page).toHaveURL(/category_products\/1/);
  });

  test('should navigate to Men Tshirts category', async ({ page }) => {
    await page.locator('a[href="#Men"]').click();
    await page.locator('a[href="/category_products/3"]').waitFor({ state: 'visible' });
    await page.locator('a[href="/category_products/3"]').click();
    await expect(page).toHaveURL(/category_products\/3/, { timeout: 15000 });
  });

  test('should navigate to brand page', async ({ page }) => {
    await page.locator('a[href="/brand_products/H&M"]').click();
    await expect(page).toHaveURL(/brand_products/);
  });

  test('should scroll to top button be present', async ({ page }) => {
    await expect(page.locator('#scrollUp')).toBeAttached();
  });
});
