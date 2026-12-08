function getId(id) {
  return document.getElementById(id);
}

class Validation {
  /**
   * Kiểm tra rỗng
   */
  kiemTraRong(value, spanId, mess) {
    if (value === "") {
      getId(spanId).innerHTML = mess;
      getId(spanId).style.display = "block";
      return false;
    }

    getId(spanId).innerHTML = "";
    getId(spanId).style.display = "none";
    return true;
  }

  /**
   * Kiểm tra số (> 0)
   */
  kiemTraSo(value, spanId, mess) {
    const letter = /^[0-9]+(\.[0-9]+)?$/;
    if (value.match(letter) && Number(value) > 0) {
      getId(spanId).innerHTML = "";
      getId(spanId).style.display = "none";
      return true;
    }

    getId(spanId).innerHTML = mess;
    getId(spanId).style.display = "block";
    return false;
  }

  /**
   * Kiểm tra đã chọn loại sản phẩm chưa
   */
  kiemTraChonLoai(selectId, spanId, mess) {
    if (getId(selectId).selectedIndex !== 0) {
      getId(spanId).innerHTML = "";
      getId(spanId).style.display = "none";
      return true;
    }

    getId(spanId).innerHTML = mess;
    getId(spanId).style.display = "block";
    return false;
  }
}

export default Validation;
