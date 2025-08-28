import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../redux/cartSlice";
import { Link } from "react-router-dom";
import "./ShoppingCartPage.css";

const ShoppingCartPage = () => {
  const dispatch = useDispatch();
  const { items, totalQuantity, totalPrice } = useSelector(
    (state) => state.cart
  );

  const handleIncrease = (id) => {
    dispatch(increaseQuantity(id));
  };

  const handleDecrease = (id) => {
    dispatch(decreaseQuantity(id));
  };

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleCheckout = () => {
    alert("Coming Soon! Checkout functionality will be available soon.");
  };

  return (
    <div className="shopping-cart">
      <div className="container">
        <h1 className="page-title">Shopping Cart</h1>

        {/* Cart Summary */}
        <div className="cart-summary">
          <div className="summary-item">
            <span className="summary-label">Total Items:</span>
            <span className="summary-value">{totalQuantity}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Total Cost:</span>
            <span className="summary-value">${totalPrice.toFixed(2)}</span>
          </div>
        </div>

        {/* Cart Items */}
        {items.length === 0 ? (
          <div className="empty-cart">
            <h2>Your cart is empty</h2>
            <p>Add some beautiful plants to your cart!</p>
            <Link to="/products" className="continue-shopping-btn">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map((item) => (
                <div key={item.id} className="cart-item">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="item-image"
                  />

                  <div className="item-details">
                    <h3 className="item-name">{item.name}</h3>
                    <p className="item-price">Unit Price: ${item.price}</p>
                    <p className="item-total">
                      Total: ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  <div className="quantity-controls">
                    <button
                      className="quantity-btn decrease"
                      onClick={() => handleDecrease(item.id)}
                    >
                      -
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button
                      className="quantity-btn increase"
                      onClick={() => handleIncrease(item.id)}
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="delete-btn"
                    onClick={() => handleRemove(item.id)}
                  >
                    🗑️ Delete
                  </button>
                </div>
              ))}
            </div>

            {/* Cart Actions */}
            <div className="cart-actions">
              <Link to="/products" className="continue-shopping-btn">
                Continue Shopping
              </Link>

              <button className="checkout-btn" onClick={handleCheckout}>
                Checkout - ${totalPrice.toFixed(2)}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ShoppingCartPage;
