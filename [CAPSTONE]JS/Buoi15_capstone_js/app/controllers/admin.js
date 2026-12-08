import Api from "./../services/api.js";
import Product from "./../models/product.js";
import Validation from "./../models/validation.js";

const api = new Api();
const validation = new Validation();

//* Mảng danh sách sản phẩm lấy từ API (dùng để tìm kiếm, sắp xếp)
let listProduct = [];

function getId(id) {
  return document.getElementById(id);
}

//* Định dạng giá: 3500 => $3,500
function formatPrice(price) {
  return `$${Number(price).toLocaleString("en-US")}`;
}

//* Hiển thị tên hãng thống nhất (data API có cả iphone / Iphone)
function hienThiLoai(type) {
  return type.toLowerCase() === "iphone" ? "iPhone" : "Samsung";
}

function fetchListProduct() {
  const promise = api.getListProductAPI();

  promise
    .then(function (result) {
      listProduct = result.data;
      //* Giữ lại điều kiện tìm kiếm + sắp xếp đang chọn
      renderListProduct(getListByCondition());
    })
    .catch(function (error) {
      console.log(error);
      getId("tblDanhSachSP").innerHTML = `
        <tr>
            <td colspan="6" class="adminTable__empty">Không tải được danh sách sản phẩm. Kiểm tra kết nối mạng rồi tải lại trang.</td>
        </tr>
      `;
    });
}

function renderListProduct(data) {
  let content = "";
  data.forEach(function (product, i) {
    content += `
        <tr>
            <td class="adminTable__index">${i + 1}</td>
            <td>
              <div class="adminTable__product">
                <img src="${product.img}" alt="${product.name}" />
                <div>
                  <p class="adminTable__name">${product.name}</p>
                  <p class="adminTable__desc">${product.desc}</p>
                </div>
              </div>
            </td>
            <td><span class="tag">${hienThiLoai(product.type)}</span></td>
            <td class="adminTable__muted">${product.screen}</td>
            <td class="adminTable__price">${formatPrice(product.price)}</td>
            <td class="adminTable__actions">
              <button class="btnGhost" onclick="handleEdit('${product.id}')" data-toggle="modal" data-target="#myModal">Sửa</button>
              <button class="btnDanger" onclick="handleDel('${product.id}')">Xóa</button>
            </td>
        </tr>
    `;
  });

  if (data.length === 0) {
    content = `
        <tr>
            <td colspan="6" class="adminTable__empty">Không có sản phẩm nào khớp với từ khóa. Thử tìm bằng tên khác.</td>
        </tr>
    `;
  }

  getId("tblDanhSachSP").innerHTML = content;
  getId("soLuongSP").innerHTML = data.length;
}

/**
 * Tìm kiếm theo tên + Sắp xếp theo giá
 */
function getListByCondition() {
  const keyword = getId("txtSearch").value.trim().toLowerCase();
  const sapXep = getId("sapXepGia").value;

  //* Tìm kiếm sản phẩm theo tên
  const result = [];
  listProduct.forEach(function (product) {
    if (product.name.toLowerCase().indexOf(keyword) !== -1) {
      result.push(product);
    }
  });

  //* Sắp xếp theo giá tiền
  if (sapXep === "desc") {
    //* Từ lớn đến bé
    result.sort(function (a, b) {
      return Number(b.price) - Number(a.price);
    });
  } else if (sapXep === "asc") {
    //* Từ bé đến lớn
    result.sort(function (a, b) {
      return Number(a.price) - Number(b.price);
    });
  }

  return result;
}

getId("txtSearch").onkeyup = function () {
  renderListProduct(getListByCondition());
};

getId("sapXepGia").onchange = function () {
  renderListProduct(getListByCondition());
};

/**
 * Reset form + ẩn thông báo lỗi
 */
function resetForm() {
  getId("TenSP").value = "";
  getId("GiaSP").value = "";
  getId("ManHinh").value = "";
  getId("CameraSau").value = "";
  getId("CameraTruoc").value = "";
  getId("HinhSP").value = "";
  getId("LoaiSP").selectedIndex = 0;
  getId("MoTa").value = "";

  const listThongBao = document.getElementsByClassName("sp-thongbao");
  for (let i = 0; i < listThongBao.length; i++) {
    listThongBao[i].innerHTML = "";
    listThongBao[i].style.display = "none";
  }
}

/**
 * Edit Product
 */
