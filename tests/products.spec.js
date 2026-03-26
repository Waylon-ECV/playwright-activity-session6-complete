const { test, expect } = require('@playwright/test');
const ProductsPage = require('../pages/ProductsPage');
const ProductDetailPage = require('../pages/ProductDetailPage');

test.describe('Products Page', () => {
  let productsPage;

  test.beforeEach(async ({ page }) => {
    productsPage = new ProductsPage(page);
    await productsPage.goto();
  });

  test('should load products page', async ({ page }) => {
    await expect(page).toHaveURL(/products/);
    await expect(page.locator('h2.title').first()).toBeVisible();
  });

  test('should display list of products', async () => {
    const count = await productsPage.getProductCount();
    expect(count).toBeGreaterThan(0);
  });

  test('should search for a product', async ({ page }) => {
    await productsPage.searchProduct('Top');
    await expect(page.locator('h2.title:has-text("Searched Products")')).toBeVisible();
    const count = await productsPage.getProductCount();
    expect(count).toBeGreaterThan(0);
  });

  test('should show no results for invalid search', async ({ page }) => {
    await productsPage.searchProduct('xyznonexistentproduct123');
    await expect(page.locator('h2.title:has-text("Searched Products")')).toBeVisible();
    const count = await productsPage.getProductCount();
    expect(count).toBe(0);
  });

  test('should navigate to product detail page', async ({ page }) => {
    await productsPage.clickViewProduct(0);
    await expect(page).toHaveURL(/product_details/);
  });

  test('should display product name and price in list', async ({ page }) => {
    const firstProduct = page.locator('.product-image-wrapper').first();
    await expect(firstProduct.locator('p')).toBeVisible();
    await expect(firstProduct.locator('h2')).toBeVisible();
  });

  test('should add product to cart from products page', async ({ page }) => {
    await productsPage.addToCartByIndex(0);
    await expect(page.locator('#cartModal')).toBeVisible();
  });

  test('should display left sidebar with categories', async ({ page }) => {
    await expect(page.locator('.left-sidebar')).toBeVisible();
    await expect(page.locator('.brands_products')).toBeVisible();
  });
});

test.describe('Product Detail Page', () => {
  let productDetailPage;

  test.beforeEach(async ({ page }) => {
    productDetailPage = new ProductDetailPage(page);
    await productDetailPage.goto(1);
  });

  test('should load product detail page', async ({ page }) => {
    await expect(page).toHaveURL(/product_details\/1/);
  });

  test('should display product information', async ({ page }) => {
    await expect(page.locator('.product-information h2')).toBeVisible();
    await expect(page.locator('.product-information span span')).toBeVisible();
  });

  test('should display product name', async () => {
    const name = await productDetailPage.getProductName();
    expect(name.trim()).toBeTruthy();
  });

  test('should display product price', async () => {
    const price = await productDetailPage.getProductPrice();
    expect(price.trim()).toMatch(/Rs\./);
  });

  test('should have quantity input defaulting to 1', async ({ page }) => {
    await expect(page.locator('#quantity')).toHaveValue('1');
  });

  test('should update quantity and add to cart', async ({ page }) => {
    await productDetailPage.setQuantity(3);
    await productDetailPage.addToCart();
    await expect(page.locator('#cartModal')).toBeVisible();
  });

  test('should display review form', async ({ page }) => {
    await expect(page.locator('#name')).toBeVisible();
    await expect(page.locator('#email')).toBeVisible();
    await expect(page.locator('#review')).toBeVisible();
    await expect(page.locator('#button-review')).toBeVisible();
  });

  test('should submit a product review', async () => {
    await productDetailPage.submitReview({
      name: 'Test User',
      email: 'test@example.com',
      review: 'Great product! Really happy with the quality.',
    });
    const success = await productDetailPage.isReviewSuccessVisible();
    expect(success).toBe(true);
  });

  test('should display product category and availability', async ({ page }) => {
    await expect(page.locator('.product-information')).toContainText('Category');
  });
});
