import React from "react";
import {
  Outlet,
  Route,
  BrowserRouter as Router,
  Routes,
} from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// i18n initialization (must be imported once)
import "./i18n";

// Global language context + dialog
import LanguageDialog from "./components/i18n/LanguageDialog";
import { LanguageProvider } from "./context/LanguageContext";

// Auth + layout
import ProtectedRoute from "./components/ProtectedRoute";
import Footer from "./components/layout/Footer";
import TopBar from "./components/layout/Topbar";
import { AuthProvider } from "./context/AuthContext";
<<<<<<< HEAD
=======
import { CartProvider } from "./context/CartContext";
>>>>>>> 7cf717e57a040b0cfbcaf9b5c20d84bdc878acda

// Pages
import ChatbotDrawer from "./components/chatbot/ChatbotDrawer";
import CropPrediction from "./pages/CropPrediction";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import IoTQualityDashboard from "./pages/IoTQualityDashboard";
import LearningHub from "./pages/LearningHub";
import ListProduce from "./pages/ListProduce";
import Login from "./pages/Login";
import Marketplace from "./pages/Marketplace";
import Payments from "./pages/Payments";
import Signup from "./pages/Signup";
<<<<<<< HEAD
// Simple 404
=======
import IoTQualityDashboard from "./pages/IoTQualityDashboard";
import AboutUs from "./pages/AboutUs";
import Buy from "./pages/Buy";
import Cart from "./pages/Cart";
// Simple 404 Page
>>>>>>> 7cf717e57a040b0cfbcaf9b5c20d84bdc878acda
function NotFound() {
  return (
    <h2 style={{ textAlign: "center", marginTop: "2rem" }}>
      404 - Page Not Found
    </h2>
  );
}

// App layout with sticky header/footer and language dialog mount point
function AppLayout() {
  const [langOpen, setLangOpen] = React.useState(false);
  const [chatOpen, setChatOpen] = React.useState(false);
  return (
    <div className="min-h-screen flex flex-col bg-emerald-50">
      {/* Pass a toggle to TopBar so its language icon opens the dialog */}
      <TopBar
        onOpenLanguage={() => setLangOpen(true)}
        onOpenChat={() => setChatOpen(true)}
      />
      <ChatbotDrawer open={chatOpen} onClose={() => setChatOpen(false)} />

      <main className="flex-1 pt-[64px] min-h-[80vh]">
        <Outlet />
      </main>

      <Footer />

      {/* Global Language Dialog */}
      <LanguageDialog open={langOpen} onClose={() => setLangOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
<<<<<<< HEAD
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <ToastContainer position="top-right" autoClose={3000} />

          <Routes>
            {/* All routes share AppLayout */}
            <Route element={<AppLayout />}>
              {/* Public routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />

              {/* Protected routes */}
              <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/marketplace" element={<Marketplace />} />
                <Route path="/marketplace/list" element={<ListProduce />} />
                <Route path="/crop-prediction" element={<CropPrediction />} />
                <Route path="/learning-hub" element={<LearningHub />} />
                <Route path="/iot-quality" element={<IoTQualityDashboard />} />
                <Route path="/payments" element={<Payments />} />
              </Route>

              {/* Fallback */}
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Router>
      </AuthProvider>
    </LanguageProvider>
=======
    <AuthProvider>
      <CartProvider>
      <Router>
        <ToastContainer position="top-right" autoClose={3000} />
        <Routes>
          {/* All routes share AppLayout */}
          <Route element={<AppLayout />}>
            {/* Public routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Protected routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="/marketplace/list" element={<ListProduce />} />
              <Route path="/crop-prediction" element={<CropPrediction />} />
              <Route path="/learning-hub" element={<LearningHub />} />
              <Route path="/iot-quality" element={<IoTQualityDashboard />} />
              <Route path="/About" element={<AboutUs />} />
              <Route path="/buy" element={<Buy />} />
              <Route path="/cart" element={<Cart />} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Router>
      </CartProvider>
    </AuthProvider>
>>>>>>> 7cf717e57a040b0cfbcaf9b5c20d84bdc878acda
  );
}
