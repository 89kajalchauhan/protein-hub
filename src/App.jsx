import React from 'react'
import { NavLink } from "react-router-dom";
import Navbar from './Components/Navbar'
import Home from  "./Pages/Home"
import Products from "./Pages/Product"
import About from "./Pages/About"
import Contact from "./Pages/Contact"
import Cart from "./Pages/cart"
import { Router, Routes } from 'react-router-dom'
const App = () => {
  return (
  <>
  <Navbar />
  <Routes>
  <Route path="/" element={<Home />}/>
  <Route path="/" element={<Product/>}/>
  <Route path="/" element={<About />}/>
  <Route path="/" element={<Contact />}/>
  <Route path="/" element={<Cart />}/>
  </Routes>
      <h1 style={{ color: "white" }}>APP WORKING</h1>

  </>
  )
}

export default App
