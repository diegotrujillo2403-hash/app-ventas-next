import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { CartProvider } from "./context/CartContext";
import { SearchProvider } from "./context/SearchContext";

export const metadata = {
  title: "Tienda DT",
  description: "Tienda de productos con Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SearchProvider>
          <CartProvider>
            <Header />
            <main className="p-6">{children}</main>
            <Footer />
          </CartProvider>
        </SearchProvider>
      </body>
    </html>
  );
}
