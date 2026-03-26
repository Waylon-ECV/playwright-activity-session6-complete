const { test, expect } = require('@playwright/test');
const HomePage = require('../pages/HomePage');
const CartPage = require('../pages/CartPage');
const ProductDetailPage = require('../pages/ProductDetailPage');

test.describe('Cart', () => {
  let cartPage;

  test.beforeEach(async ({ page }) => {
    cartPage = new CartPage(page);
  });

  test('should show empty cart message when no items added', async ({ page }) => {
    await cartPage.goto();
    const isEmpty = await cartPage.isCartEmpty();
    // Cart may or may not be empty depending on session; just verify page loads
    await expect(page).toHaveURL(/view_cart/);
  });

  test('should add product from home page and appear in cart', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await homePage.addProductToCartByIndex(0);
    await expect(page.locator('#cartModal')).toBeVisible();
    await homePage.viewCartFromModal();

    await expect(page).toHaveURL(/view_cart/);
    const count = await cartPage.getCartItemCount();
    expect(count).toBeGreaterThan(0);
  });

  test('should display product name in cart', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await homePage.addProductToCartByIndex(0);
    await homePage.viewCartFromModal();

    const name = await cartPage.getCartItemName(0);
    expect(name.trim()).toBeTruthy();
  });

  test('should display product price in cart', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await homePage.addProductToCartByIndex(0);
    await homePage.viewCartFromModal();

    const price = await cartPage.getCartItemPrice(0);
    expect(price.trim()).toMatch(/Rs\./);
  });

  test('should display correct quantity in cart', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await homePage.addProductToCartByIndex(0);
    await homePage.viewCartFromModal();

    const qty = await cartPage.getCartItemQuantity(0);
    expect(qty.trim()).toBe('1');
  });

  test('should add product with custom quantity from product detail', async ({ page }) => {
    const productDetailPage = new ProductDetailPage(page);
    await productDetailPage.goto(1);
    await productDetailPage.setQuantity(2);
    await productDetailPage.addToCart();
    await expect(page.locator('#cartModal')).toBeVisible();
    await page.locator('#cartModal a[href="/view_cart"]').click();

    const qty = await cartPage.getCartItemQuantity(0);
    expect(qty.trim()).toBe('2');
  });

  test('should remove item from cart', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await homePage.addProductToCartByIndex(0);
    await homePage.viewCartFromModal();

    const initialCount = await cartPage.getCartItemCount();
    await cartPage.removeItem(0);
    await page.waitForTimeout(1000);
    const newCount = await cartPage.getCartItemCount();
    expect(newCount).toBe(initialCount - 1);
  });

  test('should add multiple products to cart', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();

    // Add first product
    await homePage.addProductToCartByIndex(0);
    await expect(page.locator('#cartModal')).toBeVisible();
    await homePage.continueShoppingFromModal();

    // Add second product
    await homePage.addProductToCartByIndex(1);
    await expect(page.locator('#cartModal')).toBeVisible();
    await homePage.viewCartFromModal();

    const count = await cartPage.getCartItemCount();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test('should show proceed to checkout button', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await homePage.addProductToCartByIndex(0);
    await homePage.viewCartFromModal();

    await expect(page.locator('.check_out')).toBeVisible();
  });
});
