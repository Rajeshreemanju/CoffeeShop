import { useSelector, useDispatch } from "react-redux";

import {
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
} from "../../redux/slices/cartSlices";
import { Link } from "react-router-dom";

function CartList() {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);

  // Calculate subtotal
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = subtotal > 0 ? 50 : 0;

  const total = subtotal + shipping;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-8">

        {/* LEFT - CART ITEMS */}
        <div className="w-full lg:w-8/12">

          <div className="overflow-x-auto border rounded-lg">

            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="text-left p-4">Product</th>
                  <th className="text-center p-4">Price</th>
                  <th className="text-center p-4">Quantity</th>
                  <th className="text-center p-4">Total</th>
                  <th className="text-center p-4">Action</th>
                </tr>
              </thead>

              <tbody>
                {cartItems.length === 0 ? (
                  <tr>
                    <td
                      colSpan="5"
                      className="text-center p-8 text-gray-500"
                    >
                      Your cart is empty
                    </td>
                  </tr>
                ) : (
                  cartItems.map((item) => (
                    <tr key={item.id} className="border-t">

                      {/* PRODUCT */}
                      <td className="p-4">
                        <div className="flex items-center gap-4">

                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-20 h-20 object-cover rounded"
                          />

                          <div>
                            <h3 className="font-semibold">
                              {item.name}
                            </h3>
                          </div>

                        </div>
                      </td>

                      {/* PRICE */}
                      <td className="text-center p-4">
                        ₹{item.price}
                      </td>

                      {/* QUANTITY */}
                      <td className="text-center p-4">
                        <div className="flex items-center justify-center gap-3">

                          <button
                            onClick={() =>
                              dispatch(decrementQuantity(item.id))
                            }
                            className="w-8 h-8 border rounded"
                          >
                            -
                          </button>

                          <span className="font-semibold">
                            {item.quantity}
                          </span>

                          <button
                            onClick={() =>
                              dispatch(incrementQuantity(item.id))
                            }
                            className="w-8 h-8 border rounded"
                          >
                            +
                          </button>

                        </div>
                      </td>

                      {/* ITEM TOTAL */}
                      <td className="text-center p-4 font-semibold">
                        ₹{item.price * item.quantity}
                      </td>

                      {/* REMOVE */}
                      <td className="text-center p-4">
                        <button
                          onClick={() =>
                            dispatch(removeFromCart(item.id))
                          }
                          className="text-red-500 hover:text-red-700"
                        >
                          Remove
                        </button>
                      </td>

                    </tr>
                  ))
                )}
              </tbody>
            </table>

          </div>

        </div>

        {/* RIGHT - PRICE DETAILS */}
        <div className="w-full lg:w-4/12">

          <div className="border rounded-lg p-6">

            <h2 className="text-xl font-bold mb-6">
              Price Details
            </h2>

            {/* SUBTOTAL */}
            <div className="flex justify-between mb-4">
              <span className="text-gray-600">
                Subtotal
              </span>

              <span className="font-medium">
                ₹{subtotal}
              </span>
            </div>

            {/* SHIPPING */}
            <div className="flex justify-between mb-4">
              <span className="text-gray-600">
                Shipping
              </span>

              <span className="font-medium">
                ₹{shipping}
              </span>
            </div>

            <div className="border-t pt-4 mt-4">

              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>

                <span>
                  ₹{total}
                </span>
              </div>

            </div>

            <button
              className="w-full mt-6 bg-black text-white py-3 rounded-lg hover:bg-gray-800"
            >
              Proceed to Checkout
            </button>
            <Link
                to="/products"
                className="mt-4 flex w-full justify-center text-red-500 underline"
              >
                Continue Shopping
              </Link>
          </div>

        </div>

      </div>
    </div>
  );
}

export default CartList;