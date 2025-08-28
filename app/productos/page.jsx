"use client";
import { useEffect, useState } from "react";
import { getProductos } from "../lib/api";
import { useSearch } from "../context/SearchContext";
import { useCart } from "../context/CartContext";

export default function ProductosPage() {
  const { search } = useSearch(); 
  const { addToCart } = useCart(); // 🚀 usar carrito
  const [productos, setProductos] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const data = await getProductos();
      setProductos(data);
      setFiltered(data);
    }
    fetchData();
  }, []);

  useEffect(() => {
    const results = productos.filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(results);
  }, [search, productos]);

  return (
    <main className="p-4 text-center">
      <h2 className="text-xl font-semibold mb-4">Productos</h2>
      {filtered.length === 0 ? (
        <p>No se encontraron productos.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {filtered.map((p) => (
            <div key={p.id} className="border p-4 rounded shadow flex flex-col items-center gap-2">
              <h3 className="font-bold">{p.title}</h3>
              <img src={p.image} alt={p.title} className="h-32 mx-auto object-contain" />
              <p className="text-gray-600">${p.price}</p>
              <button
                onClick={() => addToCart(p)}
                className="p-2 bg-green-700 text-amber-50 hover:bg-green-800 cursor-pointer"
              >
                COMPRAR
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

