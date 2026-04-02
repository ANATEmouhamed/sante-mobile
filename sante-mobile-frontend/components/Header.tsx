import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Layers,
  Info,
  LogIn,
  Moon,
  Sun
} from "lucide-react";
import "./Header.css"

export default function Header({ open }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <motion.header
      className="header"
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="logo">
        <img src="/download.svg" alt="Santé Mobile Togo" />
      </div>

      {/* MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="nav mobile"
            initial={{ x: 300 }}
            animate={{ x: 0 }}
            exit={{ x: 300 }}
            transition={{ duration: 0.3 }}
          >
            <a onClick={() => setMenuOpen(false)}>
              <Home size={18} /> Accueil
            </a>
            <a onClick={() => setMenuOpen(false)}>
              <Layers size={18} /> Services
            </a>
            <a onClick={() => setMenuOpen(false)}>
              <Info size={18} /> À propos
            </a>
            <a
              className="btn"
              onClick={() => {
                open(true);
                setMenuOpen(false);
              }}
            >
              <LogIn size={18} /> Connexion
            </a>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* ACTIONS */}
      <div className="header-actions">
        <button
          className="theme-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? <Sun /> : <Moon />}
        </button>

        <button
          className={`burger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </motion.header>
  );
}