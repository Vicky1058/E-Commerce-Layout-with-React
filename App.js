import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Container } from "react-bootstrap";
import Home from "./components/Home";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SignupScreen from "./components/screens/SignupScreen";
import LoginScreen from "./components/screens/LoginScreen";
import ProductScreen from "./components/screens/ProductScreen";
import CartScreen from "./components/screens/CartScreen";

import { CartProvider } from "./context/CartContext";

export default function App() {

  return (
    <CartProvider>
      <BrowserRouter>

        <Header />

        <main>
          <Container className="py-4">

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<ProductScreen />} />
              <Route path="/cart" element={<CartScreen />} />
              <Route path="/signup" element={<SignupScreen />} />
              <Route path="/login" element={<LoginScreen />} />
            </Routes>

          </Container>
        </main>

        <Footer />

      </BrowserRouter>
    </CartProvider>
  );
}