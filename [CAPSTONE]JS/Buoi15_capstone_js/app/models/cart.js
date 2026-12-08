/**
 * Cart: 1 giỏ hàng chứa nhiều CartItem (0..n)
 */
class Cart {
  constructor() {
    this.mangGioHang = [];
  }

  /**
   * Thêm sản phẩm vào giỏ hàng
   *  - Chưa có trong giỏ => push vào với quantity = 1
   *  - Đã có trong giỏ => không push nữa, chỉ tăng quantity lên 1
   */
  themGH(sp) {
    const viTri = this.timViTri(sp.id);
    if (viTri === -1) {
      this.mangGioHang.push(sp);
    } else {
      this.mangGioHang[viTri].quantity += 1;
    }
  }

  /**
   * Tìm vị trí sản phẩm trong giỏ hàng theo mã
   *  - Không tìm thấy => trả về -1
   */
  timViTri(ma) {
    let viTri = -1;
    this.mangGioHang.forEach(function (item, i) {
      if (item.id === ma) {
        viTri = i;
      }
    });
    return viTri;
  }

  /**
   * Xóa sản phẩm ra khỏi giỏ hàng
   */
  xoaGH(id) {
    const viTri = this.timViTri(id);
    if (viTri !== -1) {
      this.mangGioHang.splice(viTri, 1);
    }
  }

  /**
   * Cập nhật số lượng: sl = 1 (tăng) | sl = -1 (giảm)
   *  - Số lượng nhỏ nhất là 1
   */
  capNhatSoLuong(id, sl) {
    const viTri = this.timViTri(id);
    if (viTri !== -1) {
      const soLuongMoi = this.mangGioHang[viTri].quantity + sl;
      if (soLuongMoi >= 1) {
        this.mangGioHang[viTri].quantity = soLuongMoi;
      }
    }
  }
}

export default Cart;
