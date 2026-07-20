import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "/#hero" },
  { label: "About", href: "/#about" },
  { label: "Themes", href: "/#problems" },
  { label: "Timeline", href: "/#timeline" },
  { label: "Coordinators", href: "/#coordinators" },
];

const drawerVariants = {
  closed: { x: "100%", transition: { type: "spring", damping: 30, stiffness: 300 } },
  open: { x: 0, transition: { type: "spring", damping: 30, stiffness: 300 } },
};

const linkVariants = {
  closed: { opacity: 0, x: 30 },
  open: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.1 + i * 0.06, duration: 0.35, ease: "easeOut" },
  }),
};

function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const handleNav = (href) => {
    setIsOpen(false);
    if (href.startsWith("/#")) {
      const el = document.getElementById(href.slice(2));
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 300);
      }
    }
  };

  return (
    <>
      <button
        className="hamburger-btn"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        <div className={`hamburger-line ${isOpen ? "open" : ""}`}>
          <span />
          <span />
          <span />
        </div>
      </button>

      {createPortal(
        <AnimatePresence>
          {isOpen && (
            <>
              <motion.div
                className="mobile-drawer-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsOpen(false)}
              />
              <motion.div
                className="mobile-drawer"
                variants={drawerVariants}
                initial="closed"
                animate="open"
                exit="closed"
              >
                <div className="drawer-header">
                  <Link to="/" className="drawer-brand">
                    Hack<span>Zen</span>'26
                  </Link>
                  <button className="drawer-close" onClick={() => setIsOpen(false)} aria-label="Close menu">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>

                <nav className="drawer-nav">
                  {navLinks.map((link, i) => (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      className="drawer-link"
                      custom={i}
                      variants={linkVariants}
                      initial="closed"
                      animate="open"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav(link.href);
                      }}
                    >
                      {link.label}
                    </motion.a>
                  ))}
                </nav>

                <div className="drawer-footer">
                  <motion.div
                    custom={navLinks.length}
                    variants={linkVariants}
                    initial="closed"
                    animate="open"
                  >
                    <Link to="/register" className="btn btn-primary drawer-cta" onClick={() => setIsOpen(false)}>
                      Register Now
                    </Link>
                  </motion.div>
                  <motion.p
                    className="drawer-email"
                    custom={navLinks.length + 1}
                    variants={linkVariants}
                    initial="closed"
                    animate="open"
                  >
                    <a href="mailto:hackzen26@gmail.com">hackzen26@gmail.com</a>
                  </motion.p>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}

export default MobileNav;
