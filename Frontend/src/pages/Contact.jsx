
import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewsletterBox from "../components/NewsletterBox";

const Contact = () => {
  return (
    <div className="px-4 sm:px-8 md:px-12">

      {/* Page Heading */}
      <div className="text-center text-2xl pt-10 border-t">
        <Title text1={"CONTACT"} text2={"US"} />
        <p className="text-sm text-gray-500 mt-3">
          We'd love to hear from you. Get in touch with ElectroMart.
        </p>
      </div>

      {/* Contact Banner Image */}
      <div className="my-10">
        <img
          src={assets.contact_img}
          alt="Contact ElectroMart"
          className="w-full aspect-[16/9] md:aspect-[21/9] object-cover rounded-2xl shadow-sm"
        />
      </div>

      {/* Contact Information Heading */}
      <div className="text-center mb-10">
        <h2 className="text-2xl font-semibold text-gray-800">
          Get in Touch
        </h2>
        <p className="text-gray-500 text-sm mt-2">
          We're here to help with your shopping experience.
        </p>
      </div>

      {/* Contact Information Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">

        {/* Store Information */}
        <div className="border border-gray-200 rounded-xl p-8 hover:shadow-lg hover:border-blue-200 transition duration-300">
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-50 text-blue-600 text-2xl mb-5">
            <span>📍</span>
          </div>

          <h3 className="font-semibold text-lg text-gray-800 mb-4">
            Our Store
          </h3>

          <p className="text-gray-500 text-sm leading-7">
            Min Bhawan
            <br />
            Kathmandu, Nepal
          </p>
        </div>

        {/* Contact Details */}
        <div className="border border-gray-200 rounded-xl p-8 hover:shadow-lg hover:border-blue-200 transition duration-300">
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-50 text-blue-600 text-2xl mb-5">
            <span>✉</span>
          </div>

          <h3 className="font-semibold text-lg text-gray-800 mb-4">
            Contact Details
          </h3>

          <p className="text-gray-500 text-sm leading-7">
            Phone: +977-9800000000
            <br />
            Email: contact@electromart.com
          </p>
        </div>

        {/* Customer Support */}
        <div className="border border-gray-200 rounded-xl p-8 hover:shadow-lg hover:border-blue-200 transition duration-300">
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-50 text-blue-600 text-2xl mb-5">
            <span>🎧</span>
          </div>

          <h3 className="font-semibold text-lg text-gray-800 mb-4">
            Customer Support
          </h3>

          <p className="text-gray-500 text-sm leading-7">
            Have questions about our products, orders, or payments?
            We're here to help make your shopping experience easier.
          </p>
        </div>

      </div>

      {/* Careers Section */}
      <div className="bg-blue-50 rounded-2xl px-6 py-12 md:px-16 mb-20 text-center">
        <h2 className="text-2xl font-semibold text-gray-800">
          Careers at ElectroMart
        </h2>

        <p className="text-gray-600 text-sm leading-7 max-w-2xl mx-auto mt-4">
          Interested in technology and e-commerce?
          Explore opportunities to learn, grow, and become
          part of the ElectroMart team.
        </p>
      </div>

      {/* Newsletter */}
      <NewsletterBox />

    </div>
  );
};

export default Contact;
