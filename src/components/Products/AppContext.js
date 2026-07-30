import React, { createContext, useState, useEffect } from "react";

export const AppContext = createContext();

const getStoredCart = () => {
  try {
    const stored = localStorage.getItem("libaslegrace_cart");
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

export const AppProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(getStoredCart);

  useEffect(() => {
    localStorage.setItem("libaslegrace_cart", JSON.stringify(cartItems));
  }, [cartItems]);
  const [hijabsdata] = useState([
    { id: 1, name: "CHIFFON HIJAB AMBLISH", price: 700, image: "images/h1.jpg" },
    { id: 2, name: "CHIFFON HIJABCLESTIL", price: 500, image: "images/h2.jpg" },
    { id: 3, name: "Graceful CHIFFON HIJAB", price: 600, image: "images/h3.jpg" },
    { id: 4, name: "Floral CHIFFON HIJAB SUNDRESS", price: 780, image: "images/h4.jpg" },
    { id: 5, name: "Dreamy Chiffon HIJAB", price: 630, image: "images/h5.jpg" },
    { id: 10, name: "ACHIFFON HIJAB", price: 455, image: "images/h10.jpg" },
    { id: 11, name: "DREAMY CHIFON ", price: 560, image: "images/h11.jpg" },
    { id: 12, name: "CHIFFON HIJAB MA", price: 650, image: "images/h12.jpg" },
    { id: 6, name: "CHIFFON HIJAB WRAP s", price: 535, image: "images/h3.jpg" },
  ]);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const increaseQuantity = (item) => {
    setCartItems((prev) =>
      prev.map((cartItem) =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      )
    );
  };

  const decreaseQuantity = (item) => {
    setCartItems((prev) =>
      prev.map((cartItem) => {
        if (cartItem.id === item.id && cartItem.quantity > 1) {
          return { ...cartItem, quantity: cartItem.quantity - 1 };
        }
        return cartItem;
      })
    );
  };

  const removeItem = (item) => {
    setCartItems((prev) => prev.filter((cartItem) => cartItem.id !== item.id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AppContext.Provider
      value={{
        hijabsdata,
        cartItems,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeItem,
        clearCart,
        cartCount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};