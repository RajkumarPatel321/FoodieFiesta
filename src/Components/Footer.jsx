import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#3f342f] text-gray-300 px-6 py-5 mt- border-t border-[#5a4a43] w-full ">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Brand */}
        <h2 className="text-white font-semibold tracking-wide">
          Foodie<span className="text-orange-400">🍕</span>
        </h2>

        {/* Links */}
        <div className="flex gap-5 text-sm">
          <h3>Thank <span className="text-orange-500">You</span> For Visiting</h3>
        </div>

        {/* Social */}
        <div className="flex gap-3">
          {[FaFacebookF, FaInstagram, FaTwitter].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="p-2 rounded-full bg-[#4b3f3a] hover:bg-orange-500 hover:text-white transition-all duration-300"
            >
              <Icon size={14} />
            </a>
          ))}
        </div>
      </div>

      <p className="text-center text-xs text-gray-400 mt-3 opacity-80">
        © {new Date().getFullYear()} Foodie Fiesta · All rights reserved
      </p>
    </footer>
  );
};

export default Footer;