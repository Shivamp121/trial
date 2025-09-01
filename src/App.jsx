import "./App.css";
import React from "react";
import { Navbar } from "./Components/Navbar";
import { Route,Routes } from "react-router-dom";
import { Home, } from "./Components/Home";
import { Cart } from "./Components/Cart";
import { useEffect } from "react";
function App() {
  
  return (
  <div>
   <div>
   <Navbar/>
   <Routes>
    <Route path="/" element= {<Home/>} />
     <Route path="/Cart" element={<Cart/>} />
   </Routes>
   </div>

  </div>
  );
}

export default App;
