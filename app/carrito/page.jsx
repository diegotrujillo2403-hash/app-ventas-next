// app/carrito/page.jsx
"use client";
import { useCart } from "../context/CartContext";

export default function CarritoPage() {
  const { cart, removeFromCart, clearCart } = useCart();

  return (
    <main className="p-4 text-center">
      <h2 className="text-xl font-bold mb-4">🛒 Carrito</h2>
      {cart.length === 0 ? (
        <p>Tu carrito está vacío</p>
      ) : (
        <ul className="space-y-4">
          {cart.map((p, i) => (
            <li
              key={i}
              className="flex justify-between items-center border p-2 rounded"
            >
              <span>
                {p.title} - ${p.price}
              </span>
              <button
                onClick={() => removeFromCart(p.id)}
                className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Eliminar
              </button>
            </li>
          ))}

          <button
            onClick={clearCart}
            className="bg-gray-700 text-white px-3 py-2 rounded hover:bg-gray-800"
          >
            Vaciar carrito
          </button>
        </ul>
      )}
    </main>
  );
}
