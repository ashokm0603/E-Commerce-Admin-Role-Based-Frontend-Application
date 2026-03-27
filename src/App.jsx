import React from "react";
import LandingPage from "./pages/LandingPage";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminHome from "./pages/AdminHome";
import ViewProducts from "./pages/ViewProducts";
import UpdateProduct from "./pages/UpdateProduct";
import DeleteProduct from "./pages/DeleteProduct";
import AddProducts from "./pages/AddProducts";
import DisplayUsers from "./pages/DisplayUsers";
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="" element={<LandingPage />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="admin-home" element={<AdminHome />} />
        <Route path="view-products" element={<ViewProducts />} />
        <Route path="update-products" element={<UpdateProduct />} />
        <Route path="delete-products" element={<DeleteProduct />} />
        <Route path="add-products" element={<AddProducts />} />
        <Route path="display-users" element={<DisplayUsers />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
