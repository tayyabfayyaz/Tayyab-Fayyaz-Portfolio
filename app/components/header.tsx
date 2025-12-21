"use client";

import React from "react";
import { FaGithub, FaLinkedin, FaTwitter, FaFacebook } from "react-icons/fa";
import { motion } from "framer-motion";
import { ThemeToggleButton } from "./theme_toggle_button";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Project", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const socialLinks = [
  { icon: FaGithub, url: "https://github.com/tayyabfayyaz" },
  {
    icon: FaLinkedin,
    url: "https://www.linkedin.com/in/tayyab-fayyaz-25757b277/",
  },
  { icon: FaTwitter, url: "https://twitter.com" },
  { icon: FaFacebook, url: "https://www.facebook.com/tayyab.fayyaz.3781" },
];

const Header: React.FC = () => {
  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100 }}
      className="fixed top-0 left-0 w-full backdrop-blur-lg bg-white/70 dark:bg-black/70 shadow-lg z-50"
    >
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <motion.div
          className="text-2xl font-extrabold tracking-tight text-gray-800 dark:text-white"
          whileHover={{ scale: 1.05 }}
        >
          Tayyab Fayyaz
        </motion.div>

        {/* Navigation Links */}
        <nav className="hidden md:flex space-x-8 text-sm font-medium">
          {navItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="relative text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
            >
              {item.label}
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-indigo-600 dark:bg-indigo-400 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Social Icons & Theme Toggle */}
        <div className="flex items-center space-x-4">
          {socialLinks.map(({ icon: Icon, url }, idx) => (
            <motion.a
              key={idx}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2 }}
              className="text-gray-700 dark:text-gray-200 hover:text-indigo-500 dark:hover:text-indigo-400 transition"
            >
              <Icon size={20} />
            </motion.a>
          ))}
          <ThemeToggleButton />
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
