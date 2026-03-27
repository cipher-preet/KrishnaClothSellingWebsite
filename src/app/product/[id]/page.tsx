"use client";

import Image from "next/image";
import { useState } from "react";
import { useParams } from "next/navigation";
import TrendingSection from "@/components/homepage/TrendingSection";
import { FiTruck, FiRefreshCw, FiShield, FiStar } from "react-icons/fi";

const productImg = "/lib/krishna-dress-DJoww8Ne.jpg";

export default function ProductPage() {
  const params = useParams();

  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedImage, setSelectedImage] = useState(productImg);
  const [activeTab, setActiveTab] = useState("desc");

  const sizes = ["S", "M", "L", "XL"];
  const images = [productImg, productImg, productImg];

  return (
    <div className="bg-[#f7f3ef] min-h-screen">

      {/* ================= MAIN ================= */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 grid lg:grid-cols-2 gap-16">

        {/* ===== LEFT IMAGE ===== */}
        <div className="flex gap-4">

          {/* Thumbnails */}
          <div className="flex flex-col gap-3">
            {images.map((img, i) => (
              <div
                key={i}
                onClick={() => setSelectedImage(img)}
                className={`w-20 h-24 rounded-xl overflow-hidden cursor-pointer border transition
                ${
                  selectedImage === img
                    ? "border-black"
                    : "border-gray-200 hover:border-black"
                }`}
              >
                <Image src={img} alt="thumb" fill className="object-cover" />
              </div>
            ))}
          </div>

          {/* Main Image */}
          <div className="relative flex-1 h-[550px] rounded-[32px] overflow-hidden shadow-lg">
            <Image
              src={selectedImage}
              alt="product"
              fill
              className="object-cover hover:scale-105 transition duration-700"
            />
          </div>
        </div>

        {/* ===== RIGHT INFO ===== */}
        <div className="bg-white/80 backdrop-blur-xl rounded-[32px] p-8 shadow-xl space-y-6">

          <h1 className="text-3xl md:text-4xl font-semibold text-[#2d1f1a]">
            Elegant Anarkali Kurti
          </h1>

          <div className="flex items-center gap-2 text-sm">
            <span className="text-[#f59e0b]">★★★★★</span>
            <span className="text-gray-500">(120 reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-4">
            <span className="text-3xl font-bold text-[#8B2C2C]">₹1,999</span>
            <span className="text-gray-400 line-through">₹2,999</span>
          </div>

          {/* Size */}
          <div>
            <p className="text-sm mb-2 font-medium">Select Size</p>
            <div className="flex gap-3">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-5 py-2 rounded-full border transition
                  ${
                    selectedSize === size
                      ? "bg-black text-white"
                      : "hover:border-black"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-col gap-3 pt-4">
            <button className="bg-black text-white py-3 rounded-full text-sm hover:scale-[1.02] transition">
              Add to Cart
            </button>
            <button className="border py-3 rounded-full text-sm hover:bg-black hover:text-white transition">
              Buy Now
            </button>
          </div>

          {/* Trust */}
         <div className="pt-6 border-t grid grid-cols-2 gap-4">

  <div className="flex items-center gap-2 text-sm text-gray-600">
    <FiTruck className="text-lg text-[#8B2C2C]" />
    <span>Free Delivery</span>
  </div>

  <div className="flex items-center gap-2 text-sm text-gray-600">
    <FiRefreshCw className="text-lg text-[#8B2C2C]" />
    <span>Easy Returns</span>
  </div>

  <div className="flex items-center gap-2 text-sm text-gray-600">
    <FiShield className="text-lg text-[#8B2C2C]" />
    <span>Secure Payment</span>
  </div>

  <div className="flex items-center gap-2 text-sm text-gray-600">
    <FiStar className="text-lg text-[#8B2C2C]" />
    <span>Premium Quality</span>
  </div>

</div>
        </div>
      </div>

      {/* ================= TABS ================= */}
      <div className="max-w-4xl mx-auto px-4 md:px-8">

        {/* Tabs */}
        <div className="flex justify-center gap-8 border-b mb-8">
          {[
            { key: "desc", label: "Description" },
            { key: "reviews", label: "Reviews" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`pb-3 text-sm ${
                activeTab === tab.key
                  ? "border-b-2 border-black font-semibold"
                  : "text-gray-400"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        {activeTab === "desc" && (
          <p className="text-center text-gray-600 leading-relaxed">
            Crafted with premium breathable fabric, this Anarkali kurti offers
            unmatched elegance and comfort. Perfect for festive occasions and
            modern everyday wear.
          </p>
        )}

        {activeTab === "reviews" && (
          <div className="grid md:grid-cols-2 gap-6">
            {[1, 2].map((_, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow">
                <p className="text-sm text-gray-600 mb-3">
                  “Amazing quality and perfect fit!”
                </p>
                <p className="text-xs font-semibold">Priya Sharma</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ================= SIMILAR ================= */}
      <div className="mt-20">
        <TrendingSection />
      </div>
    </div>
  );
}