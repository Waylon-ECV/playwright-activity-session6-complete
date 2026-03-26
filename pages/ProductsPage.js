const BasePage = require('./BasePage');

class ProductsPage extends BasePage {
  constructor(page) {
    super(page);
    this.searchInput = page.locator('#search_product');
    this.searchBtn = page.locator('#submit_search');
    this.productList = page.locator('.product-image-wrapper');
    this.searchedProductsTitle = page.locator('h2.title:has-text("Searched Products")');
  }

  async goto() {
    await this.navigate('/products');
  }

  async searchProduct(term) {
    await this.searchInput.fill(term);
    await this.searchBtn.click();
  }

  async getProductCount() {
    return this.productList.count();
  }

  async clickViewProduct(index = 0) {
    await this.productList.nth(index).locator('a[href*="product_details"]').click();
  }

  async addToCartByIndex(index = 0) {
    const product = this.productList.nth(index);
    await product.hover();
    await product.locator('.add-to-cart').first().click();
  }

  async getProductNameByIndex(index = 0) {
    return this.productList.nth(index).locator('p').textContent();
  }
}

module.exports = ProductsPage;
