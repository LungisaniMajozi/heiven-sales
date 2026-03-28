import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiPhone, FiMessageCircle } from "react-icons/fi";
import { Link } from "react-scroll";
import logoImage from "../assets/heiven-logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  const navItems = [
    { name: "Home", to: "hero" },
    { name: "Packages", to: "packages" },
    { name: "Features", to: "features" },
    { name: "Contact", to: "contact" },
  ];

  const openWhatsApp = () => {
    const phoneNumber = "27123456789"; // Replace with actual Heiven WhatsApp
    const message = encodeURIComponent(
      "Hi Heiven! I need help with fibre installation.",
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-darker/95 backdrop-blur-md shadow-lg shadow-primary/10"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex-shrink-0"
            >
              <Link
                to="hero"
                smooth={true}
                duration={500}
                className="flex items-center cursor-pointer"
              >
                <img
                  src={logoImage}
                  alt="Heiven"
                  className="h-10 md:h-12 lg:h-14 w-auto object-contain"
                />
              </Link>
            </motion.div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.to}
                  smooth={true}
                  duration={500}
                  offset={-70}
                  className="px-4 py-2 text-gray-300 hover:text-primary font-medium cursor-pointer transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Desktop CTA Buttons */}
            <div className="hidden md:flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={openWhatsApp}
                className="border border-primary/50 text-primary font-semibold px-5 py-2.5 rounded-full hover:bg-primary/10 transition-all flex items-center gap-2"
              >
                <FiMessageCircle size={18} />
                WhatsApp
              </motion.button>
              <a
                href="https://heiventech.co.za"
                target="_blank"
                className="border border-gray-600 text-gray-300 font-semibold px-5 py-2.5 rounded-full hover:border-primary hover:text-primary transition-all"
              >
                Main Website
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className="text-white p-2"
              >
                {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
              </motion.button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-4/5 max-w-sm bg-darker z-50 md:hidden"
            >
              <div className="flex flex-col h-full p-6">
                <div className="flex items-center justify-between mb-8">
                  <img src={logoImage} alt="Heiven" className="h-10 w-auto" />
                  <motion.button whileTap={{ scale: 0.9 }} onClick={closeMenu}>
                    <FiX size={24} />
                  </motion.button>
                </div>
                <div className="flex flex-col space-y-2 flex-1">
                  {navItems.map((item) => (
                    <Link
                      key={item.name}
                      to={item.to}
                      smooth={true}
                      duration={500}
                      offset={-70}
                      onClick={closeMenu}
                      className="block px-4 py-3 text-lg text-gray-300 hover:text-primary hover:bg-white/5 rounded-lg"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
                <div className="space-y-3 mt-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    onClick={() => {
                      openWhatsApp();
                      closeMenu();
                    }}
                    className="w-full bg-gradient-to-r from-primary to-secondary text-dark font-semibold px-6 py-3 rounded-full flex items-center justify-center gap-2"
                  >
                    <FiMessageCircle /> Chat on WhatsApp
                  </motion.button>
                  <a
                    href="https://heiventech.co.za"
                    target="_blank"
                    className="block text-center text-primary font-semibold py-3 border border-primary/30 rounded-full"
                  >
                    Visit Main Website →
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
