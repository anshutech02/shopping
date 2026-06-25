import React from "react";
import "./Products.css";

const Products = ({ products }) => {
  return (
    <div className="productGridContainer">
      {products?.map((product, index) => {
        return (
          <div className="productContainer" key={index}>
            <div className="imageContainer">
              <img src={product.image} alt="" />
            </div>
            <div className="desc-container">
              <h1>{product.name}</h1>
              <p>{product.description}</p>
              <p>{product.price}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Products;
