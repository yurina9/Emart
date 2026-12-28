
import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewsletterBox from "../components/NewsletterBox";

const About = () => {
  return (
    <div className="px-4 sm:px-8 md:px-12">

      {/* About Heading */}
      <div className="text-3xl text-center pt-8 border-t">
        <Title text1={"ABOUT"} text2={"US"} />
      </div>

      {/* About Section */}
      <div className="my-12 flex flex-col md:flex-row items-center gap-10 md:gap-16">

        {/* About Image */}
        <div className="w-full md:w-1/2">
          <img
            src={assets.about_img}
            className="w-full aspect-[16/9] object-cover rounded-xl shadow-sm"
            alt="Modern Electronics Showcase - ElectroMart"
          />
        </div>

        {/* About Content */}
        <div className="flex flex-col justify-center gap-5 md:w-1/2 text-gray-600 text-sm leading-7">

          <p>
            Welcome to <b className="text-gray-800">ElectroMart</b>, your
            destination for the latest electronics and technology products.
            We offer a variety of products, including laptops, smartphones,
            headphones, tablets, accessories, and other smart devices.
          </p>

          <p>
            Our platform makes online shopping simple and convenient.
            Customers can explore different products, compare options,
            add items to their cart, and place orders through an easy-to-use
            shopping experience.
          </p>

          {/* Our Mission */}
          <div>
            <b className="text-gray-800 text-base">Our Mission</b>

            <p className="mt-2">
              Our mission is to make technology accessible through a
              reliable and user-friendly e-commerce platform. We also aim
              to support better business decisions through sales analysis,
              inventory management, and sales prediction.
            </p>
          </div>

        </div>
      </div>

      {/* Why Choose Us Heading */}
      <div className="text-xl py-4">
        <Title text1={"WHY"} text2={"CHOOSE US?"} />
      </div>

      {/* Why Choose Us Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-20">

        {/* Card 1 */}
        <div className="border border-gray-200 rounded-xl px-8 py-10 flex flex-col gap-4 hover:shadow-lg hover:border-blue-200 transition duration-300">

          <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-2xl">
            <span>⌕</span>
          </div>

          <b className="text-gray-800 text-base">
            Wide Product Range
          </b>

          <p className="text-gray-600 leading-6">
            Explore different electronics and accessories in one place,
            making it easier to find products that suit your needs.
          </p>
        </div>

        {/* Card 2 */}
        <div className="border border-gray-200 rounded-xl px-8 py-10 flex flex-col gap-4 hover:shadow-lg hover:border-blue-200 transition duration-300">

          <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-2xl">
            <span>🛒</span>
          </div>

          <b className="text-gray-800 text-base">
            Easy Shopping
          </b>

          <p className="text-gray-600 leading-6">
            Browse products, manage your shopping cart, and place orders
            conveniently through our user-friendly platform.
          </p>
        </div>

        {/* Card 3 */}
        <div className="border border-gray-200 rounded-xl px-8 py-10 flex flex-col gap-4 hover:shadow-lg hover:border-blue-200 transition duration-300">

          <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-2xl">
            <span>▥</span>
          </div>

          <b className="text-gray-800 text-base">
            Smart Business Insights
          </b>

          <p className="text-gray-600 leading-6">
            Sales analysis and prediction features help administrators
            understand sales trends and make better inventory decisions.
          </p>
        </div>

      </div>

      {/* Newsletter */}
      <NewsletterBox />

    </div>
  );
};

export default About;
