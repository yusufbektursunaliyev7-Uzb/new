import React from "react";
import { Route, Routes } from "react-router-dom";
import Page from "./1Page";
import Navbar from "./Navbar";
import Home from "./Home";
import Shop from "./shop";
import Contact from "./contact";
import Login from "./login";
function App() {
  return (
                                     
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home /> } />
        <Route path="/about" element={<Page />} />
        <Route path="/shop" element={<Shop />} />
         <Route path="/contact" element={<Contact />} />
         <Route path="/login" element={<Login />} />
        
      </Routes>
      
    </div>
  );
}

export default App; 
