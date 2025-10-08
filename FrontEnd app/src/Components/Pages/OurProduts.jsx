import React, { useRef, useState } from "react";
import { StyledButton } from "../../Style/Button.styled";
import ProductsList from "./ProductsList";
import { NavLink } from "react-router-dom";

export default function OurProduts() {
  const inputref = useRef();
  const [searchitem, setsearchitem] = useState(null);

  const HandelChange = () => {
    setsearchitem(inputref.current.value);
  };

  return (
    <div className="Ourproduts">
      <h1 className="pagehead">Our Products</h1>
      <div
        style={{ width: "50%", margin: "4rem auto 2.5rem" }}
        className="d-flex justify-content-center gap-5"
      >
        <NavLink to="add">
          <StyledButton>Add Product</StyledButton>
        </NavLink>

        <input
          style={{ flex: "1" }}
          type="text"
          placeholder="Search Products..."
          ref={inputref}
          onChange={HandelChange}
        />
      </div>
      <ProductsList searchitem={searchitem} />
    </div>
  );
}
