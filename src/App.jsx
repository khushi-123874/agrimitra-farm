import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Navbar from "./components/Navbar";  
import Footer from "./components/Footer"; 
import Home from "./pages/Home";
import Weather from "./pages/Weather";
import Mandi from "./pages/mandi";
import Schemes from "./pages/Schemes";
import About from "./pages/About";
import Register from "./pages/register";
import Login from "./pages/Login";
function App() {
  return (
    <Router>
      <ScrollToTop/>
      <Navbar /> 
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/weather" element={<Weather />} />
        <Route path="/mandi-prices" element={<Mandi />} />
        <Route path="/schemes" element={<Schemes />} />
        <Route path="/about" element={<About />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      <Footer />  
    </Router>
  );
}

export default App;
