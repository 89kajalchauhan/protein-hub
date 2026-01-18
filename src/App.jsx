import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";       // Make sure this exists and is imported
import About from "./Pages/About";     // Import About component here
import Contact from "./Pages/Contact"; // Import Contact component if used
import Cart from "./Pages/cart";
import Product from "./Pages/Product";

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />  {/* About must be imported */}
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/products" element={<Product />} />
      </Routes>
    </>
  );
};

export default App;
