class BasePage {
  constructor(page) {
    this.page = page;
  }

  async navigate(path = '/') {
    await this.page.goto(path);
  }

  async getTitle() {
    return this.page.title();
  }

  // Dismiss any ads/overlays that may appear
  async dismissAds() {
    try {
      const adClose = this.page.locator('ins.adsbygoogle, #ad_iframe, .adsbygoogle').first();
      if (await adClose.isVisible({ timeout: 2000 })) {
        await this.page.keyboard.press('Escape');
      }
    } catch {
      // No ads to dismiss
    }
  }

  // Nav links
  async clickHome() {
    await this.page.locator('a[href="/"]').first().click();
  }

  async clickProducts() {
    await this.page.locator('.shop-menu a[href="/products"]').click();
  }

  async clickCart() {
    await this.page.locator('.shop-menu a[href="/view_cart"]').click();
  }

  async clickSignupLogin() {
    await this.page.locator('a[href="/login"]').click();
  }

  async clickContactUs() {
    await this.page.locator('a[href="/contact_us"]').click();
  }
}

module.exports = BasePage;
