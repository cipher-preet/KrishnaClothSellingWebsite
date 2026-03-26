"use client";

import Image from "next/image";
import category from "../../../public/lib/category.jpg";

const products = [
  { name: "Anarkali Kurti", img: category },
  { name: "Cotton Kurti", img: category },
  { name: "Silk Kurti", img: category },
  { name: "Party Wear", img: category },
  { name: "Designer Set", img: category },
];

export default function BestSellers() {
  return (
    <section className="bg-[#FDF8F3] py-16">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl heading text-[#2c2c2c] mb-4">
          Best Sellers
        </h2>

        <p className="text-gray-500 text-sm mb-12">
          Trending styles loved by everyone
        </p>

        <div className="flex flex-wrap justify-center gap-8 md:gap-12">
          {products.map((item, i) => (
            <div
              key={i}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border border-gray-200 group-hover:scale-105 transition">
                <Image
                  src={item.img}
                  alt={item.name}
                  width={150}
                  height={150}
                  className="object-cover w-full h-full"
                />
              </div>

              <p className="mt-3 text-sm text-gray-700 group-hover:text-[#8B2C2C] transition">
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
