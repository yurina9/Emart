
import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";

const ProductItems = ({ id, image, name, price }) => {
  const { currency, addToCart, products } = useContext(ShopContext);

  const product = products.find(
    (item) => String(item._id) === String(id)
  );

  const stock = Number(product?.stock) || 0;

  // Handle product images
  const productImage = Array.isArray(image) ? image[0] : image;

  // Add product to cart
  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (stock > 0) {
      addToCart(id);
    }
  };

  return (
    <div className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg hover:border-blue-200 transition duration-300">

      {/* Product Image */}
      <Link to={`/product/${id}`}>
        <div className="relative overflow-hidden bg-gray-50 aspect-square">

          <img
            className="w-full h-full object-contain p-4 group-hover:scale-105 transition duration-500"
            src={productImage}
            alt={name}
            loading="lazy"
          />

          {/* Stock Badge */}
          <span
            className={`absolute top-3 left-3 text-xs font-medium px-3 py-1 rounded-full ${
              stock > 0
                ? "bg-green-50 text-green-700"
                : "bg-red-50 text-red-600"
            }`}
          >
            {stock > 0 ? "In Stock" : "Out of Stock"}
          </span>

        </div>

        {/* Product Details */}
        <div className="px-3 pt-3">

          <h3 className="text-sm font-medium text-gray-800 line-clamp-2 min-h-10 group-hover:text-blue-600 transition">
            {name}
          </h3>

          <p className="text-base font-bold text-gray-900 mt-2">
            {currency}{price}
          </p>

          <p
            className={`text-xs mt-2 ${
              stock > 0 ? "text-green-600" : "text-red-500"
            }`}
          >
            {stock > 0 ? `${stock} available` : "Currently unavailable"}
          </p>

        </div>
      </Link>

      {/* Add to Cart Button */}
      <div className="px-3 pb-3 pt-3">

        <button
          onClick={handleAddToCart}
          disabled={stock <= 0}
          className="w-full py-2.5 rounded-lg text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition duration-200 disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed"
        >
          {stock > 0 ? "Add to Cart" : "Out of Stock"}
        </button>

      </div>

    </div>
  );
};

export default ProductItems;
