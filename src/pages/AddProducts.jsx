import React, { useState } from "react";
import AdminNav from "../components/AdminNav";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
const AddProducts = () => {
  const [productDetails, setProductDetails] = useState({
    name: "",
    cost: 0,
    description: "",
    categories: "",
    ratings: "",
    imageSrc: "",
  });

  const handleChange = (e) => {
    setProductDetails({ ...productDetails, [e.target.name]: e.target.value });
  };

  const handleSubmit =async (e) => {
    try {
      e.preventDefault();

    await  axios.post("http://localhost:5000/api/add-product", productDetails);
      toast.success("Added Successfully");
      console.log(productDetails);
      
    } catch (error) {
      console.log(error);
      toast.error("Failed to Add");
    }
  };
  return (
    <div>
      <AdminNav />
      <div className="m-5">
        <Form onSubmit={handleSubmit}>
          <h1>Add Product</h1>
          <Row className="mb-3">
            <Form.Group as={Col} controlId="formGridEmail">
              <Form.Label>Name</Form.Label>
              <Form.Control
                onChange={handleChange}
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
                name="cost"
                placeholder="₹"
              />
            </Form.Group>
          </Row>

          <Form.Group className="mb-3" controlId="formGridAddress1">
            <Form.Label>Description</Form.Label>
            <Form.Control
              onChange={handleChange}
              name="description"
              placeholder="...."
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formGridAddress2">
            <Form.Label>Image Source </Form.Label>
            <Form.Control
              type="url"
              onChange={handleChange}
              name="imageSrc"
              placeholder="https://..."
            />
          </Form.Group>

          <Row className="mb-3">
            <Form.Group as={Col} controlId="formGridState">
              <Form.Label>Categories</Form.Label>
              <Form.Select
                onChange={handleChange}
                name="categories"
                defaultValue="Choose..."
              >
                <option>Choose Categories</option>
                <option>Cloths</option>
                <option>Electronic Devices</option>
                <option>Beauty Items</option>
                <option>Footwears</option>
                <option>Assicories</option>
              </Form.Select>
            </Form.Group>

            <Form.Group as={Col} controlId="formGridZip">
              <Form.Label>Ratings</Form.Label>
              <Form.Control onChange={handleChange} name="ratings" />
            </Form.Group>
          </Row>

          <Form.Group className="mb-3" id="formGridCheckbox">
            <Form.Check type="checkbox" label="Check me out" />
          </Form.Group>

          <div id="btn">
            <Button variant="primary" type="submit">
              Add Product
            </Button>

            <Button variant="warning" className="mx-3" type="reset">
              Cancel
            </Button>
          </div>
        </Form>
      </div>
      <ToastContainer/>
    </div>
  );
};

export default AddProducts;
