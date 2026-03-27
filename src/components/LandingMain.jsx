import React from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

const LandingMain = () => {
  return (
    <div className="m-5">
      <Card className="text-center">
        <Card.Header>
          2026{" "}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            class="bi bi-c-circle"
            viewBox="0 0 16 16"
          >
            <path d="M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8.146 4.992c-1.212 0-1.927.92-1.927 2.502v1.06c0 1.571.703 2.462 1.927 2.462.979 0 1.641-.586 1.729-1.418h1.295v.093c-.1 1.448-1.354 2.467-3.03 2.467-2.091 0-3.269-1.336-3.269-3.603V7.482c0-2.261 1.201-3.638 3.27-3.638 1.681 0 2.935 1.054 3.029 2.572v.088H9.875c-.088-.879-.768-1.512-1.729-1.512" />
          </svg>{" "}
          Copy Right{" "}
        </Card.Header>
        <Card.Body>
          <Card.Title>Welcome to Alpha Mart</Card.Title>
          <Card.Text>
            With supporting text below as a natural lead-in to additional
            content.
          </Card.Text>
          <Button variant="primary" className="mx-2">
            <a href="/login">Sign In</a>
          </Button>
          <Button variant="primary">
            <a href="/register">Sign Up</a>
          </Button>
        </Card.Body>
      
      </Card>
    </div>
  );
};

export default LandingMain;
