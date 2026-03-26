const BasePage = require('./BasePage');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.featuredProducts = page.locator('.features_items .product-image-wrapper');
    this.categorySection = page.locator('.left-sidebar');
    this.brandsSection = page.locator('.brands_products');
    this.subscribeEmail = page.locator('#susbscribe_email');
    this.subscribeBtn = page.locator('#subscribe');
    this.subscribeSuccess = page.locator('#success-subscribe');
    this.carouselSlider = page.locator('#slider-carousel');
    this.recommendedItems = page.locator('#recommended-item-carousel');
  }

  async goto() {
    await this.navigate('/');
  }

  async getFeaturedProductCount() {
    return this.featuredProducts.count();
  }

  async addProductToCartByIndex(index = 0) {
    const product = this.featuredProducts.nth(index);
    await product.hover();
    await product.locator('.add-to-cart').first().click();
  }

  async clickViewProduct(index = 0) {
    await this.featuredProducts.nth(index).locator('a[href*="product_details"]').click();
  }

  async subscribe(email) {
    await this.subscribeEmail.fill(email);
    await this.subscribeBtn.click();
  }

  async isSubscribeSuccessVisible() {
    return this.subscribeSuccess.isVisible();
  }

  async expandCategory(categoryName) {
    await this.page.locator(`a[href="#${categoryName}"]`).click();
  }

  async clickCategoryProduct(href) {
    await this.page.locator(`a[href="${href}"]`).click();
  }

  async clickBrand(brandName) {
    await this.page.locator(`a[href="/brand_products/${brandName}"]`).click();
  }

  async continueShoppingFromModal() {
    await this.page.locator('.close-modal').click();
  }

  async viewCartFromModal() {
    await this.page.locator('#cartModal a[href="/view_cart"]').click();
  }
}

module.exports = HomePage;
