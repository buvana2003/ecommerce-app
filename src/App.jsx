import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from './Components/Navbar/Navbar';
import Shop from './Pages/shop';
import ShopCategory from './Pages/shopcategory';
import Product from './Pages/product';
import Cart from './Pages/cart';
import LoginSignup from './Pages/loginsignup';
import Footer from './Components/Footer/Footer';
import men_banner from'./assets/banner_mens.png';
import women_banner from'./assets/banner_women.png';
import kid_banner from './assets/banner_kids.png';
import Company from './Pages/Company/Company'

function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Shop />} />
          <Route path='/mens' element={<ShopCategory  banner={men_banner}category="men" />} />
          <Route path='/womens' element={<ShopCategory banner={women_banner} category="women" />} />
          <Route path='/kids' element={<ShopCategory banner={kid_banner} category="kid" />} />
          <Route path='/product/:productId' element={<Product />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/login' element={<LoginSignup />} />
          <Route path='/company' element={<Company/>} />
        </Routes>
        <Footer/>
    
      
      </BrowserRouter>
    </div>
  );
}

export default App;