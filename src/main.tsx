import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { CartProvider } from "./cart";
import "./styles.css";
import { FavoritesProvider } from "./favorites";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
    <FavoritesProvider>
      <CartProvider>
        <App />
        <ToastContainer />
      </CartProvider>
      </FavoritesProvider>
    </BrowserRouter>
  </StrictMode>
);
