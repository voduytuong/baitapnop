class Api {
  getListProductAPI() {
    const url = "https://6b16c12d4dc1db2e1e17c5e4.mockapi.io/Poduct";
    const promise = axios({
      url: url,
      method: "GET",
    });

    return promise;
  }

  addProductAPI(product) {
    return axios({
      url: "https://6b16c12d4dc1db2e1e17c5e4.mockapi.io/Poduct",
      method: "POST",
      data: product,
    });
  }

  deleteProductAPI(id) {
    return axios({
      url: `https://6b16c12d4dc1db2e1e17c5e4.mockapi.io/Poduct/${id}`,
      method: "DELETE",
    });
  }

  getProductByIdAPI(id) {
    return axios({
      url: `https://6b16c12d4dc1db2e1e17c5e4.mockapi.io/Poduct/${id}`,
      method: "GET",
    });
  }

  updateProductAPI(product) {
    return axios({
      url: `https://6b16c12d4dc1db2e1e17c5e4.mockapi.io/Poduct/${product.id}`,
      method: "PUT",
      data: product,
    });
  }
}

export default Api;
