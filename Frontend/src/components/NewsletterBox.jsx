
import React, { useState } from "react";

const NewsletterBox = () => {
  const [email, setEmail] = useState("");

  const onSubmitHandler = (event) => {
    event.preventDefault();

    // Newsletter subscription UI only.
    // Connect this to a backend API to store subscribers.
    alert("Thank you for subscribing to ElectroMart!");

    setEmail("");
  };

  return (
    <section className="bg-blue-50 py-16 sm:py-20 px-4 my-16 rounded-2xl">
      <div className="max-w-3xl mx-auto text-center">

        {/* Heading */}
        <p className="text-sm font-semibold text-blue-600 uppercase tracking-widest">
          Stay Connected
        </p>

        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mt-3">
          Get the Latest from ElectroMart
        </h2>

        <p className="text-gray-500 text-sm sm:text-base mt-4 leading-7">
          Subscribe to our newsletter for updates on new electronics,
          latest arrivals, special offers, and exciting deals.
        </p>

        {/* Newsletter Form */}
        <form
          onSubmit={onSubmitHandler}
          className="w-full sm:max-w-xl flex flex-col sm:flex-row items-center gap-3 mx-auto mt-8"
        >
          <input
            className="w-full flex-1 bg-white border border-gray-200 px-5 py-3.5 rounded-lg outline-none focus:border-blue-500 transition"
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <button
            className="w-full sm:w-auto bg-blue-600 text-white text-sm font-medium px-8 py-3.5 rounded-lg hover:bg-blue-700 transition duration-300"
            type="submit"
          >
            Subscribe
          </button>
        </form>

        <p className="text-xs text-gray-400 mt-5">
          Stay updated with ElectroMart. No unnecessary emails.
        </p>

      </div>
    </section>
  );
};

export default NewsletterBox;
