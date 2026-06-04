import { BrowserRouter, Routes, Route } from "react-router-dom";
import {FaShoppingCart,FaLaptop,FaMobileAlt} from "react-icons/fa";
import Header from "./components/Header";
import Footer from "./components/Footer"; 
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Products from "./pages/Products";
import "./App.css";


function App(){
  return (
    <BrowserRouter>
      <Header/>
        <div className="container">
          <Routes>
            <Route path="/" element={<Login/>}/>
            <Route path="/signup" element={<Signup/>}/>
            <Route path="/products" element={<Products/>}/>
          </Routes> 
        </div>

        <section className="about-store">
          <h2>Why Shop With Us?</h2>

          <p>
            Benjamin's Tech Hub provides premium electronics,
            gadgets and accessories for students, professionals
            and businesses throughout Uganda and beyond.
          </p>
        </section>

        <section className="stats">
          <div>
            <h1>10+</h1>
            <p>Premium Products</p>
          </div>

          <div>
            <h1>500+</h1>
            <p>Happy Customers</p>
          </div>

          <div>
            <h1>24/7</h1>
            <p>Customer Support</p>
          </div>

          <div>
            <h1>100%</h1>
            <p>Secure Shopping</p>
          </div>
        </section>

        <div className="logo">
          🚀 Benjamin's Tech Hub
        </div>
      <Footer/>
    </BrowserRouter>
  );
}


export default App;