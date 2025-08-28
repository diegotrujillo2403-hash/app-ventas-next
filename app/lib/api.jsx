// lib/api.js

// URL de la API de ejemplo (Fake Store API)
const API_URL = "https://fakestoreapi.com/products";

// Obtener todos los productos
export async function getProductos() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Error al obtener productos");
    return await res.json();
  } catch (error) {
    console.error("Error en getProductos:", error);
    return [];
  }
}

// Obtener un solo producto por ID
export async function getProductoById(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`);
    if (!res.ok) throw new Error("Error al obtener producto");
    return await res.json();
  } catch (error) {
    console.error("Error en getProductoById:", error);
    return null;
  }
}
