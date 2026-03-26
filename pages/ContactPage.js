const BasePage = require('./BasePage');

class ContactPage extends BasePage {
  constructor(page) {
    super(page);
    this.nameInput = page.locator('[data-qa="name"]');
    this.emailInput = page.locator('[data-qa="email"]');
    this.subjectInput = page.locator('[data-qa="subject"]');
    this.messageInput = page.locator('[data-qa="message"]');
    this.fileUpload = page.locator('input[name="upload_file"]');
    this.submitBtn = page.locator('[data-qa="submit-button"]');
    this.successMsg = page.locator('.status.alert.alert-success');
    this.homeBtn = page.locator('a:has-text("Home")').first();
  }

  async goto() {
    await this.navigate('/contact_us');
  }

  async fillContactForm({ name, email, subject, message }) {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.subjectInput.fill(subject);
    await this.messageInput.fill(message);
  }

  async submitForm() {
    // Accept the browser dialog that appears on submit
    this.page.once('dialog', dialog => dialog.accept());
    await this.submitBtn.click();
  }

  async isSuccessVisible() {
    return this.successMsg.isVisible();
  }
}

module.exports = ContactPage;
