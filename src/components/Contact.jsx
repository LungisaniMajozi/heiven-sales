import { motion } from "framer-motion";
import { FiPhone, FiMessageCircle, FiMail, FiMapPin } from "react-icons/fi";
import contactBg from "../assets/contact-bg.jpg";

export default function Contact() {
  const openWhatsApp = () => {
    const phoneNumber = "27681726171";
    const message = encodeURIComponent(
      "Hi Heiven! I need help with fibre installation.",
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  const contactInfo = [
    {
      icon: <FiPhone />,
      label: "Call Us",
      value: "+2768 172 6171",
      href: "tel:+27681726171",
    },
    {
      icon: <FiMessageCircle />,
      label: "WhatsApp",
      value: "Chat Now",
      href: "#",
      onClick: openWhatsApp,
    },
    {
      icon: <FiMail />,
      label: "Email",
      value: "sales@heiventech.co.za",
      href: "mailto:sales@heiventech.co.za",
    },
    {
      icon: <FiMapPin />,
      label: "Location",
      value: "Johannesburg, South Africa",
      href: "#",
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-20 md:py-32 bg-darker overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${contactBg})`,
          opacity: 0.75,
        }}
      ></div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-darker/50 via-darker/65 to-darker/85"></div>

      {/* Glow Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/15 rounded-full blur-3xl"></div>
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(rgba(0,217,255,0.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,217,255,0.15) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 border border-primary/30 rounded-full bg-primary/5 mb-4">
            <span className="text-primary text-sm font-semibold uppercase tracking-wide">
              Get Connected
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Contact Us Today
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Ready to get started? Reach out to us and we'll help you choose the
            perfect package.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{
                y: -10,
                boxShadow: "0 20px 40px rgba(0, 217, 255, 0.2)",
              }}
              className="p-6 rounded-2xl bg-dark/70 backdrop-blur-md border border-gray-700 hover:border-primary/50 transition-all text-center group cursor-pointer"
            >
              {/* Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-secondary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>

              <div className="relative z-10">
                <motion.div
                  className="text-primary text-3xl mb-4 flex justify-center"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ duration: 0.3 }}
                >
                  {item.icon}
                </motion.div>
                <h3 className="text-gray-400 text-sm mb-2 group-hover:text-primary transition-colors duration-300">
                  {item.label}
                </h3>
                {item.onClick ? (
                  <motion.button
                    onClick={item.onClick}
                    className="text-white font-semibold hover:text-primary transition-colors"
                    whileHover={{ scale: 1.05 }}
                  >
                    {item.value}
                  </motion.button>
                ) : (
                  <motion.a
                    href={item.href}
                    className="text-white font-semibold hover:text-primary transition-colors"
                    whileHover={{ scale: 1.05 }}
                  >
                    {item.value}
                  </motion.a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* WhatsApp CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.02 }}
          className="text-center"
        >
          <div className="max-w-2xl mx-auto p-8 md:p-12 rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 backdrop-blur-sm cursor-pointer">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              💬 Quick Response via WhatsApp
            </h3>
            <p className="text-gray-200 text-lg mb-6">
              Get instant answers to your questions. Our team typically responds
              within minutes.
            </p>
            <motion.button
              onClick={openWhatsApp}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-primary to-secondary text-dark font-semibold px-8 py-4 rounded-full shadow-lg shadow-primary/40 hover:shadow-primary/60 transition-shadow flex items-center gap-2 mx-auto"
            >
              <FiMessageCircle size={20} />
              Chat on WhatsApp Now
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
