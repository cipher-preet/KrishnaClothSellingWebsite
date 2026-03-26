"use client";

import { useState } from "react";
import { Heart, ShoppingBag, Search, Menu, X } from "lucide-react";
import Link from "next/link";

import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const cartItems = useSelector((state: RootState) => state.cart.items);

  const totalQty = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <div className="w-full sticky top-0 z-50">
      <div className="bg-[#8B2C2C] text-white text-[11px] md:text-xs text-center py-2 tracking-wide">
        BUY 2 GET EXTRA 10% OFF CODE:{" "}
        <span className="font-semibold">FESTIVE10</span>
      </div>

      <div className="bg-[#F7EFE5] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 md:py-4 flex items-center justify-between">
          <div className="md:hidden">
            <Menu
              className="w-6 h-6 text-gray-700 cursor-pointer"
              onClick={() => setIsOpen(true)}
            />
          </div>

          <div className="text-xl md:text-2xl tracking-wide text-[#8B2C2C] heading">
            Krishna
          </div>

          <div className="hidden md:flex gap-8 text-sm font-medium text-gray-700">
            {["Home", "Kurti", "Sets", "Sarees", "About"].map((item) => (
              <Link
                key={item}
                href="#"
                className="relative group hover:text-[#8B2C2C] transition"
              >
                {item}
                <span className="absolute left-0 -bottom-1 w-0 h-px bg-[#8B2C2C] transition-all group-hover:w-full"></span>
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4 md:gap-5 text-gray-700">
            <Search className="w-5 h-5 cursor-pointer hover:text-[#8B2C2C]" />
            <Heart className="w-5 h-5 cursor-pointer hover:text-[#8B2C2C]" />

            <Link href="/cart" className="relative">
              <ShoppingBag className="w-5 h-5 cursor-pointer hover:text-[#8B2C2C]" />

              {totalQty > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#8B2C2C] text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
                  {totalQty}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      <div
        className={`fixed inset-0 z-50 transition ${
          isOpen ? "visible" : "invisible"
        }`}
      >
        <div
          className={`absolute inset-0 bg-black/40 transition-opacity ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setIsOpen(false)}
        />

        <div
          className={`absolute left-0 top-0 h-full w-72 bg-white shadow-lg transform transition-transform ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between p-4 border-b">
            <span className="text-lg font-semibold text-[#8B2C2C] heading">
              Menu
            </span>
            <X
              className="w-5 h-5 cursor-pointer"
              onClick={() => setIsOpen(false)}
            />
          </div>

          <div className="flex flex-col p-4 gap-4 text-gray-700">
            {["Home", "Kurti", "Sets", "Sarees", "About"].map((item) => (
              <Link
                key={item}
                href="#"
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium hover:text-[#8B2C2C]"
              >
                {item}
              </Link>
            ))}

            <Link
              href="/cart"
              onClick={() => setIsOpen(false)}
              className="text-sm font-medium text-[#8B2C2C]"
            >
              Cart ({totalQty})
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
