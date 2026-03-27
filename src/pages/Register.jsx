import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import LandingNav from "../components/LandingNav";
import { toast, ToastContainer } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const Register = () => {
  const [userDetails, setUserDetails] = useState({
    name: "",
    email: "",
    phone: 0,
    gender: "",
    address: "",
    profilePic: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setUserDetails({ ...userDetails, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      await axios.post("http://localhost:5000/api/register", userDetails);
      console.log(userDetails);
      toast.success("user register successfully");
      setTimeout(() => {
        navigate("/login");
      }, 3000);
    } catch (error) {
      toast.error("failed to register");
      console.log(error);
    }
  };

  return (
    <div id="main-container">
      <LandingNav />
      <div id="form">
        <Form id="register-container" onSubmit={handleSubmit}>
          <h1>Register </h1>

          <Row className="mb-3">
            <Form.Group as={Col} controlId="formGridEmail">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                onChange={handleChange}
                placeholder="Enter name"
              />
            </Form.Group>
            <Form.Group as={Col} controlId="formGridEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                onChange={handleChange}
                placeholder="Enter email"
              />
            </Form.Group>
          </Row>
          <Form.Group>
            <Form.Label className="mx-3">Gender </Form.Label>
            <Form.Check
              inline
              type="radio"
              onChange={handleChange}
              name="gender"
              value="Male"
            />
            Male
            <Form.Check
              inline
              type="radio"
              onChange={handleChange}
              name="gender"
              value="Female"
            />
            Female
          </Form.Group>

          <Row className="mb-3">
            <Form.Group as={Col} controlId="formGridPassword">
              <Form.Label>Create Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                onChange={handleChange}
                placeholder="Password"
              />
            </Form.Group>

            <Form.Group as={Col} controlId="formGridCity">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                name="phone"
                onChange={handleChange}
                placeholder="+91"
              />
            </Form.Group>
          </Row>

          <Form.Group className="mb-3" controlId="formGridAddress1">
            <Form.Label>Address</Form.Label>
            <Form.Control
              name="address"
              onChange={handleChange}
              placeholder="1234 Main St"
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formGridAddress2">
            <Form.Label>ProfilePic </Form.Label>
            <Form.Control
              type="url"
              name="profilePic;"
              onChange={handleChange}
              placeholder="Enter Profile Src (https://... )"
            />
          </Form.Group>

          <Form.Group className="mb-3" id="formGridCheckbox">
            <Form.Check type="checkbox" label="Check me out" />
          </Form.Group>

          <div id="btn">
            <Button variant="primary" className="mx-3" type="submit">
              Sign-Up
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

export default Register;
