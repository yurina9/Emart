
import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="w-full px-3 sm:px-6 lg:px-10 mt-4">
      <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[500px] overflow-hidden rounded-2xl bg-gray-100">

        {/* Single Banner Image */}
        <img
          src={assets.banner4}
          alt="ElectroMart Electronics"
          className="w-full h-full object-cover"
        />

        {/* Banner Content */}
        <div className="absolute inset-0 flex items-center">
          <div className="pl-5 sm:pl-10 lg:pl-14 pr-4 max-w-xl">

            <div className="flex items-center gap-2 mb-5">
              <span className="w-8 h-[2px] bg-blue-600"></span>
              <p className="text-blue-700 text-xs sm:text-sm font-bold uppercase tracking-[0.25em]">
                The Future Starts Here
              </p>
            </div>

            <h1 className="text-gray-900 text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-tight">
              Technology
              <span className="block text-blue-600">
                Made Simple.
              </span>
            </h1>

            <p className="text-gray-700 text-xs sm:text-sm lg:text-base mt-5 leading-7 max-w-sm">
              Explore smarter devices, powerful laptops and everyday
              tech essentials — all at one destination.
            </p>

            <button
              onClick={() => navigate("/collection")}
              className="mt-7 inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-3 rounded-md text-sm font-bold tracking-wide transition-all duration-300 hover:gap-5 shadow-lg shadow-blue-600/20"
            >
              EXPLORE COLLECTION
              <span className="text-lg">→</span>
            </button>

            <p className="text-gray-500 text-[10px] sm:text-xs font-semibold tracking-[0.2em] mt-6 uppercase">
              Discover • Choose • Experience
            </p>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
