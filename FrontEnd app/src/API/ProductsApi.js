import axios from "axios";

const baseUrl = "http://localhost:5000/products";

const fetchProducts = async () => axios.get(baseUrl);
const fetchOneProduct = async (id) => axios.get(`${baseUrl}/${id}`);
const addProduct = async (product) => axios.post(baseUrl, product);
const updateProducts = async (id, product) =>
  axios.put(`${baseUrl}/${id}`, product);
const deleteProduct = async (id) => axios.delete(`${baseUrl}/${id}`);

export {
  fetchProducts,
  fetchOneProduct,
  addProduct,
  updateProducts,
  deleteProduct,
};
