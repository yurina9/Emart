
import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewsletterBox from "../components/NewsletterBox";

const About = () => {
  return (
    <div>
      {/* About Heading */}
      <div className="text-3xl text-center pt-8 border-t">
        <Title text1={"ABOUT"} text2={"US"} />
      </div>

      {/* About Section */}
      <div className="my-10 flex flex-col md:flex-row gap-16">
        <img
          src={assets.about_img}
          className="w-full md:max-w-[450px] object-cover rounded"
          alt="ElectroMart Electronics Store"
        />

        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
          <p>
            Welcome to ElectroMart, your trusted destination for the latest
            electronics and technology products. We provide a wide range
            of products, including laptops, smartphones, headphones,
            accessories, and other smart devices.
          </p>

          <p>
            Our platform makes online shopping simple and convenient.
            Customers can explore different products, compare options,
            place orders, and enjoy a smooth shopping experience.
            We aim to bring quality technology products closer to
            everyone.
          </p>

          <b className="text-gray-800">Our Mission</b>

          <p>
            Our mission is to make technology accessible through a
            reliable and user-friendly online shopping platform.
            We also aim to improve business decisions through sales
            analysis, inventory management, and sales prediction.
          </p>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="text-xl py-4">
        <Title text1={"WHY"} text2={"CHOOSE US?"} />
      </div>

      <div className="flex flex-col md:flex-row text-sm mb-20">

        <div className="border px-10 md:px-12 py-8 sm:py-16 flex flex-col gap-5">
          <b className="text-gray-800">Quality Products</b>
          <p className="text-gray-600">
            We offer a variety of electronics and accessories
            to meet different customer needs and preferences.
          </p>
        </div>

        <div className="border px-10 md:px-12 py-8 sm:py-16 flex flex-col gap-5">
          <b className="text-gray-800">Easy Shopping</b>
          <p className="text-gray-600">
            Our user-friendly platform allows customers to
            browse products, manage their cart, and place
            orders conveniently.
          </p>
        </div>

        <div className="border px-10 md:px-12 py-8 sm:py-16 flex flex-col gap-5">
          <b className="text-gray-800">Customer Support</b>
          <p className="text-gray-600">
            We focus on providing a smooth shopping experience
            and support throughout the purchasing process.
          </p>
        </div>

      </div>

      <NewsletterBox />
    </div>
  );
};

export default About;
