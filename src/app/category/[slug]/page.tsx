"use client";

import TrendingSection, {
  ProductCard,
} from "@/components/homepage/TrendingSection";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import category from "../../../../public/lib/krishna-dress-DJoww8Ne.jpg";

const products1 = [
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

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [products, setProducts] = useState(products1);

  return (
    <div className="px-4 md:px-8 lg:px-12 py-6">
      <h1 className="text-xl md:text-2xl font-semibold tracking-wide text-[#2c2c2c] mb-6 mt-3 capitalize ">
        {slug} <span className="text-[#8B2C2C]">Collection</span>
      </h1>
      <div
        className="
        grid 
        grid-cols-2 
        sm:grid-cols-3 
        md:grid-cols-4 
        lg:grid-cols-5 
        gap-4
      "
      >
        {products.map((product: any) => (
          <ProductCard key={product.id} item={product} />
        ))}
      </div>
    </div>
  );
}
