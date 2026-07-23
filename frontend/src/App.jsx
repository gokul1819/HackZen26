import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import LaunchScreen from "./components/LaunchScreen";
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
  const [entered, setEntered] = useState(false);

  return (
    <Router>
      <ScrollToTop />
      <div className="app">
        <AnimatePresence>
          {!entered && <LaunchScreen onEnter={() => setEntered(true)} />}
        </AnimatePresence>

        {entered && <AnimatedBackground />}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: entered ? 1 : 0 }}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          style={{ pointerEvents: entered ? "auto" : "none" }}
        >
          <div className="bg-page-gradient" />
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
        </motion.div>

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
