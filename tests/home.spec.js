const { test, expect } = require('@playwright/test');
const HomePage = require('../pages/HomePage');

test.describe('Home Page', () => {
  let homePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.goto();
  });

  test('should load home page with correct title', async ({ page }) => {
    await expect(page).toHaveTitle('Automation Exercise');
  });

  test('should display navigation links', async ({ page }) => {
    await expect(page.locator('a[href="/"]').first()).toBeVisible();
    await expect(page.locator('a[href="/products"]')).toBeVisible();
    await expect(page.locator('a[href="/view_cart"]')).toBeVisible();
    await expect(page.locator('a[href="/login"]')).toBeVisible();
    await expect(page.locator('a[href="/contact_us"]')).toBeVisible();
  });

  test('should display featured products', async () => {
    const count = await homePage.getFeaturedProductCount();
    expect(count).toBeGreaterThan(0);
  });

  test('should display category sidebar', async ({ page }) => {
    await expect(page.locator('.left-sidebar h2').first()).toHaveText('Category');
    await expect(page.locator('.brands_products h2')).toHaveText('Brands');
  });

  test('should expand Women category and show subcategories', async ({ page }) => {
    await homePage.expandCategory('Women');
    await expect(page.locator('#Women')).toBeVisible();
    await expect(page.locator('a[href="/category_products/1"]')).toBeVisible(); // Dress
    await expect(page.locator('a[href="/category_products/2"]')).toBeVisible(); // Tops
  });

  test('should expand Men category and show subcategories', async ({ page }) => {
    await homePage.expandCategory('Men');
    await expect(page.locator('#Men')).toBeVisible();
    await expect(page.locator('a[href="/category_products/3"]')).toBeVisible(); // Tshirts
  });

  test('should navigate to category products page', async ({ page }) => {
    await homePage.expandCategory('Women');
    await homePage.clickCategoryProduct('/category_products/1');
    await expect(page).toHaveURL(/category_products\/1/);
    await expect(page.locator('h2.title')).toBeVisible();
  });

  test('should navigate to brand products page', async ({ page }) => {
    await homePage.clickBrand('Polo');
    await expect(page).toHaveURL(/brand_products\/Polo/);
  });

  test('should add product to cart and show modal', async ({ page }) => {
    await homePage.addProductToCartByIndex(0);
    await expect(page.locator('#cartModal')).toBeVisible();
    await expect(page.locator('#cartModal .modal-title')).toHaveText('Added!');
  });

  test('should continue shopping from cart modal', async ({ page }) => {
    await homePage.addProductToCartByIndex(0);
    await expect(page.locator('#cartModal')).toBeVisible();
    await homePage.continueShoppingFromModal();
    await expect(page.locator('#cartModal')).not.toBeVisible();
  });

  test('should navigate to cart from modal', async ({ page }) => {
    await homePage.addProductToCartByIndex(0);
    await expect(page.locator('#cartModal')).toBeVisible();
    await homePage.viewCartFromModal();
    await expect(page).toHaveURL(/view_cart/);
  });

  test('should subscribe with valid email', async ({ page }) => {
    await homePage.subscribe('testuser@example.com');
    await expect(page.locator('#success-subscribe')).toBeVisible();
    await expect(page.locator('.alert-success')).toContainText('You have been successfully subscribed!');
  });

  test('should display slider carousel', async ({ page }) => {
    await expect(page.locator('#slider-carousel')).toBeVisible();
  });

  test('should display recommended items section', async ({ page }) => {
    await expect(page.locator('.recommended_items h2')).toHaveText('recommended items');
  });
});
