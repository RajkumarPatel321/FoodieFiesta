import React, { useState, useEffect } from "react";
import { useAppContext } from "../context/AppContext"; // adjust path if needed

const Menu = () => {
  const { products, addToCart, currency } = useAppContext();
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [visibleCount, setVisibleCount] = useState(10); // initially show 10
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [sortOption, setSortOption] = useState("");

  const categories = ["All", "Curry", "Pizza", "Rice", "Deserts", "Drinks", "Fruits"];

  useEffect(() => {
    let temp = [...products];

    if (categoryFilter !== "All") {
      temp = temp.filter((p) => p.category === categoryFilter);
    }

    if (searchTerm) {
      temp = temp.filter((p) =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (sortOption === "priceLow") temp.sort((a, b) => (a.price.H || 0) - (b.price.H || 0));
    if (sortOption === "priceHigh") temp.sort((a, b) => (b.price.H || 0) - (a.price.H || 0));
    if (sortOption === "popular") temp.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));

    setFilteredProducts(temp);
  }, [products, searchTerm, categoryFilter, sortOption]);

  // Handle "Load More" button
  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 10); // show 10 more each click
  };

  return (
    <div className="p-4 max-w-7xl mx-auto bg-[#3f342f] text-gray-200 min-h-screen">
      <h1 className="text-3xl font-bold mb-4 text-white">Menu</h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-6">
        <input
          type="text"
          placeholder="Search products..."
          className="border border-[#5a4a43] p-2 rounded flex-1 bg-[#4b3f3a] text-gray-200 placeholder-gray-400"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className="border border-[#5a4a43] p-2 rounded bg-[#4b3f3a] text-gray-200"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <select
          className="border border-[#5a4a43] p-2 rounded bg-[#4b3f3a] text-gray-200"
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="priceLow">Price Low to High</option>
          <option value="priceHigh">Price High to Low</option>
          <option value="popular">Popular</option>
        </select>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.slice(0, visibleCount).map((prod) => (
          <div
            key={prod._id}
            className="border border-[#5a4a43] rounded-lg p-4 flex flex-col items-center shadow hover:shadow-lg transition bg-[#4b3f3a]"
          >
            <img
              src={prod.images[0]}
              alt={prod.title}
              className="w-full h-48 object-cover rounded mb-4"
            />
            <h2 className="font-semibold text-lg text-center text-white">{prod.title}</h2>
            <p className="text-gray-400 text-sm text-center mb-2">{prod.description}</p>
            <p className="font-bold mb-2 text-orange-400">
              {currency} {prod.price.H || prod.price.S || 0}
            </p>
            <button
              onClick={() => addToCart(prod, 1)}
              className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {filteredProducts.length > visibleCount && (
        <div className="flex justify-center mt-6">
          <button
            onClick={handleLoadMore}
            className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600 transition"
          >
            Load More
          </button>
        </div>
      )}

      {filteredProducts.length === 0 && (
        <p className="text-center text-gray-400 mt-8">No products found.</p>
      )}
    </div>
  );
};

export default Menu;