"use client";

import Image from "next/image";
import category from "../../../public/lib/krishna-dress-DJoww8Ne.jpg";
import { useState } from "react";
import { Heart } from "lucide-react";
import { useRouter } from "next/navigation";

import { useDispatch } from "react-redux";
import { addToCart } from "@/redux/slices/cartSlice";

const products = [
  { id: 1, name: "Silk Kurti Set", price: "₹1200", img: category },
  { id: 2, name: "Floral Kurti", price: "₹999", img: category },
  { id: 3, name: "Designer Wear", price: "₹1499", img: category },
  { id: 4, name: "Cotton Set", price: "₹899", img: category },
  { id: 5, name: "Festive Wear", price: "₹1999", img: category },
  { id: 6, name: "Daily Kurti", price: "₹799", img: category },
  { id: 7, name: "Office Wear", price: "₹899", img: category },
  { id: 8, name: "Party Kurti", price: "₹1499", img: category },
  { id: 9, name: "Casual Kurti", price: "₹699", img: category },
  { id: 10, name: "Elegant Wear", price: "₹1899", img: category },
];

export default function TrendingSection() {
  return (
    <section className="bg-linear-to-b from-[#FDF8F3] to-white py-20">
      <div className="w-full px-4 md:px-10 lg:px-16">
        <div className="text-center mb-14">
          <p className="text-[11px] tracking-[5px] text-gray-400 uppercase mb-2">
            Trending Now
          </p>

          <h2 className="text-2xl md:text-4xl font-semibold text-[#2c2c2c]">
            Best Collection
          </h2>

          <p className="text-sm text-gray-500 mt-3">
            Discover styles loved by everyone
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {products.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>

        <div className="flex justify-center mt-16">
          <button className="px-8 py-3 rounded-full text-sm border border-gray-300 hover:border-[#8B2C2C] hover:text-[#8B2C2C] transition">
            View More
          </button>
        </div>
      </div>
    </section>
  );
}

export function ProductCard({ item }: any) {
  const [added, setAdded] = useState(false);
  const [showSizes, setShowSizes] = useState(false);
  const [selectedSize, setSelectedSize] = useState("M");

  const router = useRouter();
  const dispatch = useDispatch();

  const sizes = ["S", "M", "L", "XL"];

  const handleAdd = (e: any) => {
    e.stopPropagation();

    dispatch(
      addToCart({
        id: item.id,
        name: item.name,
        price: Number(item.price.replace("₹", "")),
        img: item.img,
        size: selectedSize,
        qty: 1,
      }),
    );

    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div
      onClick={() => router.push(`/product/${item.id}`)}
      onMouseEnter={() => setShowSizes(true)}
      onMouseLeave={() => setShowSizes(false)}
      className="group relative cursor-pointer flex flex-col bg-white/80 backdrop-blur-md rounded-2xl border border-gray-100 hover:shadow-[0_15px_40px_rgba(0,0,0,0.12)] transition duration-300 overflow-hidden"
    >
      <div className="p-2">
        <div className="relative w-full aspect-3/4 bg-[#f8f8f8] rounded-xl overflow-hidden">
          <Image
            src={item.img}
            alt={item.name}
            className="object-contain w-full h-full p-3 transition duration-500 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition" />

          <div className="absolute top-2 left-2 bg-[#8B2C2C] text-white text-[10px] px-2 py-0.5 rounded-full">
            New
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center bg-white/90 rounded-full shadow hover:bg-[#8B2C2C] hover:text-white transition"
          >
            <Heart size={15} />
          </div>

          <div
            className={`absolute bottom-0 left-0 w-full px-3 pb-3 transition-all duration-300
              ${
                showSizes
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white/95 backdrop-blur-md rounded-xl p-3 shadow-md"
            >
              <p className="text-[10px] sm:text-[11px] text-gray-500 mb-2 text-center">
                Select Size
              </p>

              <div className="flex gap-2 justify-center">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-2 py-1 sm:px-2.5 sm:py-1 rounded-full text-[10px] sm:text-[11px] border transition
  ${selectedSize === size ? "bg-black text-white" : "hover:border-black"}`}
                  >
                    {size}
                  </button>
                ))}
              </div>

              <button
                onClick={handleAdd}
                className="mt-2 sm:mt-3 w-full py-1.5 sm:py-2 rounded-full text-[10px] sm:text-[11px] bg-black text-white hover:scale-[1.02] transition"
              >
                {added ? "Added ✓" : "Add to Cart"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col px-3 pb-4 space-y-1.5">
        <p className="text-[12px] sm:text-[13px] font-medium text-[#2c2c2c] line-clamp-1">
          {item.name}
        </p>

        <div className="flex items-center gap-2 text-sm">
          <span className="text-[#8B2C2C] font-semibold text-[13px] sm:text-sm">
            {item.price}
          </span>
          <span className="text-gray-400 line-through text-xs">₹2200</span>
        </div>

        <div className="text-[10px] sm:text-[11px] text-gray-500">
          ⭐ 4.8 (120)
        </div>
      </div>
    </div>
  );
}
