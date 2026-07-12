// =====================================================================
// App.jsx — define as ROTAS da loja (React Router)
// Cada página é um arquivo próprio em /src/pages.
// A navegação por categoria usa query string: /catalogo?categoria=iphone
// =====================================================================
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { ProductProvider } from "./context/ProductContext.jsx";
import { CartProvider } from "./context/CartContext.jsx";

import ScrollToTop from "./components/ScrollToTop.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import WhatsappButton from "./components/WhatsappButton.jsx";

import Home from "./pages/Home.jsx";
import Catalogo from "./pages/Catalogo.jsx";
import Produto from "./pages/Produto.jsx";
import Carrinho from "./pages/Carrinho.jsx";
import Checkout from "./pages/Checkout.jsx";
import Admin from "./pages/Admin.jsx";
import BgTema from "./components/BgTema.jsx";
export default function App() {
  return (
    <ProductProvider>
      <CartProvider>
        <BrowserRouter>
          <ScrollToTop />
          <BgTema />
          <Header />
          <main className="page">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/catalogo" element={<Catalogo />} />
              <Route path="/produto/:id" element={<Produto />} />
              <Route path="/carrinho" element={<Carrinho />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/admin" element={<Admin />} />
            </Routes>
          </main>
          <WhatsappButton />
          <Footer />
        </BrowserRouter>
      </CartProvider>
    </ProductProvider>
  );
}
