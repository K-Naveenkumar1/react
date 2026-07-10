import React from "react";
import ProductsComponent from "../components/Products";

function ProductsPage() {
  return (
    <div>
      <h2 style={{ textAlign: "center", marginTop: "20px" }}>Our Products</h2>
      <ProductsComponent />
    </div>
  );
}

export default ProductsPage;