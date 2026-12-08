import Api from "./../services/api.js";
import Product from "./../models/product.js";
import CartItem from "./../models/cartItem.js";
import Cart from "./../models/cart.js";

const api = new Api();
const cart = new Cart();
let listProduct = [];

function getId(id) {
  return document.getElementById(id);
}

//* Định dạng giá: 3500 => $3,500
function formatPrice(price) {
  return `$${Number(price).toLocaleString("en-US")}`;
}

//* Hiển thị tên hãng
function hienThiLoai(type) {
  return type.toLowerCase() === "iphone" ? "iPhone" : "Samsung";
}

/**
 * Lấy danh sách sản phẩm
 */
function fetchListProduct() {
  const promise = api.getListProductAPI();

  promise
    .then(function (result) {
      //* Tạo đối tượng product từ lớp đối tượng Product
      listProduct = result.data.map(function (item) {
        return new Product(
          item.id,
          item.name,
          item.price,
          item.screen,
          item.backCamera,
          item.frontCamera,
          item.img,
          item.desc,
          item.type,
        );
      });
      renderListProduct(listProduct);
    })
    .catch(function (error) {
      console.log(error);
      getId("productList").innerHTML = `
        <div class="col-12">
          <p class="products__message">Không tải được danh sách điện thoại. Kiểm tra kết nối mạng rồi tải lại trang.</p>
        </div>
      `;
    });
}

function renderListProduct(data) {
  let content = "";
  data.forEach(function (product) {
    content += `
        <div class="col-12 col-md-6 col-lg-4 products__item">
          <article class="phoneTile">
            <span class="phoneTile__speaker"></span>
            <div class="phoneTile__screen">
              <img src="${product.img}" alt="${product.name}" />
            </div>
            <div class="phoneTile__body">
              <p class="phoneTile__brand">${hienThiLoai(product.type)}</p>
              <h3 class="phoneTile__name">${product.name}</h3>
              <p class="phoneTile__desc">${product.desc}</p>
              <dl class="phoneTile__specs">
                <div><dt>Màn hình</dt><dd>${product.screen}</dd></div>
                <div><dt>Camera sau</dt><dd>${product.backCamera}</dd></div>
                <div><dt>Camera trước</dt><dd>${product.frontCamera}</dd></div>
              </dl>
              <div class="phoneTile__footer">
                <span class="phoneTile__price">${formatPrice(product.price)}</span>
                <button class="btnPrimary" onclick="handleAddCart('${product.id}')">
                  <i class="fa fa-plus"></i> Thêm vào giỏ
                </button>
              </div>
            </div>
          </article>
        </div>
    `;
  });

  if (data.length === 0) {
    content = `
        <div class="col-12">
          <p class="products__message">Chưa có điện thoại nào thuộc hãng này.</p>
        </div>
    `;
  }

  getId("productList").innerHTML = content;
  getId("soLuongMau").innerHTML = data.length;
}

/**
 * Lọc sản phẩm theo loại (onchange của select)
 *  - Dựa vào thuộc tính type: samsung | iphone
 */
getId("selectLoaiSP").onchange = function () {
  const type = getId("selectLoaiSP").value;

  //* Không chọn loại => hiển thị tất cả
  if (type === "") {
    renderListProduct(listProduct);
    return;
  }

  //* Duyệt mảng sản phẩm, lọc ra các sản phẩm cùng type, lưu vào mảng kết quả
  const result = [];
  listProduct.forEach(function (product) {
    if (product.type.toLowerCase() === type) {
      result.push(product);
    }
  });

  renderListProduct(result);
};

/**
 * Thêm sản phẩm vào giỏ hàng
 *  - Không thêm trực tiếp product vào giỏ, tạo đối tượng CartItem (quantity = 1) rồi push vào
 */
