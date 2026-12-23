
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItems from "./ProductItems";

const RelatedProduct = ({ product }) => {
  const { backendUrl } = useContext(ShopContext);
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    if (!product?._id) {
      setRecommendations([]);
      return;
    }

    let active = true;

    const loadRecommendations = async () => {
      try {
        const response = await axios.get(
          `${backendUrl}/api/product/recommendations/${product._id}`
        );

        if (!response.data.success) {
          throw new Error(
            response.data.message || "Could not load recommendations."
          );
        }

        if (active) {
          setRecommendations(response.data.products || []);
        }
      } catch (error) {
        if (active) {
          setRecommendations([]);

          toast.error(
            error.response?.data?.message ||
              "Could not load similar products."
          );
        }
      }
    };

    loadRecommendations();

    return () => {
      active = false;
    };
  }, [backendUrl, product?._id]);

  if (recommendations.length === 0) return null;

  return (
    <section className="my-20">

      {/* Section Heading */}
      <div className="text-center mb-10">
        <p className="text-sm font-semibold text-blue-600 uppercase tracking-widest mb-2">
          You May Also Like
        </p>

        <div className="text-2xl sm:text-3xl">
          <Title text1="SIMILAR" text2="PRODUCTS" />
        </div>

        <p className="text-gray-500 text-sm mt-3">
          Discover more electronics that match your interests.
        </p>
      </div>

      {/* Recommended Products */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">

        {recommendations.map((item) => (
          <ProductItems
            key={item._id}
            id={item._id}
            image={item.image}
            name={item.name}
            price={item.price}
          />
        ))}

      </div>

      {/* Recommendation Note */}
      <p className="text-center text-xs text-gray-400 mt-8">
        Recommended electronics from ElectroMart.
      </p>

    </section>
  );
};

export default RelatedProduct;
