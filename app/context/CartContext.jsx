"use client";
import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  // 👉 Agregar producto al carrito
  const addToCart = (product) => {
    setCart((prev) => {
      // Si el producto ya existe, aumentamos cantidad
      const existing = prev.find((p) => p.id === product.id);
      if (existing) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      // Si no existe, lo agregamos con qty=1
      return [...prev, { ...product, qty: 1 }];
    });
  };

  // 👉 Eliminar producto del carrito
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
  };

    // Vaciar carrito completo
  const clearCart = () => {
    setCart([]);
  };


  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart,clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
