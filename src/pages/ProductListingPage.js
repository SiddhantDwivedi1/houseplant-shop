import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import "./ProductListingPage.css";

const ProductListingPage = () => {
  const dispatch = useDispatch();
  const [addedToCart, setAddedToCart] = useState([]);

  const plants = [
    // Succulents Category
    {
      id: 1,
      name: "Snake Plant",
      price: 15.99,
      category: "Succulents",
      image:
        "https://images.unsplash.com/photo-1593482892540-3c19ea032c9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    },
    {
      id: 2,
      name: "Aloe Vera",
      price: 12.99,
      category: "Succulents",
      image:
        "https://images.unsplash.com/photo-1509587584298-0f3b3a3a1797?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    },

    // Flowering Plants Category
    {
      id: 3,
      name: "Peace Lily",
      price: 24.99,
      category: "Flowering Plants",
      image:
        "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    },
    {
      id: 4,
      name: "Orchid",
      price: 34.99,
      category: "Flowering Plants",
      image:
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    },

    // Foliage Plants Category
    {
      id: 5,
      name: "Monstera Deliciosa",
      price: 29.99,
      category: "Foliage Plants",
      image:
        "https://images.unsplash.com/photo-1545239705-1564e58b9e4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    },
    {
      id: 6,
      name: "Fiddle Leaf Fig",
      price: 39.99,
      category: "Foliage Plants",
      image:
        "https://images.unsplash.com/photo-1586093248977-052653bd4314?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    },
  ];

  const categories = ["Succulents", "Flowering Plants", "Foliage Plants"];

  const handleAddToCart = (plant) => {
    dispatch(addToCart(plant));
    setAddedToCart([...addedToCart, plant.id]);
  };

  const isAddedToCart = (plantId) => {
    return addedToCart.includes(plantId);
  };

  return (
    <div className="product-listing">
      <div className="container">
        <h1 className="page-title">Our Plant Collection</h1>

        {categories.map((category) => (
          <div key={category} className="category-section">
            <h2 className="category-title">{category}</h2>
            <div className="plants-grid">
              {plants
                .filter((plant) => plant.category === category)
                .map((plant) => (
                  <div key={plant.id} className="plant-card">
                    <img
                      src={plant.image}
                      alt={plant.name}
                      className="plant-image"
                    />
                    <div className="plant-info">
                      <h3 className="plant-name">{plant.name}</h3>
                      <p className="plant-price">${plant.price}</p>
                      <button
                        className={`add-to-cart-btn ${
                          isAddedToCart(plant.id) ? "disabled" : ""
                        }`}
                        onClick={() => handleAddToCart(plant)}
                        disabled={isAddedToCart(plant.id)}
                      >
                        {isAddedToCart(plant.id)
                          ? "Added to Cart"
                          : "Add to Cart"}
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductListingPage;
