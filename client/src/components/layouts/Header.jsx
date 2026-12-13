import { useState } from "react";
import {
  FaBars,
  FaCartArrowDown,
  FaTimes,
} from "react-icons/fa";

import Button from "../common/Button";
import { Link } from "react-router-dom";

import { useSelector } from "react-redux";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Get cart items from Redux
  const cartItems = useSelector(
    (state) => state.cart.items
  );

  // Calculate total quantity
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <header className="bg-amber-950 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-5 py-4">

        <div className="flex items-center justify-between">

          {/* Logo */}
          <div className="text-3xl font-bold">
            ☕ Aroma Brew
          </div>

          {/* Desktop Menu */}
          <nav className="hidden lg:block">
            <ul className="flex items-center gap-8">

              <li className="hover:text-amber-400 cursor-pointer transition">
                <Link to="/">Home</Link>
              </li>

              <li className="hover:text-amber-400 cursor-pointer transition">
                <Link to="/about">About</Link>
              </li>

              <li className="hover:text-amber-400 cursor-pointer transition">
                <Link to="/menu">Menu</Link>
              </li>

              <li className="hover:text-amber-400 cursor-pointer transition">
                <Link to="/gallery">Gallery</Link>
              </li>

              <li className="hover:text-amber-400 cursor-pointer transition">
                <Link to="/contact">Contact</Link>
              </li>

            </ul>
          </nav>

          {/* Desktop Button */}
          <div className="hidden lg:flex items-center gap-4">

            {/* Cart */}
            <Link to="/cart" className="relative cursor-pointer">

              <FaCartArrowDown
                className="text-3xl text-white hover:text-amber-400 transition"
              />

              {/* Cart Count */}
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                {cartCount}
              </span>

            </Link>
            <Link to="/login" className="relative cursor-pointer">

              Login
            </Link>

            <Button text="Order Now" />

          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-3xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>

        {/* Mobile Menu */}
        <div
          className={`overflow-hidden transition-all duration-300 ${
            menuOpen ? "max-h-96 mt-5" : "max-h-0"
          } lg:hidden`}
        >
          <ul className="flex flex-col bg-amber-900 rounded-xl overflow-hidden">

            <li className="px-5 py-4 border-b border-amber-800 hover:bg-amber-800 cursor-pointer">
              <Link to="/">Home</Link>
            </li>

            <li className="px-5 py-4 border-b border-amber-800 hover:bg-amber-800 cursor-pointer">
              <Link to="/about">About</Link>
            </li>

            <li className="px-5 py-4 border-b border-amber-800 hover:bg-amber-800 cursor-pointer">
              <Link to="/menu">Menu</Link>
            </li>

            <li className="px-5 py-4 border-b border-amber-800 hover:bg-amber-800 cursor-pointer">
              <Link to="/gallery">Gallery</Link>
            </li>

            <li className="px-5 py-4 hover:bg-amber-800 cursor-pointer">
              <Link to="/contact">Contact</Link>
            </li>

            {/* Mobile Cart */}
            <li className="px-5 py-4">
              <Link
                to="/cart"
                className="flex items-center gap-3"
              >
                <div className="relative">

                  <FaCartArrowDown className="text-2xl" />

                  <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold">
                    {cartCount}
                  </span>

                </div>

                <span>Cart</span>
              </Link>
            </li>

            <li className="p-5">
              <Button text="Order Now" />
            </li>

          </ul>
        </div>

      </div>
    </header>
  );
}