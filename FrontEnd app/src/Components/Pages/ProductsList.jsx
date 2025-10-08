import Table from "react-bootstrap/Table";
import { FaEdit } from "react-icons/fa";
import { FaEye } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import { NavLink } from "react-router-dom";
import { deleteProduct, fetchProducts } from "../../API/ProductsApi";
import { useEffect, useState } from "react";

export default function ProductsList({ searchitem }) {
  const [Products, setProducts] = useState([]);
  const [AllProducts, setAllProducts] = useState([]);

  useEffect(() => {
    fetchProducts().then((res) => {
      setProducts(res.data);
      setAllProducts(res.data);
    });
  }, []);

  useEffect(() => {
    if (searchitem && Products.length > 0) {
      const searchedProduct = Products.filter(
        (p) =>
          p.id === searchitem ||
          p.title.toLowerCase().includes(searchitem.toLowerCase())
      );
      setProducts(searchedProduct);
    } else {
      setProducts(AllProducts);
    }
  }, [searchitem, AllProducts]);

  const HandelDelete = (id) => {
    deleteProduct(id);
    const resProducts = Products.filter((p) => p.id != id);
    setProducts(resProducts);
  };
  return (
    <>
      <Table striped bordered hover>
        <thead className="text-center">
          <tr>
            <th>ID</th>
            <th>Product Name</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {Products.map((product) => (
            <tr key={product.id} className="text-center">
              <td>{product.id}</td>
              <td>{product.title}</td>
              <td>{product.price}$</td>
              <td className="d-flex justify-content-center gap-3">
                <NavLink to={`${product.id}/edit`}>
                  <FaEdit
                    style={{ cursor: "pointer" }}
                    size={24}
                    color="green"
                  />
                </NavLink>

                <NavLink to={`${product.id}`}>
                  <FaEye style={{ cursor: "pointer" }} size={24} color="blue" />
                </NavLink>

                <MdDeleteForever
                  style={{ cursor: "pointer" }}
                  size={24}
                  color="red"
                  onClick={() => HandelDelete(product.id)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
}
