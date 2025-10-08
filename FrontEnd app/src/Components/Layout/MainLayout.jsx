import React from "react";
import SharedLayout from "./SharedLayout";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "../Pages/Home";
import OurProduts from "../Pages/OurProduts";
import ProductsForm from "../Pages/ProductsForm";
import ProductDetails from "../Pages/ProductDetails";
import NotFoundPage from "../Pages/NotFoundPage";

export default function MainLayout() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SharedLayout />}>
            <Route index element={<Home />} />
            <Route path="products" element={<OurProduts />} />
            <Route path="products/:id" element={<ProductDetails />} />
            <Route path="products/add" element={<ProductsForm />} />
            <Route path="products/:id/edit" element={<ProductsForm />} />
            <Route path="*" element={<NotFoundPage />} />

            {/*   This Route To Error Page if Url incorrect */}
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}
