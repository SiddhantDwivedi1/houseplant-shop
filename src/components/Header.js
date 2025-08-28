import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import "./Header.css";

const Header = () => {
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          🌱 Paradise Nursery
        </Link>

        <nav className="navigation">
          <Link to="/products" className="nav-link">
            Products
          </Link>
          <Link to="/cart" className="nav-link cart-link">
            🛒 Cart ({totalQuantity})
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
