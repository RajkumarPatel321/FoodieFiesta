import { useContext, useState } from "react";
import { assets } from "../assets/data";
import { AppContext } from "../context/AppContext";

const Item = ({ product }) => {
  const { currency, addToCart } = useContext(AppContext); // get addToCart from context
  const [selectedSize, setSelectedSize] = useState(null);

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size first!");
      return;
    }
    addToCart(product, selectedSize);
  };

  return (
    <div className="relative mt-24 group h-72 w-72 bg-[#4b3f3a] border border-[#5a4a43] mx-auto rounded-3xl shadow-lg hover:shadow-xl transition">
      {/* Image */}
      <div className="absolute -top-16 left-1/2 -translate-x-1/2">
        <img
          src={product.images[0]} // make sure it's an array
          alt={product.title}
          className="w-40 h-40 object-cover rounded-full"
        />
      </div>

      {/* Content */}
      <div className="absolute top-24 px-5 text-gray-200">
        <h4 className="font-semibold text-white line-clamp-1">{product.title}</h4>
        <h5 className="text-xs text-gray-400">{product.category}</h5>
        <p className="text-xs text-gray-300 line-clamp-1 mt-1">{product.description}</p>

        {/* Sizes */}
        <div className="flex gap-2 mt-3">
          {product.sizes?.map((size, i) => (
            <button
              key={i}
              onClick={() => setSelectedSize(size)}
              className={`px-3 py-1 text-xs rounded-md border transition ${
                selectedSize === size
                  ? "bg-orange-500 text-white border-orange-500"
                  : "bg-[#3f342f] text-gray-300 border-[#5a4a43] hover:border-orange-400"
              }`}
            >
              {size}
            </button>
          ))}
        </div>

        {/* Price */}
        <h4 className="mt-3 font-bold text-orange-400">
          {selectedSize
            ? `${currency} ${product.price[selectedSize]}`
            : "Select Size"}
        </h4>

        {/* Add to Cart Button */}
        <div className="flex justify-end mt-2">
          <button
            onClick={handleAddToCart}
            className="p-2 rounded-full bg-orange-500 hover:bg-orange-600 transition"
          >
            <img src={assets.cartAdd} alt="Add to cart" width={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Item;