import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Layout/Navbar.jsx";
import Login from "./components/auth/Login.jsx";
import Register from "./components/auth/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import CustomerView from "./components/customers/CustomerView.jsx";

const Private = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" replace />;
};

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div style={{ maxWidth: 960, margin: "0 auto", padding: 16 }}>
        <Routes>
          <Route path="/" element={<Private><Dashboard/></Private>} />
          <Route path="/customer/:id" element={<Private><CustomerView/></Private>} />
          <Route path="/register" element={<Register/>} />
          <Route path="/login" element={<Login/>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
