const BasePage = require('./BasePage');

class SignupPage extends BasePage {
  constructor(page) {
    super(page);
    this.titleMr = page.locator('#id_gender1');
    this.titleMrs = page.locator('#id_gender2');
    this.password = page.locator('[data-qa="password"]');
    this.daySelect = page.locator('[data-qa="days"]');
    this.monthSelect = page.locator('[data-qa="months"]');
    this.yearSelect = page.locator('[data-qa="years"]');
    this.newsletterCheckbox = page.locator('#newsletter');
    this.offersCheckbox = page.locator('#optin');
    this.firstName = page.locator('[data-qa="first_name"]');
    this.lastName = page.locator('[data-qa="last_name"]');
    this.company = page.locator('[data-qa="company"]');
    this.address1 = page.locator('[data-qa="address"]');
    this.address2 = page.locator('[data-qa="address2"]');
    this.country = page.locator('[data-qa="country"]');
    this.state = page.locator('[data-qa="state"]');
    this.city = page.locator('[data-qa="city"]');
    this.zipcode = page.locator('[data-qa="zipcode"]');
    this.mobileNumber = page.locator('[data-qa="mobile_number"]');
    this.createAccountBtn = page.locator('[data-qa="create-account"]');
    this.accountCreatedMsg = page.locator('[data-qa="account-created"]');
    this.continueBtn = page.locator('[data-qa="continue-button"]');
  }

  async fillAccountDetails({ password, day, month, year, newsletter = false, offers = false }) {
    await this.password.fill(password);
    await this.daySelect.selectOption(day);
    await this.monthSelect.selectOption(month);
    await this.yearSelect.selectOption(year);
    if (newsletter) await this.newsletterCheckbox.check();
    if (offers) await this.offersCheckbox.check();
  }

  async fillAddressDetails({ firstName, lastName, company, address1, address2, country, state, city, zipcode, mobile }) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    if (company) await this.company.fill(company);
    await this.address1.fill(address1);
    if (address2) await this.address2.fill(address2);
    await this.country.selectOption(country);
    await this.state.fill(state);
    await this.city.fill(city);
    await this.zipcode.fill(zipcode);
    await this.mobileNumber.fill(mobile);
  }

  async createAccount() {
    await this.createAccountBtn.click();
  }

  async isAccountCreated() {
    return this.accountCreatedMsg.isVisible();
  }

  async clickContinue() {
    await this.continueBtn.click();
  }
}

module.exports = SignupPage;
