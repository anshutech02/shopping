import React, { useState } from "react";
import axios from "axios";

const CreateProduct = () => {
  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]:
        e.target.name === "price"
          ? Number(e.target.value)
          : e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/createProduct",
        product
      );

      alert("Product created successfully");
      console.log(response.data);

      // Clear form
      setProduct({
        name: "",
        description: "",
        price: "",
        image: "",
      });
    } catch (error) {
      console.error(error);
      alert(
        error.response?.data?.message || "Failed to create product"
      );
    }
  };

  return (
    <div style={{ width: "400px", margin: "50px auto" }}>
      <h2>Create Product</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name</label>
          <br />
          <input
            type="text"
            name="name"
            value={product.name}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Description</label>
          <br />
          <textarea
            name="description"
            value={product.description}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Price</label>
          <br />
          <input
            type="number"
            name="price"
            value={product.price}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Image URL</label>
          <br />
          <input
            type="text"
            name="image"
            value={product.image}
            onChange={handleChange}
            required
          />
        </div>

        <br />
        <button type="submit">Create Product</button>
      </form>
    </div>
  );
};

export default CreateProduct;