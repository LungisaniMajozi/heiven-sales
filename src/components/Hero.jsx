import { motion } from "framer-motion";
import { Link } from "react-scroll";
import { FiZap, FiMessageCircle, FiArrowDown } from "react-icons/fi";
import heroImage from "../assets/hero-bg.jpg";

export default function Hero() {
  const openWhatsApp = () => {
    const phoneNumber = "27681726171";
    const message = encodeURIComponent(
      "Hi Heiven! I'm interested in your fibre packages. Please help me choose.",
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-dark overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})`, opacity: 0.6 }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark/70 via-dark/80 to-dark/95" />

      {/* Glow Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-secondary/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(rgba(0,217,255,0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,217,255,0.15) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block px-6 py-2 border border-primary/30 rounded-full bg-primary/10 backdrop-blur-sm mb-6"
        >
          <span className="text-primary text-sm md:text-base font-medium">
            Uncapped Fibre Internet
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
        >
          Get <span className="text-primary">Connected</span> Today
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-gray-300 text-lg md:text-xl lg:text-2xl max-w-4xl mx-auto mb-10"
        >
          High-speed uncapped fibre with no contracts. Free installation worth
          R2699 included with every package.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <Link to="packages" smooth={true} duration={500} offset={-70}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="w-full sm:w-auto bg-gradient-to-r from-primary to-secondary text-dark font-semibold px-8 py-4 rounded-full shadow-lg shadow-primary/25 flex items-center justify-center gap-2"
            >
              <FiZap /> View Packages
            </motion.button>
          </Link>

          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={openWhatsApp}
            className="w-full sm:w-auto border border-primary/50 text-primary font-semibold px-8 py-4 rounded-full hover:bg-primary/10 transition-all flex items-center justify-center gap-2"
          >
            <FiMessageCircle /> Chat on WhatsApp
          </motion.button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-gray-400"
          >
            <FiArrowDown size={24} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
