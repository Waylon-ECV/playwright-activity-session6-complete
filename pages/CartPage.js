const BasePage = require('./BasePage');

class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.cartItems = page.locator('#cart_info_table tbody tr');
    this.emptyCartMsg = page.locator('b:has-text("Cart is empty!")');
    this.proceedToCheckoutBtn = page.locator('.check_out');
    this.deleteButtons = page.locator('.cart_quantity_delete');
  }

  async goto() {
    await this.navigate('/view_cart');
  }

  async getCartItemCount() {
    return this.cartItems.count();
  }

  async getCartItemName(index = 0) {
    return this.cartItems.nth(index).locator('td.cart_description h4 a').textContent();
  }

  async getCartItemPrice(index = 0) {
    return this.cartItems.nth(index).locator('td.cart_price p').textContent();
  }

  async getCartItemQuantity(index = 0) {
    return this.cartItems.nth(index).locator('td.cart_quantity button').textContent();
  }

  async getCartItemTotal(index = 0) {
    return this.cartItems.nth(index).locator('td.cart_total p').textContent();
  }

  async removeItem(index = 0) {
    await this.deleteButtons.nth(index).click();
  }

  async isCartEmpty() {
    return this.emptyCartMsg.isVisible();
  }

  async proceedToCheckout() {
    await this.proceedToCheckoutBtn.click();
  }
}

module.exports = CartPage;
