"use client";

import Image from "next/image";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/redux/store";
import { removeFromCart, updateQty } from "@/redux/slices/cartSlice";

export default function CartPage() {
  const dispatch = useDispatch();
  const cart = useSelector((state: RootState) => state.cart.items);

  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="bg-[#faf7f2] min-h-screen py-10 px-4 md:px-10 lg:px-20">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-semibold text-[#2c2c2c]">
          Shopping Cart
        </h1>
        <p className="text-gray-400 text-sm mt-2">Home / Shopping Cart</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="grid grid-cols-4 bg-[#f3d9c9] text-[#8B2C2C] text-sm font-medium px-6 py-3">
            <span className="col-span-2">Product</span>
            <span>Price</span>
            <span className="text-center">Quantity</span>
          </div>

          {cart.map((item) => (
            <div
              key={`${item.id}-${item.size}`}
              className="grid grid-cols-4 items-center px-6 py-5 border-b last:border-none"
            >
              <div className="col-span-2 flex gap-4 items-center">
                <div className="w-16 h-20 bg-gray-100 rounded-lg overflow-hidden">
                  <Image
                    src={item.img}
                    alt={item.name}
                    className="object-contain w-full h-full p-2"
                  />
                </div>

                <div>
                  <p className="font-medium text-sm text-[#2c2c2c]">
                    {item.name}
                  </p>
                  <p className="text-xs text-gray-400">Size: {item.size}</p>

                  <button
                    onClick={() =>
                      dispatch(
                        removeFromCart({
                          id: item.id,
                          size: item.size,
                        }),
                      )
                    }
                    className="text-xs text-red-400 mt-1"
                  >
                    Remove
                  </button>
                </div>
              </div>

              <div className="text-sm text-gray-600">₹{item.price}</div>

              <div className="flex justify-center">
                <div className="flex items-center border rounded-full px-2 py-1">
                  <button
                    onClick={() =>
                      dispatch(
                        updateQty({
                          id: item.id,
                          size: item.size,
                          qty: item.qty - 1,
                        }),
                      )
                    }
                    className="px-2"
                  >
                    -
                  </button>

                  <span className="px-2 text-sm">{item.qty}</span>

                  <button
                    onClick={() =>
                      dispatch(
                        updateQty({
                          id: item.id,
                          size: item.size,
                          qty: item.qty + 1,
                        }),
                      )
                    }
                    className="px-2"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="flex flex-col md:flex-row gap-3 p-6">
            <input
              placeholder="Coupon Code"
              className="flex-1 border rounded-full px-4 py-2 text-sm focus:outline-none"
            />
            <button className="bg-[#8B2C2C] text-white px-6 py-2 rounded-full text-sm">
              Apply Coupon
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 h-fit">
          <h2 className="font-semibold text-lg mb-6 text-[#2c2c2c]">
            Order Summary
          </h2>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span>Items</span>
              <span>{cart.length}</span>
            </div>

            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{total}</span>
            </div>

            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="text-green-600">Free</span>
            </div>

            <div className="flex justify-between text-[#8B2C2C]">
              <span>Discount</span>
              <span>- ₹0</span>
            </div>

            <div className="border-t pt-4 flex justify-between font-semibold text-base">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
          </div>

          <button className="mt-6 w-full bg-[#8B2C2C] text-white py-3 rounded-full hover:bg-[#6f1f1f] transition">
            Proceed to Checkout
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-16 text-center text-sm">
        <div>
          <p className="font-semibold">Free Shipping</p>
          <p className="text-gray-400">On orders above ₹180</p>
        </div>

        <div>
          <p className="font-semibold">Flexible Payment</p>
          <p className="text-gray-400">Multiple secure options</p>
        </div>

        <div>
          <p className="font-semibold">24x7 Support</p>
          <p className="text-gray-400">We’re always here</p>
        </div>
      </div>
    </div>
  );
}
