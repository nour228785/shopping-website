import React, { useContext } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/header";
import Home from "./pages/Home";
import Shop from "./pages/shop";
import About from "./pages/About";
import Footer from "./components/footer";
import { useState } from "react";
import "../src/App.css";
import { CartContext } from "./context/cartcontext";

function App() {
 const {cartItems,addtocart} = useContext(CartContext)
  return (
    <>
    
      <Router>
        <Header  />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Shop"  />
          <Route path="/About" element={<About />} />
        

        </Routes>
        <Footer />
      </Router>
    </>
  );
}

export default App;
