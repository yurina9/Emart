
import React from "react";
import { assets } from "../assets/assets";

const OurPolicy = () => {
  const policies = [
    {
      icon: assets.exchange_icon,
      title: "Easy Returns",
      description:
        "Simple return and exchange process for eligible products.",
    },
    {
      icon: assets.quality_icon,
      title: "Quality Electronics",
      description:
        "Explore electronics from trusted brands and product categories.",
    },
    {
      icon: assets.support_img,
      title: "Customer Support",
      description:
        "Get assistance whenever you need help with your orders.",
    },
  ];

  return (
    <section className="py-16 sm:py-20 px-4">

      {/* Section Heading */}
      <div className="text-center mb-12">
        <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest">
          Shopping with confidence
        </p>

        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mt-2">
          Why Shop With ElectroMart?
        </h2>

        <p className="text-gray-500 text-sm mt-3">
          Making your electronics shopping experience simple and convenient.
        </p>
      </div>

      {/* Policy Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">

        {policies.map((policy, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center p-7 rounded-xl border border-gray-100 bg-white hover:shadow-md hover:border-blue-100 transition duration-300"
          >

            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-blue-50 mb-5">
              <img
                src={policy.icon}
                className="w-9 h-9 object-contain"
                alt={policy.title}
              />
            </div>

            <h3 className="font-semibold text-gray-800 text-base mb-2">
              {policy.title}
            </h3>

            <p className="text-sm text-gray-500 leading-6">
              {policy.description}
            </p>

          </div>
        ))}

      </div>

    </section>
  );
};

export default OurPolicy;
