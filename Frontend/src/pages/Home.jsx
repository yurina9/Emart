
import React from "react";
import Hero from "../components/Hero";
import LatestCollection from "../components/LatestCollection";
import BestSeller from "../components/BestSeller";
import OurPolicy from "../components/OurPolicy";
import NewsletterBox from "../components/NewsletterBox";

const Home = () => {
  return (
    <div className="bg-white">

      {/* Main Promotional Banner */}
      <Hero />

      {/* Shop Latest Electronics */}
      <LatestCollection />

      {/* Best Selling Products */}
      <BestSeller />

      {/* Why Choose ElectroMart */}
      <OurPolicy />

      {/* Newsletter Subscription */}
      <NewsletterBox />

    </div>
  );
};

export default Home;
