import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
<<<<<<< HEAD
import "./i18n";
=======
import { CartProvider } from "./context/CartContext";
>>>>>>> 7cf717e57a040b0cfbcaf9b5c20d84bdc878acda
import "./index.css";
createRoot(document.getElementById("root")).render(
<<<<<<< HEAD
  <AuthProvider>
    <App />
  </AuthProvider>
=======
  <StrictMode>
    <AuthProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </AuthProvider>
  </StrictMode>
>>>>>>> 7cf717e57a040b0cfbcaf9b5c20d84bdc878acda
);
