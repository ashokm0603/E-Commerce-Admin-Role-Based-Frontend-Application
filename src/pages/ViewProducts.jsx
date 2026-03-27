import axios from "axios";
import React, { useEffect, useState } from "react";
import { Button, Card, Col, Row } from "react-bootstrap";
import AdminNav from "../components/AdminNav";
import Form from "react-bootstrap/Form";

const ViewProducts = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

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

  return (
    <>
      <AdminNav />
      <div id="search-Input">
        <h2>Search :</h2>
        <Form.Control
          onChange={filterProduct}
          type="search"
          placeholder="Search Product Names"
        />
      </div>

      <h1>Products :</h1>
      <Row xs={1} md={3} className="g-4 m-5">
        {filteredProducts.map((product, idx) => (
          <Col key={idx}>
            <Card>
              <Card.Img
                style={{ height: "250px" }}
                variant="top"
                src={product.imageSrc}
              />
              <Card.Body>
                <Card.Title>
                  {" "}
                  <span>Name : :</span>
                  {product.name}
                </Card.Title>
                <Card.Text>
                  {" "}
                  <span>Cost:</span> {product.cost}
                </Card.Text>
                <Card.Text>
                  {" "}
                  <span>About:</span> {product.description}
                </Card.Text>
                <Card.Text>
                  {" "}
                  <span>Ratings:</span> {product.ratings}
                  
                </Card.Text>
                <Button variant="primary" className="mx-3">Buy</Button>
                <Button variant="warning">Add Cart</Button>
                <Card.Text>
                  {" "}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  );
};

export default ViewProducts;
