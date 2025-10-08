import React from 'react';
import { NavLink } from "react-router-dom";
import logo from '../../assets/logo.png';
import { FaGithub } from "react-icons/fa";

const Navbar = () => {
  const navItems = [
    { name: "Home", path: "/" },
    { name: "Apps", path: "/all-apps" },
    { name: "Installation", path: "/installation" },
  ];

  return (
    <div className="bg-white">
      <div className="navbar px-6 md:px-12">
        {/* Left Side */}
        <div className="navbar-start">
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
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `cursor-pointer text-base font-medium transition-all duration-200 pb-1 ${
                      isActive
                        ? "text-[#7D45EA] border-b-2 border-[#7D45EA]"
                        : "text-black hover:text-[#7D45EA]"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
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
