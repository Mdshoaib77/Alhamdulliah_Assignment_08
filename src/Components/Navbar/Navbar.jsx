import React, { useState } from 'react';
import logo from '../../assets/logo.png';
import { FaGithub } from "react-icons/fa";

const Navbar = () => {
  const [active, setActive] = useState("Home");

  const navItems = ["Home", "Apps", "Installation"];

  return (
    <div className="bg-white">
      <div className="navbar px-6 md:px-12">
        {/* Left Side */}
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-white rounded-box z-10 mt-3 w-40 p-2"
            >
              {navItems.map((item) => (
                <li key={item}>
                  <a
                    onClick={() => setActive(item)}
                    className={`block text-base font-medium transition-all duration-200 ${
                      active === item
                        ? "text-[#7D45EA] border-b-2 border-[#7D45EA]"
                        : "text-black hover:text-[#7D45EA]"
                    }`}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Logo*/}
          <div className="flex items-center space-x-2">
            <img className="h-6 w-auto md:h-10" src={logo} alt="Logo" />
            <p
              className="text-lg md:text-2xl font-bold"
              style={{
                background: "linear-gradient(90deg, #632EE3, #9F62F2)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              HERO.IO
            </p>
          </div>
        </div>

        {/* Center Menu */}
        <div className="navbar-center hidden lg:flex">
          <ul className="flex gap-8">
            {navItems.map((item) => (
              <li key={item}>
                <a
                  onClick={() => setActive(item)}
                  className={`cursor-pointer text-base font-medium transition-all duration-200 pb-1 ${
                    active === item
                      ? "text-[#7D45EA] border-b-2 border-[#7D45EA]"
                      : "text-black hover:text-[#7D45EA]"
                  }`}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Side Button */}
        <div className="navbar-end">
          <a
            className="btn text-white flex items-center gap-2"
            style={{ backgroundColor: '#9F62F2' }}
            href="https://github.com/YOUR_GITHUB_PROFILE"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub className="text-xl" />
            Contribute
          </a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
