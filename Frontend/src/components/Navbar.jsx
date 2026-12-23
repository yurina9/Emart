
import React, { useContext, useState, useEffect, useRef } from "react";
import { assets } from "../assets/assets";
import { Link, NavLink } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const Navbar = () => {
  const [menuVisible, setMenuVisible] = useState(false);
  const [profileVisible, setProfileVisible] = useState(false);

  const {
    setShowSearch,
    getCartCount,
    navigate,
    setToken,
    token,
    setCartItems,
  } = useContext(ShopContext);

  const profileRef = useRef();

  const logout = () => {
    navigate("/login");
    localStorage.removeItem("token");
    setToken("");
    setCartItems({});
    setProfileVisible(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setProfileVisible(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="flex items-center justify-between py-4 font-medium relative z-50 bg-white">

      {/* ElectroMart Logo */}
      <Link to="/" className="flex items-center">
        <img
          src={assets.logo}
          alt="ElectroMart Logo"
          className="w-44 h-16 object-contain"
        />
      </Link>

      {/* Desktop Navigation */}
      <ul className="hidden sm:flex gap-7 text-sm text-gray-700">
        <NavLink to="/" className="hover:text-blue-600">
          <p>Home</p>
        </NavLink>

        <NavLink to="/collection" className="hover:text-blue-600">
          <p>Collection</p>
        </NavLink>

        <NavLink to="/about" className="hover:text-blue-600">
          <p>About</p>
        </NavLink>

        <NavLink to="/contact" className="hover:text-blue-600">
          <p>Contact</p>
        </NavLink>
      </ul>

      {/* Right Side Icons */}
      <div className="flex items-center gap-6">

        {/* Search */}
        <img
          onClick={() => setShowSearch(true)}
          src={assets.search_icon}
          alt="Search"
          className="w-5 cursor-pointer"
        />

        {/* Profile */}
        <div ref={profileRef} className="relative">
          <img
            onClick={() => {
              if (token) {
                setProfileVisible(!profileVisible);
              } else {
                navigate("/login");
              }
            }}
            className="w-5 cursor-pointer"
            src={assets.profile_icon}
            alt="Profile"
          />

          {profileVisible && token && (
            <div className="absolute right-0 mt-3 w-40 py-3 px-5 bg-white text-gray-600 rounded shadow-lg z-50 border">
              <p className="cursor-pointer hover:text-blue-600 mb-2">
                My Profile
              </p>

              <p
                onClick={() => {
                  navigate("/orders");
                  setProfileVisible(false);
                }}
                className="cursor-pointer hover:text-blue-600 mb-2"
              >
                My Orders
              </p>

              <p
                onClick={logout}
                className="cursor-pointer hover:text-red-500"
              >
                Logout
              </p>
            </div>
          )}
        </div>

        {/* Cart */}
        <Link to="/cart" className="relative">
          <img
            src={assets.cart_icon}
            alt="Cart"
            className="w-5"
          />

          <p className="absolute -right-2 -bottom-2 w-4 text-center leading-4 bg-blue-600 text-white aspect-square rounded-full text-xs">
            {getCartCount()}
          </p>
        </Link>

        {/* Mobile Menu */}
        <img
          onClick={() => setMenuVisible(true)}
          src={assets.menu_icon}
          className="w-5 cursor-pointer sm:hidden"
          alt="Menu"
        />
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 h-screen w-[70%] bg-white shadow-lg transition-transform duration-300 sm:hidden z-50 ${
          menuVisible ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col text-gray-600 h-full">

          <div
            onClick={() => setMenuVisible(false)}
            className="flex items-center gap-4 p-4 cursor-pointer border-b"
          >
            <img
              className="h-4 rotate-180"
              src={assets.dropdown_icon}
              alt="Back"
            />
            <p>Back</p>
          </div>

          {[
            { name: "Home", path: "/" },
            { name: "Collection", path: "/collection" },
            { name: "About", path: "/about" },
            { name: "Contact", path: "/contact" },
          ].map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setMenuVisible(false)}
              className="py-4 px-6 border-b text-lg hover:text-blue-600"
            >
              {item.name}
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
