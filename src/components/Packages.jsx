import { motion } from "framer-motion";
import { FiCheck, FiWifi, FiZap, FiShield, FiHeadphones } from "react-icons/fi";
import packagesBg from "../assets/packages-bg.jpg";

export default function Packages() {
  const openWhatsApp = (packageName, speed, price) => {
    const phoneNumber = "27681726171";
    const message = encodeURIComponent(
      `Hi Heiven! I'm interested in the ${packageName} package:\n` +
        `📶 Speed: ${speed}\n` +
        `💰 Price: ${price}/pm\n` +
        `Please help me make a purchase.`,
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  const webConnectPackages = [
    { speed: "10 Mbps", upload: "5 Mbps", price: "R289", popular: false },
    { speed: "20 Mbps", upload: "10 Mbps", price: "R329", popular: true },
    { speed: "40 Mbps", upload: "20 Mbps", price: "R429", popular: false },
  ];

  const webStreamPackages = [
    { speed: "50 Mbps", upload: "25 Mbps", price: "R699", popular: false },
    { speed: "100 Mbps", upload: "50 Mbps", price: "R849", popular: true },
    { speed: "200 Mbps", upload: "100 Mbps", price: "R1249", popular: false },
  ];

  const features = [
    { icon: <FiCheck />, text: "No Contract" },
    { icon: <FiWifi />, text: "Uncapped Data" },
    { icon: <FiZap />, text: "Free Installation (R2699)" },
    { icon: <FiShield />, text: "Free Router" },
    { icon: <FiHeadphones />, text: "No Credit Check" },
  ];

  const PackageCard = ({ pkg, index, category }) => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{
        y: -15,
        boxShadow: "0 20px 40px rgba(0, 217, 255, 0.3)",
      }}
      className={`relative rounded-3xl p-8 overflow-hidden group ${
        pkg.popular
          ? "bg-gradient-to-b from-primary/25 to-secondary/25 border-2 border-primary shadow-2xl shadow-primary/30"
          : "bg-dark/85 backdrop-blur-md border border-gray-700"
      }`}
    >
      {/* Hover Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-secondary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>

      {pkg.popular && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-0 right-0 bg-gradient-to-l from-primary to-secondary text-dark text-xs font-bold px-4 py-1 rounded-bl-2xl z-10"
        >
          MOST POPULAR
        </motion.div>
      )}

      <div className="relative z-10">
        <div className="text-center mb-6">
          <h4 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors duration-300">
            {category}
          </h4>
          <div className="flex items-baseline justify-center gap-1 mb-2">
            <motion.span
              className="text-4xl md:text-5xl font-bold text-primary"
              whileHover={{ scale: 1.1 }}
            >
              {pkg.price}
            </motion.span>
            <span className="text-gray-400">/pm</span>
          </div>
          <div className="flex justify-center gap-4 text-sm text-gray-400">
            <span>
              Download:{" "}
              <strong className="text-white group-hover:text-primary transition-colors">
                {pkg.speed}
              </strong>
            </span>
            <span>
              Upload:{" "}
              <strong className="text-white group-hover:text-primary transition-colors">
                {pkg.upload}
              </strong>
            </span>
          </div>
        </div>

        <ul className="space-y-3 mb-8">
          {features.map((feature, idx) => (
            <motion.li
              key={idx}
              className="flex items-center gap-3 text-gray-200"
              whileHover={{ x: 5 }}
            >
              <span className="text-primary flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </span>
              <span className="text-sm">{feature.text}</span>
            </motion.li>
          ))}
        </ul>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => openWhatsApp(category, pkg.speed, pkg.price)}
          className={`w-full py-4 rounded-full font-semibold transition-all duration-300 flex items-center justify-center gap-2 relative overflow-hidden ${
            pkg.popular
              ? "bg-gradient-to-r from-primary to-secondary text-dark shadow-lg shadow-primary/40"
              : "bg-white/15 text-white hover:bg-white/25"
          }`}
        >
          <span className="relative z-10 flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            Order via WhatsApp
          </span>
        </motion.button>

        <p className="text-center text-gray-500 text-xs mt-4">
          Free Installation worth R2699
        </p>
      </div>
    </motion.div>
  );

  return (
    <section
      id="packages"
      className="relative py-20 md:py-32 bg-darker overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${packagesBg})`,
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
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 border border-primary/30 rounded-full bg-primary/5 mb-4">
            <span className="text-primary text-sm font-semibold uppercase tracking-wide">
              Fibre Packages
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Choose Your{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Perfect Plan
            </span>
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            High-speed uncapped fibre internet with no contracts. Free
            installation and router included.
          </p>
        </motion.div>

        {/* Features Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 flex flex-wrap justify-center gap-4"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -3 }}
              className="flex items-center gap-2 text-gray-200 bg-dark/70 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-700 cursor-pointer"
            >
              <span className="text-primary">{feature.icon}</span>
              <span className="text-sm font-medium">{feature.text}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* WEB CONNECT */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
              WEB CONNECT
            </h3>
            <p className="text-gray-300">Perfect for homes and small offices</p>
            <div className="inline-block mt-4 px-4 py-1 bg-primary/15 border border-primary/40 rounded-full">
              <span className="text-primary text-sm font-medium">
                Powered by OpenServe
              </span>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {webConnectPackages.map((pkg, index) => (
              <PackageCard
                key={index}
                pkg={pkg}
                index={index}
                category="WEB CONNECT"
              />
            ))}
          </div>
        </div>

        {/* WEB STREAM */}
        <div>
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
              WEB STREAM
            </h3>
            <p className="text-gray-300">High-speed for streaming & gaming</p>
            <div className="inline-block mt-4 px-4 py-1 bg-secondary/15 border border-secondary/40 rounded-full">
              <span className="text-secondary text-sm font-medium">
                Premium Performance
              </span>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {webStreamPackages.map((pkg, index) => (
              <PackageCard
                key={index}
                pkg={pkg}
                index={index}
                category="WEB STREAM"
              />
            ))}
          </div>
        </div>

        {/* Moving House CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.02 }}
          className="mt-20 text-center"
        >
          <div className="max-w-4xl mx-auto p-8 md:p-12 rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 backdrop-blur-sm cursor-pointer">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              🏠 Moving House? No Stress!
            </h3>
            <p className="text-gray-200 text-lg mb-6">
              Let us help setup at your new premise. We'll transfer your
              connection seamlessly.
            </p>
            <motion.button
              onClick={() => openWhatsApp("Moving House", "Transfer", "N/A")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-primary to-secondary text-dark font-semibold px-8 py-4 rounded-full shadow-lg shadow-primary/40 hover:shadow-primary/60 transition-shadow"
            >
              Help Me Move
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