function handleEdit(id) {
  resetForm();

  //* cập nhật title cho modal
  document.getElementsByClassName("modal-title")[0].innerHTML = "Cập nhật sản phẩm";

  //* Tạo nút Update cho modal
  const btnUpdate = `<button class="btnGhost" data-dismiss="modal">Hủy</button>
    <button class="btnPrimary" onclick="handleUpdate('${id}')">Lưu thay đổi</button>`;
  document.getElementsByClassName("modal-footer")[0].innerHTML = btnUpdate;

  const promise = api.getProductByIdAPI(id);
  promise
    .then(function (result) {
      const product = result.data;
      //* Dom tới thẻ input => populate các thẻ từ product ra
      getId("TenSP").value = product.name;
      getId("GiaSP").value = product.price;
      getId("ManHinh").value = product.screen;
      getId("CameraSau").value = product.backCamera;
      getId("CameraTruoc").value = product.frontCamera;
      getId("HinhSP").value = product.img;
      getId("LoaiSP").value = product.type.toLowerCase();
      getId("MoTa").value = product.desc;
    })
    .catch(function (error) {
      console.log(error);
    });
}

window.handleEdit = handleEdit;

/**
 * Update product
 */
function handleUpdate(id) {
  const product = getInfoProduct(id);
  //* Validation không hợp lệ => dừng lại
  if (!product) return;

  const promise = api.updateProductAPI(product);

  promise
    .then(function (result) {
      alert(`Đã cập nhật: ${result.data.name}`);
      //* Close modal
      document.getElementsByClassName("close")[0].click();
      //* Gọi lại hàm fetchListProduct
      fetchListProduct();
    })
    .catch(function (error) {
      console.log(error);
    });
}

window.handleUpdate = handleUpdate;

/**
 * Delete Product
 */
function handleDel(id) {
  const promise = api.deleteProductAPI(id);

  promise
    .then(function (result) {
      alert(`Đã xóa: ${result.data.name}`);
      fetchListProduct();
    })
    .catch(function (error) {
      console.log(error);
    });
}

window.handleDel = handleDel;

fetchListProduct();

/**
 * Thêm mới => Mở Modal
 *  - Reset form
 *  - Update title
 *  - Create "Add" button
 */
getId("btnThemSP").onclick = function () {
  resetForm();

  document.getElementsByClassName("modal-title")[0].innerHTML = "Thêm sản phẩm";

  const btnAdd = `<button class="btnGhost" data-dismiss="modal">Hủy</button>
    <button class="btnPrimary" onclick="handleAdd()">Thêm sản phẩm</button>`;
  document.getElementsByClassName("modal-footer")[0].innerHTML = btnAdd;
};

function getInfoProduct(id) {
  //* dom tới các thẻ input lấy value
  const name = getId("TenSP").value.trim();
  const price = getId("GiaSP").value.trim();
  const screen = getId("ManHinh").value.trim();
  const backCamera = getId("CameraSau").value.trim();
  const frontCamera = getId("CameraTruoc").value.trim();
  const img = getId("HinhSP").value.trim();
  const type = getId("LoaiSP").value;
  const desc = getId("MoTa").value.trim();

  //* Kiểm tra validation
  let isValid = true;

  isValid &= validation.kiemTraRong(
    name,
    "tbTenSP",
    "(*) Vui lòng nhập tên sản phẩm",
  );

  isValid &=
    validation.kiemTraRong(price, "tbGiaSP", "(*) Vui lòng nhập giá") &&
    validation.kiemTraSo(price, "tbGiaSP", "(*) Giá phải là số lớn hơn 0");

  isValid &= validation.kiemTraRong(
    screen,
    "tbManHinh",
    "(*) Vui lòng nhập màn hình",
  );

  isValid &= validation.kiemTraRong(
    backCamera,
    "tbCameraSau",
    "(*) Vui lòng nhập camera sau",
  );

  isValid &= validation.kiemTraRong(
    frontCamera,
    "tbCameraTruoc",
    "(*) Vui lòng nhập camera trước",
  );

  isValid &= validation.kiemTraRong(
    img,
    "tbHinhSP",
    "(*) Vui lòng nhập link hình sản phẩm",
  );

  isValid &= validation.kiemTraChonLoai(
    "LoaiSP",
    "tbLoaiSP",
    "(*) Vui lòng chọn hãng",
  );

  isValid &= validation.kiemTraRong(desc, "tbMoTa", "(*) Vui lòng nhập mô tả");

  if (!isValid) return null;

  //* Tạo đối tượng product từ lớp đối tượng Product
  const product = new Product(
    id,
    name,
    Number(price),
    screen,
    backCamera,
    frontCamera,
    img,
    desc,
    type,
  );

  //* Trả về product
  return product;
}

function handleAdd() {
  const product = getInfoProduct("");
  //* Validation không hợp lệ => dừng lại
  if (!product) return;

  const promise = api.addProductAPI(product);

  promise
    .then(function (result) {
      alert(`Đã thêm: ${result.data.name}`);
      //* Gọi lại hàm fetchListProduct
      fetchListProduct();
      //* Close modal
      document.getElementsByClassName("close")[0].click();
    })
    .catch(function (error) {
      console.log(error);
    });
}

window.handleAdd = handleAdd;
