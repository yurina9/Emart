
import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 mt-20">

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">

          {/* Brand Section */}
          <div>
            <Link to="/">
              <img
                src={assets.logo || assets.logoglam}
                className="w-36 h-16 object-contain mb-4"
                alt="ElectroMart Logo"
              />
            </Link>

            <p className="text-sm text-gray-500 leading-7 max-w-sm">
              Welcome to ElectroMart, your destination for smartphones,
              laptops, accessories, and the latest electronic gadgets.
              Discover technology that makes everyday life easier.
            </p>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-5">
              QUICK LINKS
            </h3>

            <ul className="flex flex-col gap-3 text-sm text-gray-500">
              <li>
                <Link to="/" className="hover:text-blue-600 transition">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/collection" className="hover:text-blue-600 transition">
                  Shop Products
                </Link>
              </li>

              <li>
                <Link to="/about" className="hover:text-blue-600 transition">
                  About Us
                </Link>
              </li>

              <li>
                <Link to="/contact" className="hover:text-blue-600 transition">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-5">
              GET IN TOUCH
            </h3>

            <ul className="flex flex-col gap-3 text-sm text-gray-500">
              <li>
                <span className="font-medium text-gray-700">Email:</span>
                <br />
                contact@electromart.com
              </li>

              <li>
                <span className="font-medium text-gray-700">Location:</span>
                <br />
                Kathmandu, Nepal
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-100 mt-12 pt-6">
          <p className="text-xs sm:text-sm text-gray-500 text-center">
            © {new Date().getFullYear()} ElectroMart. All Rights Reserved.
          </p>
        </div>

      </div>

    </footer>
  );
};

export default Footer;
