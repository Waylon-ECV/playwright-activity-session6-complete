const BasePage = require('./BasePage');

class ProductDetailPage extends BasePage {
  constructor(page) {
    super(page);
    this.productName = page.locator('.product-information h2');
    this.productCategory = page.locator('.product-information p').first();
    this.productPrice = page.locator('.product-information span span');
    this.quantityInput = page.locator('#quantity');
    this.addToCartBtn = page.locator('button.cart');
    this.reviewName = page.locator('#name');
    this.reviewEmail = page.locator('#email');
    this.reviewText = page.locator('#review');
    this.reviewSubmitBtn = page.locator('#button-review');
    this.reviewSuccessMsg = page.locator('.alert-success');
  }

  async goto(productId) {
    await this.navigate(`/product_details/${productId}`);
  }

  async getProductName() {
    return this.productName.textContent();
  }

  async getProductPrice() {
    return this.productPrice.textContent();
  }

  async setQuantity(qty) {
    await this.quantityInput.fill(String(qty));
  }

  async addToCart() {
    await this.addToCartBtn.click();
  }

  async submitReview({ name, email, review }) {
    await this.reviewName.fill(name);
    await this.reviewEmail.fill(email);
    await this.reviewText.fill(review);
    await this.reviewSubmitBtn.click();
  }

  async isReviewSuccessVisible() {
    return this.reviewSuccessMsg.isVisible();
  }
}

module.exports = ProductDetailPage;
