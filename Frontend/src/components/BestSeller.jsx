
import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItems from "./ProductItems";

const BestSeller = () => {
  const { products } = useContext(ShopContext);
  const [bestSeller, setBestSeller] = useState([]);

  useEffect(() => {
    if (Array.isArray(products)) {
      const bestProducts = products.filter(
        (item) => item.bestseller === true
      );

      setBestSeller(bestProducts.slice(0, 5));
    } else {
      setBestSeller([]);
    }
  }, [products]);

  return (
    <section className="my-16 px-4 sm:px-0">

      {/* Section Heading */}
      <div className="text-center py-8">

        <p className="text-sm font-semibold text-blue-600 uppercase tracking-widest mb-2">
          Customer Favorites
        </p>

        <div className="text-2xl sm:text-3xl font-semibold">
          <Title text1="BEST" text2="SELLERS" />
        </div>

        <p className="max-w-2xl mx-auto mt-4 text-sm sm:text-base text-gray-500 leading-7">
          Explore the most popular electronics at ElectroMart.
          Discover products that customers love, from smart devices
          to everyday tech essentials.
        </p>

      </div>

      {/* Best Seller Products */}
      {bestSeller.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5 gap-y-7">

          {bestSeller.map((item) => (
            <ProductItems
              key={item._id}
              id={item._id}
              image={item.image}
              name={item.name}
              price={item.price}
            />
          ))}

        </div>
      ) : (
        <div className="text-center py-10">
          <p className="text-sm text-gray-500">
            Popular products will appear here soon.
          </p>
        </div>
      )}

    </section>
  );
};

export default BestSeller;
