import React from 'react';
import Logo from '../../assets/logo.png';

const Footer = () => {
  return (
    <footer className="bg-[#0a192f] text-white p-6 md:p-8 lg:p-10">

      <div className="flex justify-between items-center max-w-6xl mx-auto pb-6">
        <div className="flex items-center">
          <img
            src={Logo}
            alt="HERO.IO Logo"
            className="w-10 h-auto mr-2"
          />
          <span className="text-xl font-bold tracking-wider">HERO.IO</span>
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold mb-3">Social Links</p>
          <div className="flex space-x-3">
            
            <a
              href="#"
              aria-label="X (formerly Twitter)"
              className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-[#0a192f] text-xs font-bold transition hover:opacity-80"
            >
              X
            </a>

            {/* LinkedIn */}
            <a
              href="#"
              aria-label="LinkedIn"
              className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-[#0a192f] text-xs font-bold transition hover:opacity-80"
            >
              in
            </a>

            <a
              href="#"
              aria-label="Facebook"
              className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-[#0a192f] text-xs font-bold transition hover:opacity-80"
            >
              f
            </a>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto border-t border-white/20 pt-4"></div>

      <div className="text-center text-sm pt-4 pb-2">
        Copyright &copy; 2025 - All right reserved
      </div>
    </footer>
  );
};

export default Footer;