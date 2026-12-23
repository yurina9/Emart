
import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItems from "./ProductItems";

const LatestCollection = () => {
  const { products } = useContext(ShopContext);
  const [latestProducts, setLatestProducts] = useState([]);

  useEffect(() => {
    setLatestProducts(products.slice(0, 10));
  }, [products]);

  return (
    <section className="my-16 px-4 sm:px-0">

      {/* Section Heading */}
      <div className="text-center py-8">
        <p className="text-sm font-semibold text-blue-600 uppercase tracking-widest mb-2">
          Fresh Arrivals
        </p>

        <div className="text-2xl sm:text-3xl font-semibold">
          <Title text1="LATEST" text2="PRODUCTS" />
        </div>

        <p className="max-w-2xl mx-auto mt-4 text-sm sm:text-base text-gray-500 leading-7">
          Explore the latest electronics at ElectroMart. Discover new
          gadgets, smart devices, and everyday technology.
        </p>
      </div>

      {/* Product Grid */}
      {latestProducts.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5 gap-y-7">
          {latestProducts.map((item) => (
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
        <div className="text-center py-12">
          <p className="text-gray-500 text-sm">
            No products available at the moment.
          </p>
        </div>
      )}

    </section>
  );
};

export default LatestCollection;
