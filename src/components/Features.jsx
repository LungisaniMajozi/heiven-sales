import { motion } from "framer-motion";
import {
  FiCheck,
  FiZap,
  FiWifi,
  FiShield,
  FiHeadphones,
  FiClock,
} from "react-icons/fi";
import featuresBg from "../assets/features-bg.jpg";

export default function Features() {
  const features = [
    {
      icon: <FiCheck className="text-4xl" />,
      title: "No Contract",
      description:
        "Month-to-month flexibility. Cancel anytime without penalties or hidden fees.",
    },
    {
      icon: <FiWifi className="text-4xl" />,
      title: "Uncapped Data",
      description:
        "Unlimited data with no throttling. Stream, game, and work without restrictions.",
    },
    {
      icon: <FiZap className="text-4xl" />,
      title: "Free Installation",
      description:
        "Professional installation worth R2699 included at no extra cost.",
    },
    {
      icon: <FiShield className="text-4xl" />,
      title: "Free Router",
      description:
        "High-quality router provided free. No rental fees or equipment costs.",
    },
    {
      icon: <FiHeadphones className="text-4xl" />,
      title: "No Credit Check",
      description:
        "Easy sign-up process without credit checks or complicated requirements.",
    },
    {
      icon: <FiClock className="text-4xl" />,
      title: "24/7 Support",
      description:
        "Round-the-clock customer support to keep you connected always.",
    },
  ];

  return (
    <section
      id="features"
      className="relative py-20 md:py-32 bg-dark overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${featuresBg})`,
          opacity: 0.75,
        }}
      ></div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark/50 via-dark/65 to-dark/85"></div>

      {/* Glow Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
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
              Why Choose Us
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            All Packages Include
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Every fibre package comes with premium features at no extra cost.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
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
              className="p-8 rounded-2xl bg-darker/85 backdrop-blur-md border border-gray-700 hover:border-primary/50 transition-all duration-300 group cursor-pointer"
            >
              {/* Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-secondary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>

              <div className="relative z-10">
                <motion.div
                  className="text-primary mb-6"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-200 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
