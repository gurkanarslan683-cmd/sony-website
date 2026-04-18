'use client';

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Navbar = () => {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle transparent to glass transition
  useEffect(() => {
    const unsubscribe = scrollY.on('change', (latest) => {
      setIsScrolled(latest > 50);
    });
    return () => unsubscribe();
  }, [scrollY]);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'glass h-[56px]' : 'h-[80px] bg-transparent'
      } flex items-center px-6 md:px-12`}
    >
      <div className="max-w-[1400px] w-full mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-8">
          <span className="text-xl font-bold tracking-tight text-white cursor-pointer">
            Sony WH-1000XM6
          </span>
          
          {/* Nav Links - Desktop */}
          <div className="hidden md:flex items-center gap-6">
            {['Overview', 'Technology', 'Noise Cancelling', 'Specs'].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(' ', '-')}`}
                className="text-[14px] font-medium text-white/60 hover:text-white transition-colors duration-300"
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="flex items-center gap-4">
          <a
            href="#buy"
            className="text-[13px] font-semibold px-5 py-2 rounded-full button-gradient text-white"
          >
            Pre-order
          </a>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
