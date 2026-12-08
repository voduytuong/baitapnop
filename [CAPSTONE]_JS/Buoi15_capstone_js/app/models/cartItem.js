/**
 * CartItem (mẫu 1 trong sơ đồ lớp gợi ý)
 *  - Chỉ lưu các thuộc tính cần thiết cho giỏ hàng: id, name, price, img, quantity
 */
class CartItem {
  constructor(id, name, price, img, quantity) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.img = img;
    this.quantity = quantity;
  }
}

export default CartItem;
