import React, { useEffect, useState } from "react";
import { AiFillStar } from "react-icons/ai";
import { StyledButton } from "../../Style/Button.styled";
import { NavLink, useParams } from "react-router-dom";
import { fetchOneProduct, fetchProducts } from "../../API/ProductsApi";
export default function ProductDetails() {
  const [OneProduct, setOneProduct] = useState({});
  const ParamsId = useParams();
  const { id } = ParamsId;
  useEffect(() => {
    fetchOneProduct(id).then((res) => {
      setOneProduct(res.data);
    });
  }, []);
  return (
    <div>
      <h1 className="pagehead mt-5">More Details</h1>
      <div className="Details">
        <div>
          <h3>
            Product Id : <span>{OneProduct.id}</span>
          </h3>
          <h3>
            Product Name : <span>{OneProduct.title}</span>
          </h3>
          <h3>
            Product Price : <span>{OneProduct.price} $</span>
          </h3>
        </div>
        <div>
          <AiFillStar className="me-2" size={30} color="orange" />
          <AiFillStar className="me-2" size={30} color="orange" />
          <AiFillStar className="me-2" size={30} color="orange" />
          <AiFillStar className="me-2" size={30} color="orange" />
          <AiFillStar className="me-2" size={30} color="orange" />
        </div>
        <NavLink to="/products">
          <StyledButton className="mt-4">Back To Products Page</StyledButton>
        </NavLink>
      </div>
    </div>
  );
}
