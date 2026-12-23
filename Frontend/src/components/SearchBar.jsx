
import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";

const SearchBar = () => {
  const { search, setSearch, showSearch, setShowSearch } =
    useContext(ShopContext);

  return showSearch ? (
    <div className="border-t border-b border-gray-200 bg-white py-4 px-4">

      <div className="max-w-2xl mx-auto flex items-center gap-3">

        {/* Search Input */}
        <div className="flex items-center flex-1 border border-gray-300 rounded-full px-5 py-3 bg-gray-50 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 transition">

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 outline-none bg-transparent text-sm text-gray-800 placeholder-gray-400"
            type="text"
            placeholder="Search laptops, smartphones, headphones..."
          />

          <img
            src={assets.search_icon}
            className="w-5 opacity-60"
            alt="Search"
          />

        </div>

        {/* Close Button */}
        <button
          onClick={() => {
            setShowSearch(false);
            setSearch("");
          }}
          className="p-2 rounded-full hover:bg-gray-100 transition"
          aria-label="Close search"
        >
          <img
            src={assets.cross_icon}
            className="w-4"
            alt="Close"
          />
        </button>

      </div>

      <p className="text-center text-xs text-gray-400 mt-2">
        Find your favourite electronics at ElectroMart
      </p>

    </div>
  ) : null;
};

export default SearchBar;
