
import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const Navbar = ({ setToken }) => {
  return (
    <div className="flex items-center justify-between py-3 px-5 sm:px-8 lg:px-[4%] bg-white border-b border-gray-200 shadow-sm">

      {/* Logo and Brand */}
      <Link to="/" className="flex items-center gap-3">
        <img
          className="w-16 h-16 sm:w-20 sm:h-20 object-contain"
          src={assets.logo || assets.logoglam}
          alt="ElectroMart Logo"
        />

        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">
            Electro<span className="text-blue-600">Mart</span>
          </h1>
          <p className="text-xs text-gray-500 font-medium tracking-wide">
            ADMIN PANEL
          </p>
        </div>
      </Link>

      {/* Logout Button */}
      <button
        onClick={() => setToken("")}
        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 sm:px-7 sm:py-2.5 rounded-lg text-sm font-semibold transition duration-300 shadow-sm"
      >
        Logout
      </button>

    </div>
  );
};

export default Navbar;
