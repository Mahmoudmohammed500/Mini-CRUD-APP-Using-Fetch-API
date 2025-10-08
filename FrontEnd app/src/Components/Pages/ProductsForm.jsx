import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { StyledButton } from "../../Style/Button.styled";
import { useEffect, useState } from "react";
import {
  addProduct,
  fetchOneProduct,
  updateProducts,
} from "../../API/ProductsApi";
import { NavLink, useLocation, useNavigate, useParams } from "react-router-dom";

export default function ProductsForm() {
  const idparams = useParams();
  const navigate = useNavigate();
  const { id } = idparams;
  const location = useLocation();
  const { pathname } = location;
  const isEdit = pathname.includes("edit");
  const [formData, setformData] = useState({
    title: "",
    price: "",
  });

  useEffect(() => {
    if (isEdit == true) {
      fetchOneProduct(id).then((res) => {
        setformData(res.data);
      });
    }
  }, []);

  const HandeleChange = (e) => {
    const { name, value } = e.target;
    setformData({ ...formData, [name]: value });
  };

  const HandeleSubmit = (e) => {
    e.preventDefault();
    if (isEdit == true) {
      if (formData.title != "" && formData.title != "") {
        updateProducts(id, formData);
      }
    } else {
      if (formData.title != "" && formData.title != "") {
        addProduct(formData);
      }
    }
    navigate("/products");
    setformData({
      title: "",
      price: "",
    });
  };
  console.log("formData =", formData);
  return (
    <>
      <h1 className="pagehead mt-5">Products Form</h1>
      <Form onSubmit={HandeleSubmit} className="form">
        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>Product Name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter Product Name..."
            name="title"
            value={formData.title}
            onChange={HandeleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label>Price</Form.Label>
          <Form.Control
            type="number"
            placeholder="Enter Price..."
            name="price"
            value={formData.price}
            onChange={HandeleChange}
          />
        </Form.Group>
        <StyledButton>
          {isEdit == true ? "Edit Product" : "Add Product"}
        </StyledButton>
        <NavLink to="/products">
          <StyledButton className="ms-5 mt-4">Back To Products</StyledButton>
        </NavLink>
      </Form>
    </>
  );
}
