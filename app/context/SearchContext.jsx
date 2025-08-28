"use client";
import { createContext, useContext, useState } from "react";

// 1. Creamos el contexto
const SearchContext = createContext();

// 2. Hook personalizado para usar el contexto
export function useSearch() {
  return useContext(SearchContext);
}

// 3. Proveedor de contexto
export function SearchProvider({ children }) {
  const [search, setSearch] = useState("");

  return (
    <SearchContext.Provider value={{ search, setSearch }}>
      {children}
    </SearchContext.Provider>
  );
}
