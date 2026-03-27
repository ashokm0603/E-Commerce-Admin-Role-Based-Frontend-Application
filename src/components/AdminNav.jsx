import { Button } from "react-bootstrap";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";

function AdminNav() {
  return (
    <Navbar expand="lg" id="admin-nav">
      <Container id="nav-subContainer">
        <Navbar.Brand href="/admin-home">
          <header>
            <img
              src="https://vectorseek.com/wp-content/uploads/2023/04/DMart-Logo-Vector.jpg"
              alt=""
            />
            <h1>Alpha Mart</h1>
          </header>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="/view-products">View Products</Nav.Link>
            <NavDropdown title="Features" id="basic-nav-dropdown">
              <NavDropdown.Item href="/add-products">
                Add Product
              </NavDropdown.Item>
              <NavDropdown.Item href="/delete-products">
                Delete Product
              </NavDropdown.Item>
              <NavDropdown.Item href="/update-products">
                Update Products
              </NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="/display-users">
                View All Users
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
      <Button>
        <a href="/login">
          Logout{" "}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            class="bi bi-box-arrow-right"
            viewBox="0 0 16 16"
          >
            <path
              fill-rule="evenodd"
              d="M10 12.5a.5.5 0 0 1-.5.5h-8a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 .5.5v2a.5.5 0 0 0 1 0v-2A1.5 1.5 0 0 0 9.5 2h-8A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h8a1.5 1.5 0 0 0 1.5-1.5v-2a.5.5 0 0 0-1 0z"
            />
            <path
              fill-rule="evenodd"
              d="M15.854 8.354a.5.5 0 0 0 0-.708l-3-3a.5.5 0 0 0-.708.708L14.293 7.5H5.5a.5.5 0 0 0 0 1h8.793l-2.147 2.146a.5.5 0 0 0 .708.708z"
            />
          </svg>
        </a>{" "}
      </Button>
    </Navbar>
  );
}

export default AdminNav;
