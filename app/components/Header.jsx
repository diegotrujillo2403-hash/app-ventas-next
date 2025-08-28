// app/components/Header.jsx
"use client";
import Link from "next/link";
import { useRouter } from "next/navigation"; // 👈 para redirigir
import { useSearch } from "../context/SearchContext";

export default function Header() {
  const { search, setSearch } = useSearch();
  const router = useRouter();

  const handleSearch = (e) => {
    e.preventDefault();
    // Cuando se presiona Enter -> ir a /productos
    router.push("/productos");
  };

  return (
    <header className="flex flex-col gap-2 items-center justify-between p-4 bg-gray-100 shadow sm:flex-row">
      {/* Título */}
      <h1 className="text-2xl font-bold">🛒 Mi Tienda</h1>

      {/* Buscador */}
      <form onSubmit={handleSearch} className="flex">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar producto..."
          className="border rounded-l px-2 py-1"
        />
        <button type="submit" className="bg-blue-500 text-white px-3 rounded-r">
          Buscar
        </button>
      </form>

      {/* Navegación */}
      <nav className="space-x-4">
        <Link className="hover:text-blue-700" href="/">Inicio</Link>
        <Link className="hover:text-blue-700" href="/productos">Productos</Link>
        <Link className="hover:text-blue-700" href="/carrito">Carrito</Link>
      </nav>
    </header>
  );
}
