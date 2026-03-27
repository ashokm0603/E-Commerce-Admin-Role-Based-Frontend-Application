/* eslint-disable no-unused-vars */
import axios from "axios";
import React, { useEffect, useState } from "react";
import { Button, Card, Col, Row } from "react-bootstrap";
import AdminNav from "../components/AdminNav";
import Form from "react-bootstrap/Form";
import { toast } from "react-toastify";

const UpdateProduct = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [productDetails, setProductDetails] = useState({
    name: "",
    cost: 0,
    description: "",
    categories: "",
    ratings: "",
    imageSrc: "",
  });
  const fetchProducts = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/get-allproducts",
      );
      console.log(response.data);
      setProducts(response.data.allProducts);
      setFilteredProducts(response.data.allProducts);
    } catch (error) {
      console.log(error);
    }
  };

  const filterProduct = (e) => {
    const input = e.target.value.toLowerCase();
    const filtered = products.filter((product) =>
      product.name.toLowerCase().includes(input),
    );
    setFilteredProducts(filtered);
  };
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchProducts();
  }, []);

    const handleChange = (e) => {
    setProductDetails({ ...productDetails, [e.target.name]: e.target.value });
  };

  const getProduct = async (id) => {
    try {
      const response = await axios.get(`http://localhost:5000/api/getproduct/${id}`);
      const data = response.data.product || response.data;
      setProductDetails({
        name: data.name || "",
        cost: data.cost || 0,
        description: data.description || "",
        categories: data.categories || "",
        ratings: data.ratings || "",
        imageSrc: data.imageSrc || "",
      });
      setSelectedProductId(id);
    } catch (error) {
      console.log(error);
      toast.error("Failed to load product details");
    }
  };

  const updateProduct = async (e) => {
    e.preventDefault();
    if (!selectedProductId) {
      toast.warning("Please select a product to update first");
      return;
    }
    try {
      await axios.put(`http://localhost:5000/api/update-product/${selectedProductId}`, productDetails);
      toast.success("Product updated successfully");
      fetchProducts();
      setProductDetails({
        name: "",
        cost: 0,
        description: "",
        categories: "",
        ratings: "",
        imageSrc: "",
      });
      setSelectedProductId(null);
    } catch (error) {
      console.log(error);
      toast.error("Failed to update product");
    }
  };

  return (
    <>
      <AdminNav />
      <div id="search-Input">
        <h2>Search Product to Update:</h2>
        <Form.Control
          onChange={filterProduct}
          type="search"
          placeholder="Search Product Names"
        />
      </div>

      <div className="row" id="update-container">
        <div className="col">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>cost</th>
                <th>Description</th>
                <th>Ratings</th>
                <th>imageSrc</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product, idx) => (
                <tr key={product._id || idx}>
                  <td>{product.name}</td>
                  <td>{product.cost}</td>
                  <td>{product.description}</td>
                  <td>{product.ratings}</td>
                  <td>
                    <img
                      src={product.imageSrc}
                      style={{ height: "90px", width: "90px" }}
                      alt=""
                    />
                  </td>

                  <td>
                    <Button variant="warning" onClick={() => getProduct(product._id)}>Edit</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="col">
          <Form onSubmit={updateProduct}>
            <h1>Update Product</h1>
            <Row className="mb-3">
              <Form.Group as={Col} controlId="formGridEmail">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  onChange={handleChange}
                  value={productDetails.name}
                  name="name"
                  type="text"
                  placeholder="Enter product Name"
                />
              </Form.Group>

              <Form.Group as={Col} controlId="formGridPassword">
                <Form.Label>Cost </Form.Label>
                <Form.Control
                  type="number"
                  onChange={handleChange}
                  value={productDetails.cost}
                  name="cost"
                  placeholder="₹"
                />
              </Form.Group>
            </Row>

            <Form.Group className="mb-3" controlId="formGridAddress1">
              <Form.Label>Description</Form.Label>
              <Form.Control
                onChange={handleChange}
                value={productDetails.description}
                name="description"
                placeholder="...."
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formGridAddress2">
              <Form.Label>Image Source </Form.Label>
              <Form.Control
                type="url"
                onChange={handleChange}
                value={productDetails.imageSrc}
                name="imageSrc"
                placeholder="https://..."
              />
            </Form.Group>

            <Row className="mb-3">
              <Form.Group as={Col} controlId="formGridState">
                <Form.Label>Categories</Form.Label>
                <Form.Select
                  onChange={handleChange}
                  value={productDetails.categories}
                  name="categories"
                >
                  <option value="">Choose Categories</option>
                  <option value="Cloths">Cloths</option>
                  <option value="Electronic Devices">Electronic Devices</option>
                  <option value="Beauty Items">Beauty Items</option>
                  <option value="Footwears">Footwears</option>
                  <option value="Assicories">Assicories</option>
                </Form.Select>
              </Form.Group>

              <Form.Group as={Col} controlId="formGridZip">
                <Form.Label>Ratings</Form.Label>
                <Form.Control onChange={handleChange} value={productDetails.ratings} name="ratings" />
              </Form.Group>
            </Row>

            <Form.Group className="mb-3" id="formGridCheckbox">
              <Form.Check type="checkbox" label="Check me out" />
            </Form.Group>

            <div id="btn">
              <Button variant="primary" type="submit" disabled={!selectedProductId}>
                Update Product
              </Button>

              <Button variant="warning" className="mx-3" type="reset" onClick={() => {
                setProductDetails({ name: "", cost: 0, description: "", categories: "", ratings: "", imageSrc: "" });
                setSelectedProductId(null);
              }}>
                Cancel
              </Button>
            </div>
          </Form>
        </div>
      </div>
    </>
  );
};

export default UpdateProduct;
