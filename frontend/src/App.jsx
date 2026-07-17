import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Toaster } from "react-hot-toast";
import Home from "./pages/Home";
import Register from "./pages/Register";
import ProblemDetail from "./pages/ProblemDetail";
import ThemeDetail from "./pages/ThemeDetail";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import AnimatedBackground from "./components/AnimatedBackground";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="app">
        {/* Animated background */}
        <AnimatedBackground />

        {/* Page gradient */}
        <div className="bg-page-gradient" />

        {/* Static background layers */}
        <div className="bg-grid" />
        <div className="bg-orb bg-orb-1" />
        <div className="bg-orb bg-orb-2" />
        <div className="bg-orb bg-orb-3" />

        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/problem/:id" element={<ProblemDetail />} />
          <Route path="/theme/:id" element={<ThemeDetail />} />
        </Routes>
        <Footer />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "rgba(255, 255, 255, 0.95)",
              color: "#1F2937",
              border: "1px solid rgba(0, 0, 0, 0.06)",
              backdropFilter: "blur(16px)",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.06)",
            },
          }}
        />
      </div>
    </Router>
  );
}

export default App;
