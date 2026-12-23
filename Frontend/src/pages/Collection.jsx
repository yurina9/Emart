
import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import Title from "../components/Title";
import ProductItems from "../components/ProductItems";
import SearchBar from "../components/SearchBar";

const Collection = () => {
  const { products, search, showSearch } = useContext(ShopContext);

  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [types, setTypes] = useState([]);
  const [sortType, setSortType] = useState("relevant");

  // Five selected brands
  const brandOptions = [
    "apple",
    "samsung",
    "dell",
    "hp",
    "lenovo",
  ];

  // Five selected categories
  const categoryOptions = [
    { label: "Laptop", value: "laptop" },
    { label: "Smartphone", value: "mobile" },
    { label: "Tablet", value: "tablet" },
    { label: "Headphones", value: "headphone" },
    { label: "Smartwatch", value: "smartwatch" },
  ];

  const normalize = (str) =>
    str ? str.toLowerCase().trim() : "";

  // Toggle Brand
  const toggleBrand = (e) => {
    const value = normalize(e.target.value);

    setBrands((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  // Toggle Category
  const toggleType = (e) => {
    const value = normalize(e.target.value);

    setTypes((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  // Sort Products
  const sortProduct = (type, list) => {
    let sorted = [...list];

    if (type === "low-high") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (type === "high-low") {
      sorted.sort((a, b) => b.price - a.price);
    }

    return sorted;
  };

  // Apply Search and Filters
  useEffect(() => {
    let filtered = [...products];

    if (showSearch && search.trim() !== "") {
      filtered = filtered.filter((item) =>
        normalize(item.name).includes(normalize(search))
      );
    }

    if (brands.length > 0) {
      filtered = filtered.filter((item) =>
        brands.includes(normalize(item.brand))
      );
    }

    if (types.length > 0) {
      filtered = filtered.filter((item) =>
        types.includes(normalize(item.type))
      );
    }

    setFilterProducts(sortProduct(sortType, filtered));

  }, [brands, types, search, showSearch, products, sortType]);

  // Clear All Filters
  const clearFilters = () => {
    setBrands([]);
    setTypes([]);
    setSortType("relevant");
  };

  const hasFilters = brands.length > 0 || types.length > 0;

  return (
    <>
      <SearchBar />

      <div className="pt-8 border-t">

        {/* Page Heading */}
        <div className="mb-8">
          <p className="text-sm text-blue-600 font-semibold mb-2">
            EXPLORE OUR PRODUCTS
          </p>

          <div className="text-2xl sm:text-3xl">
            <Title text1="ALL" text2="PRODUCTS" />
          </div>

          <p className="text-gray-500 text-sm mt-2">
            Discover laptops, smartphones, accessories and
            the latest technology products at ElectroMart.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 sm:gap-10">

          {/* Filter Sidebar */}
          <aside className="w-full sm:min-w-60 sm:w-60">

            <div className="flex justify-between items-center">
              <p
                onClick={() => setShowFilter(!showFilter)}
                className="text-lg font-semibold text-gray-800 flex items-center cursor-pointer gap-2"
              >
                FILTER PRODUCTS

                <img
                  src={assets.dropdown_icon}
                  alt="Toggle filters"
                  className={`h-3 sm:hidden transition-transform ${
                    showFilter ? "rotate-90" : ""
                  }`}
                />
              </p>

              {hasFilters && (
                <button
                  onClick={clearFilters}
                  className="text-xs font-medium text-blue-600 hover:text-blue-800"
                >
                  Clear All
                </button>
              )}
            </div>

            {/* Brand Filter */}
            <div
              className={`border border-gray-200 rounded-xl p-5 mt-5 ${
                showFilter ? "" : "hidden"
              } sm:block`}
            >
              <p className="mb-4 text-sm font-semibold text-gray-800">
                SHOP BY BRAND
              </p>

              <div className="flex flex-col gap-4 text-sm text-gray-600">
                {brandOptions.map((brand) => (
                  <label
                    key={brand}
                    className="flex gap-3 items-center cursor-pointer capitalize hover:text-blue-600 transition"
                  >
                    <input
                      type="checkbox"
                      value={brand}
                      onChange={toggleBrand}
                      checked={brands.includes(brand)}
                      className="w-4 h-4 accent-blue-600"
                    />
                    {brand}
                  </label>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div
              className={`border border-gray-200 rounded-xl p-5 my-5 ${
                showFilter ? "" : "hidden"
              } sm:block`}
            >
              <p className="mb-4 text-sm font-semibold text-gray-800">
                PRODUCT CATEGORY
              </p>

              <div className="flex flex-col gap-4 text-sm text-gray-600">
                {categoryOptions.map((category) => (
                  <label
                    key={category.value}
                    className="flex gap-3 items-center cursor-pointer hover:text-blue-600 transition"
                  >
                    <input
                      type="checkbox"
                      value={category.value}
                      onChange={toggleType}
                      checked={types.includes(category.value)}
                      className="w-4 h-4 accent-blue-600"
                    />
                    {category.label}
                  </label>
                ))}
              </div>
            </div>

          </aside>

          {/* Products Section */}
          <div className="flex-1">

            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">

              <div>
                <h2 className="text-xl font-semibold text-gray-800">
                  Explore Electronics
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  {filterProducts.length} products available
                </p>
              </div>

              {/* Sorting */}
              <select
                value={sortType}
                onChange={(e) => setSortType(e.target.value)}
                className="border border-gray-300 text-sm px-4 py-2.5 rounded-lg outline-none focus:border-blue-500"
              >
                <option value="relevant">Sort: Relevant</option>
                <option value="low-high">Price: Low to High</option>
                <option value="high-low">Price: High to Low</option>
              </select>

            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8">

              {filterProducts.length > 0 ? (
                filterProducts.map((item) => (
                  <ProductItems
                    key={item._id}
                    id={item._id}
                    image={item.image}
                    name={item.name}
                    price={item.price}
                  />
                ))
              ) : (
                <div className="col-span-full text-center py-20 bg-gray-50 rounded-xl">
                  <p className="text-4xl mb-4">🔍</p>

                  <h3 className="text-lg font-semibold text-gray-800">
                    No Products Found
                  </h3>

                  <p className="text-gray-500 text-sm mt-2">
                    Try changing your search or filter options.
                  </p>

                  <button
                    onClick={clearFilters}
                    className="mt-5 bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 transition"
                  >
                    Clear Filters
                  </button>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default Collection;
