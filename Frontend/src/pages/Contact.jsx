
import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewsletterBox from "../components/NewsletterBox";

const Contact = () => {
  return (
    <div>
      {/* Page Heading */}
      <div className="text-center text-2xl pt-10 border-t">
        <Title text1={"CONTACT"} text2={"US"} />
        <p className="text-sm text-gray-500 mt-3">
          We'd love to hear from you. Get in touch with ElectroMart.
        </p>
      </div>

      {/* Contact Section */}
      <div className="my-12 flex flex-col justify-center md:flex-row gap-12 mb-28">

        {/* Store Image */}
        <img
          src={assets.contact_img}
          className="w-full md:max-w-[480px] object-cover rounded-lg"
          alt="ElectroMart Electronics Store"
        />

        {/* Store Information */}
        <div className="flex flex-col justify-center items-start gap-5">

          <p className="font-semibold text-xl text-gray-800">
            ElectroMart Store
          </p>

          <p className="text-gray-500 leading-7">
            Min Bhawan <br />
            Kathmandu, Nepal
          </p>

          <div className="text-gray-500 leading-7">
            <p>Phone: +977-9800000000</p>
            <p>Email: contact@electromart.com</p>
          </div>

          <div className="border-t w-full pt-5">
            <p className="font-semibold text-xl text-gray-800 mb-3">
              Customer Support
            </p>

            <p className="text-gray-500 leading-7">
              Have questions about our products, orders, or payments?
              Our team is here to help you with your shopping experience.
            </p>
          </div>

          <div className="border-t w-full pt-5">
            <p className="font-semibold text-xl text-gray-800 mb-3">
              Careers at ElectroMart
            </p>

            <p className="text-gray-500 leading-7">
              Interested in technology and e-commerce?
              Explore opportunities to learn, grow, and become
              part of our team.
            </p>

            <button className="border border-blue-600 text-blue-600 px-8 py-3 text-sm mt-5 rounded hover:bg-blue-600 hover:text-white transition-all duration-300">
              Explore Opportunities
            </button>
          </div>

        </div>
      </div>

      {/* Newsletter */}
      <NewsletterBox />
    </div>
  );
};

export default Contact;
