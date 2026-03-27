import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import LandingNav from "../components/LandingNav";
import { toast, ToastContainer } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const Login = () => {
  const [userDetails, setUserDetails] = useState({
    username: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setUserDetails({ ...userDetails, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      await axios.post("http://localhost:5000/api/login", userDetails);
      console.log(userDetails);
      toast.success(" Login successfully 😊");
      setTimeout(() => {
        navigate("/admin-home");
      }, 3000);
    } catch (error) {
      toast.error("failed to Login 😔");
      console.log(error);
    }
  };

  return (
    <div id="main-container">
      <LandingNav />
      <div id="form">
        <Form id="register-container" onSubmit={handleSubmit}>
        <h1>Login </h1>
        <Form.Group as={Col} controlId="formGridEmail">
          <Form.Label>Username</Form.Label>
          <Form.Control
            type="email"
            name="username"
            onChange={handleChange}
            placeholder="Enter your registered email"
          />
        </Form.Group>
        <Form.Group as={Col} controlId="formGridEmail">
          <Form.Label>Password</Form.Label>
          <Form.Control
            type="password"
            name="password"
            onChange={handleChange}
            placeholder="admin@123"
          />
        </Form.Group>

        <Form.Group className="mb-3" id="formGridCheckbox">
          <Form.Label>
            If you doesn't have account click here to{" "}
            <a href="/register">Register</a>
          </Form.Label>
        </Form.Group>

        <div id="btn">
          <Button variant="primary" className="mx-3" type="submit">
            Sign-In
          </Button>
          <Button variant="warning" type="reset">
            cancel
          </Button>
        </div>
      </Form>
      </div>

      <ToastContainer />
    </div>
  );
};

export default Login;
