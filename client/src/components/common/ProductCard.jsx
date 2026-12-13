import { FaHeart, FaRegHeart, FaStar } from "react-icons/fa";
import { useState } from "react";
import Button from "./Button";

import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/slices/cartSlices";



export default function ProductCard({ product }) {
  const [wishlist, setWishlist] = useState(false);
  const [qty, setQty] = useState(1);

  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        product: product,
        quantity: qty,
      })
    );
  };

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white shadow-md">

      {/* Discount */}
      <span className="absolute left-4 top-4 z-10 rounded-full bg-red-500 px-3 py-1 text-sm font-semibold text-white">
        {product.discount}% OFF
      </span>

      {/* Wishlist */}
      <button
        type="button"
        onClick={() => setWishlist(!wishlist)}
        className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow"
      >
        {wishlist ? (
          <FaHeart className="text-red-500" />
        ) : (
          <FaRegHeart className="text-gray-600" />
        )}
      </button>

      {/* Image */}
      <div className="overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-72 w-full object-cover transition duration-500 group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="p-6">

        {/* Rating */}
        <div className="mb-2 flex text-amber-500">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} />
          ))}
        </div>

        {/* Name */}
        <h3 className="text-2xl font-bold">
          {product.name}
        </h3>

        {/* Description */}
        <p className="mt-2 text-sm text-gray-500">
          {product.description}
        </p>

        {/* Price */}
        <div className="mt-5 flex items-center gap-3">
          <span className="text-2xl font-bold text-amber-700">
            ₹{product.salePrice}
          </span>

          <span className="text-gray-400 line-through">
            ₹{product.price}
          </span>
        </div>

        {/* Quantity */}
        <div className="mt-6 flex items-center justify-between">

          <div className="flex items-center overflow-hidden rounded-full border">

            {/* Decrement */}
            <button
              type="button"
              className="px-3 py-2"
              onClick={() =>
                setQty((prev) => Math.max(1, prev - 1))
              }
            >
              −
            </button>

            {/* Quantity */}
            <span className="px-3 py-2">
              {qty}
            </span>

            {/* Increment */}
            <button
              type="button"
              className="px-3 py-2"
              onClick={() =>
                setQty((prev) => prev + 1)
              }
            >
              +
            </button>

          </div>

          {/* Add to Cart */}
          <Button
            text="Add to Cart"
            onClick={handleAddToCart}
          />

        </div>
      </div>
    </div>
  );
}