function handleAddCart(id) {
  let product = null;
  listProduct.forEach(function (item) {
    if (item.id === id) {
      product = item;
    }
  });

  if (!product) return;

  const cartItem = new CartItem(
    product.id,
    product.name,
    Number(product.price),
    product.img,
    1,
  );
  cart.themGH(cartItem);

  renderCart();
  setLocalStorage();

  //* Hiệu ứng số lượng trên nút giỏ hàng nảy lên
  const cartCount = getId("cartCount");
  cartCount.classList.remove("is-bump");
  void cartCount.offsetWidth;
  cartCount.classList.add("is-bump");
}

window.handleAddCart = handleAddCart;

/**
 * In giỏ hàng ra màn hình
 *  - Có bao nhiêu sản phẩm thì tạo ra bấy nhiêu <tr>
 *  - Tính tổng tiền (giá tiền * số lượng)
 */
function renderCart() {
  let content = "";
  let tongTien = 0;
  let tongSoLuong = 0;

  cart.mangGioHang.forEach(function (item) {
    const thanhTien = item.price * item.quantity;
    tongTien += thanhTien;
    tongSoLuong += item.quantity;

    content += `
        <tr>
            <td class="cartPhone__thumb">
                <img src="${item.img}" alt="${item.name}" />
            </td>
            <td>
                <p class="cartPhone__name">${item.name}</p>
                <p class="cartPhone__price">${formatPrice(item.price)} / máy</p>
                <div class="cartPhone__stepper">
                    <button class="btnStep" onclick="handleChangeQuantity('${item.id}', -1)" aria-label="Giảm số lượng">-</button>
                    <span class="cartPhone__quantity">${item.quantity}</span>
                    <button class="btnStep" onclick="handleChangeQuantity('${item.id}', 1)" aria-label="Tăng số lượng">+</button>
                </div>
            </td>
            <td class="cartPhone__total">
                <p>${formatPrice(thanhTien)}</p>
                <button class="btnDanger" onclick="handleDelCart('${item.id}')">Xóa</button>
            </td>
        </tr>
    `;
  });

  if (cart.mangGioHang.length === 0) {
    content = `
        <tr>
            <td colspan="3" class="cartPhone__empty">
                <p>Giỏ hàng đang trống</p>
                <span>Chọn một mẫu máy và bấm "Thêm vào giỏ".</span>
            </td>
        </tr>
    `;
  }

  getId("tblGioHang").innerHTML = content;
  getId("tongTien").innerHTML = formatPrice(tongTien);
  getId("cartCount").innerHTML = tongSoLuong;
}

/**
 * Tăng / giảm số lượng
 *  - Truyền vào id, tìm vị trí trong giỏ hàng, lấy quantity ra tăng hoặc giảm, render lại
 */
function handleChangeQuantity(id, sl) {
  cart.capNhatSoLuong(id, sl);
  renderCart();
  setLocalStorage();
}

window.handleChangeQuantity = handleChangeQuantity;

/**
 * Xóa sản phẩm ra khỏi giỏ hàng
 */
function handleDelCart(id) {
  cart.xoaGH(id);
  renderCart();
  setLocalStorage();
}

window.handleDelCart = handleDelCart;

/**
 * Thanh toán
 *  - Clear giỏ hàng, set mảng giỏ hàng về mảng rỗng []
 */
getId("btnThanhToan").onclick = function () {
  if (cart.mangGioHang.length === 0) {
    alert("Giỏ hàng đang trống!");
    return;
  }

  alert(`Thanh toán thành công: ${getId("tongTien").innerHTML}`);
  cart.mangGioHang = [];
  renderCart();
  setLocalStorage();

  //* Close modal
  document.getElementsByClassName("close")[0].click();
};

/**
 * Lưu giỏ hàng vào localStorage
 */
function setLocalStorage() {
  const dataString = JSON.stringify(cart.mangGioHang);
  localStorage.setItem("CART", dataString);
}

/**
 * Lấy giỏ hàng từ localStorage (load lại khi vào trang)
 */
function getLocalStorage() {
  const dataString = localStorage.getItem("CART");
  if (dataString) {
    cart.mangGioHang = JSON.parse(dataString);
  }
  renderCart();
}

getLocalStorage();
fetchListProduct();
