const { test, expect } = require('@playwright/test');
const ContactPage = require('../pages/ContactPage');

test.describe('Contact Us Page', () => {
  let contactPage;

  test.beforeEach(async ({ page }) => {
    contactPage = new ContactPage(page);
    await contactPage.goto();
  });

  test('should load contact us page', async ({ page }) => {
    await expect(page).toHaveURL(/contact_us/);
  });

  test('should display contact form heading', async ({ page }) => {
    await expect(page.locator('h2:has-text("Get In Touch")')).toBeVisible();
  });

  test('should display all form fields', async ({ page }) => {
    await expect(page.locator('[data-qa="name"]')).toBeVisible();
    await expect(page.locator('[data-qa="email"]')).toBeVisible();
    await expect(page.locator('[data-qa="subject"]')).toBeVisible();
    await expect(page.locator('[data-qa="message"]')).toBeVisible();
    await expect(page.locator('[data-qa="submit-button"]')).toBeVisible();
  });

  test('should submit contact form successfully', async () => {
    await contactPage.fillContactForm({
      name: 'Test User',
      email: 'test@example.com',
      subject: 'Test Subject',
      message: 'This is a test message for automation testing.',
    });
    await contactPage.submitForm();
    const success = await contactPage.isSuccessVisible();
    expect(success).toBe(true);
  });

  test('should display success message after submission', async ({ page }) => {
    await contactPage.fillContactForm({
      name: 'John Doe',
      email: 'john@example.com',
      subject: 'Inquiry',
      message: 'I have a question about your products.',
    });
    await contactPage.submitForm();
    await expect(page.locator('.status.alert.alert-success')).toContainText('Success');
  });

  test('should have file upload input', async ({ page }) => {
    await expect(page.locator('input[name="upload_file"]')).toBeVisible();
  });

  test('should navigate back to home after submission', async ({ page }) => {
    await contactPage.fillContactForm({
      name: 'Test User',
      email: 'test@example.com',
      subject: 'Test',
      message: 'Test message',
    });
    await contactPage.submitForm();
    await expect(page.locator('.status.alert.alert-success')).toBeVisible();
    await page.locator('a:has-text("Home")').first().click();
    await expect(page).toHaveURL(/automationexercise\.com\/?$/);
  });
});
