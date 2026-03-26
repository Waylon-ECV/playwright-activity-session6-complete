const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

test.describe('Login / Signup Page', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('should load login page', async ({ page }) => {
    await expect(page).toHaveURL(/login/);
  });

  test('should display login form', async ({ page }) => {
    await expect(page.locator('[data-qa="login-email"]')).toBeVisible();
    await expect(page.locator('[data-qa="login-password"]')).toBeVisible();
    await expect(page.locator('[data-qa="login-button"]')).toBeVisible();
  });

  test('should display signup form', async ({ page }) => {
    await expect(page.locator('[data-qa="signup-name"]')).toBeVisible();
    await expect(page.locator('[data-qa="signup-email"]')).toBeVisible();
    await expect(page.locator('[data-qa="signup-button"]')).toBeVisible();
  });

  test('should show error for invalid login credentials', async () => {
    await loginPage.login('invalid@example.com', 'wrongpassword');
    const hasError = await loginPage.isLoginErrorVisible();
    expect(hasError).toBe(true);
  });

  test('should show error for empty login fields', async ({ page }) => {
    await page.locator('[data-qa="login-button"]').click();
    // Browser native validation or custom error
    const emailInput = page.locator('[data-qa="login-email"]');
    const isRequired = await emailInput.evaluate(el => el.validity.valueMissing);
    expect(isRequired).toBe(true);
  });

  test('should show error when signing up with existing email', async () => {
    // Use a known existing email
    await loginPage.signup('Existing User', 'test@test.com');
    const hasError = await loginPage.isSignupErrorVisible();
    expect(hasError).toBe(true);
  });

  test('should have login heading text', async ({ page }) => {
    await expect(page.locator('h2:has-text("Login to your account")')).toBeVisible();
  });

  test('should have new user signup heading text', async ({ page }) => {
    await expect(page.locator('h2:has-text("New User Signup!")')).toBeVisible();
  });

  test('should navigate to signup page after entering name and email', async ({ page }) => {
    // Use a unique email to avoid "already exists" error
    const uniqueEmail = `testuser_${Date.now()}@example.com`;
    await loginPage.signup('Test User', uniqueEmail);
    await expect(page).toHaveURL(/signup/);
    await expect(page.locator('h2:has-text("Enter Account Information")')).toBeVisible();
  });
});
