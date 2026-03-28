import { motion } from "framer-motion";
import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from "react-icons/fi";

export default function Footer() {
  const socialLinks = [
    { icon: <FiFacebook />, href: "#", label: "Facebook" },
    { icon: <FiTwitter />, href: "#", label: "Twitter" },
    { icon: <FiInstagram />, href: "#", label: "Instagram" },
    { icon: <FiLinkedin />, href: "#", label: "LinkedIn" },
  ];

  return (
    <footer className="relative py-12 bg-dark border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">HEIVEN</h3>
            <p className="text-gray-400 text-sm">
              Connecting Everyone Everywhere. High-quality fibre internet for
              homes and businesses.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a
                  href="#packages"
                  className="hover:text-primary transition-colors"
                >
                  Packages
                </a>
              </li>
              <li>
                <a
                  href="#features"
                  className="hover:text-primary transition-colors"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-primary transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Main Site Link */}
          <div>
            <h4 className="text-white font-semibold mb-4">
              Heiven Technologies
            </h4>
            <p className="text-gray-400 text-sm mb-4">
              Visit our main website for more services.
            </p>
            <a
              href="https://heiventech.co.za"
              target="_blank"
              className="text-primary font-semibold hover:text-secondary transition-colors"
            >
              heiventech.co.za →
            </a>
          </div>
        </div>

        {/* Social & Copyright */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex gap-4">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                whileHover={{ scale: 1.1 }}
                className="text-gray-400 hover:text-primary transition-colors"
                aria-label={social.label}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
          <p className="text-gray-500 text-sm text-center">
            © {new Date().getFullYear()} Heiven Technologies. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
