import React from "react";
import AdminNav from "../components/AdminNav";
import IndividualIntervalsExample from "../components/IndividualIntervalsExample";
import Card from "react-bootstrap/Card";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
const AdminHome = () => {
  const features = [
    {
      title: "View Products",
      imageSrc:
        "https://cdn.dribbble.com/userupload/16544962/file/original-44b1f6e1c31a59c1a145208848f79b59.png?resize=752x",
      body: "This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.",
    },
    {
      title: "Add Products",
      imageSrc:
        "https://th.bing.com/th/id/OIP.41cJ6bvcbteNHEJ6Qp2-pwHaFX?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
      body: "This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.",
    },
    {
      title: "Add Products",
      imageSrc:
        "https://th.bing.com/th/id/OIP.41cJ6bvcbteNHEJ6Qp2-pwHaFX?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
      body: "This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.",
    },
    {
      title: "Add Products",
      imageSrc:
        "https://th.bing.com/th/id/OIP.41cJ6bvcbteNHEJ6Qp2-pwHaFX?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
      body: "This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.",
    },
    {
      title: "Update Products",
      imageSrc:
        "https://www.slideteam.net/media/catalog/product/p/r/product_development_update_powerpoint_ppt_template_bundles_slide01.jpg",
      body: "This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.",
    },
    {
      title: "Delete Products",
      imageSrc:
        "https://magecomp.com/blog/wp-content/uploads/2023/06/How-to-Remove-or-Delete-a-Product-on-Shopify-1.png",
      body: "This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.",
    },
  ];

  return (
    <div>
      <AdminNav />
      <IndividualIntervalsExample />

      <h1>Features: </h1>

      <Row xs={1} md={3} className="g-4 m-5">
        {features.map((product, idx) => (
          <Col key={idx}>
            <Card>
              <Card.Img
                style={{ height: "250px" }}
                variant="top"
                src={product.imageSrc}
              />
              <Card.Body>
                <Card.Title>{product.title}</Card.Title>
                <Card.Text>{product.body}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default AdminHome;
