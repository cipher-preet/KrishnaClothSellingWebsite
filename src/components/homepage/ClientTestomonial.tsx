"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import category from "../../../public/lib/krishna-dress-DJoww8Ne.jpg";

const categories = [
  { name: "Anarkali Kurti", img: category },
  { name: "Lace Kurti", img: category },
  { name: "A-Line Kurti", img: category },
  { name: "Asymmetrical Kurti", img: category },
  { name: "Kaftan Style Kurti", img: category },
  { name: "Straight Cut Kurti", img: category },
];

const testimonials = [
  {
    name: "Viny Clark",
    role: "Student in London",
    text: "Absolutely loved the fabric quality and stitching. It feels premium and elegant.",
    rating: 4.5,
    img: category,
  },
  {
    name: "Sophia Lee",
    role: "Fashion Blogger",
    text: "One of the best kurti collections I’ve seen online. Minimal yet luxurious.",
    rating: 5,
    img: category,
  },
  {
    name: "Aarav Mehta",
    role: "Entrepreneur",
    text: "Perfect blend of tradition and modern design. Highly recommended.",
    rating: 4.8,
    img: category,
  },
];

export default function CategoryAndTestimonials() {
  const router = useRouter();

  const getSlug = (name: string) => name.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="w-full bg-linear-to-b from-[#f9f6f2] to-white py-4 px-4 md:px-12 lg:px-24">
      <div className="mb-28">
        <div className="text-center mb-16">
          <p className="text-xs tracking-[6px] uppercase text-[#b08b6f] mb-3">
            Collection
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold text-[#2d1f1a]">
            Shop by Category
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            onClick={() =>
              router.push(`/category/${getSlug(categories[0].name)}`)
            }
            className="relative md:col-span-2 h-105 rounded-[30px] overflow-hidden group cursor-pointer"
          >
            <Image
              src={categories[0].img}
              alt={categories[0].name}
              fill
              className="object-cover group-hover:scale-105 transition duration-700"
            />

            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

            <div className="absolute bottom-8 left-8 text-white">
              <h3 className="text-2xl md:text-3xl font-semibold mb-2">
                {categories[0].name}
              </h3>
              <p className="text-sm tracking-widest opacity-80">
                EXPLORE COLLECTION →
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            {categories.slice(1, 3).map((cat, i) => (
              <div
                key={i}
                onClick={() => router.push(`/category/${getSlug(cat.name)}`)}
                className="relative h-50 rounded-3xl overflow-hidden group cursor-pointer"
              >
                <Image
                  src={cat.img}
                  alt={cat.name}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-700"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />

                <div className="absolute bottom-4 left-5 text-white text-lg font-medium">
                  {cat.name}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-6">
          {categories.slice(3).map((cat, i) => (
            <div
              key={i}
              onClick={() => router.push(`/category/${getSlug(cat.name)}`)}
              className="relative h-55 rounded-3xl overflow-hidden group cursor-pointer"
            >
              <Image
                src={cat.img}
                alt={cat.name}
                fill
                className="object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />

              <div className="absolute bottom-4 left-5 text-white text-lg font-medium">
                {cat.name}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center mb-16">
        <p className="text-xs tracking-[6px] uppercase text-[#b08b6f] mb-4">
          Testimonials
        </p>

        <h2 className="text-4xl md:text-5xl font-semibold text-[#3b2a24] tracking-tight">
          What Our Clients Say
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {testimonials.map((item, i) => (
          <div
            key={i}
            className="relative bg-white/70 backdrop-blur-lg border border-white/40 rounded-3xl p-7 shadow-[0_10px_40px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)] transition duration-500"
          >
            <div className="text-4xl text-[#e7dcd2] absolute top-4 right-6">
              ”
            </div>

            <p className="text-gray-700 text-sm leading-relaxed mb-6">
              {item.text}
            </p>

            <div className="flex items-center gap-1 mb-6">
              {[1, 2, 3, 4, 5].map((_, i) => (
                <span key={i} className="text-[#f59e0b] text-sm">
                  ★
                </span>
              ))}
              <span className="text-gray-500 text-sm ml-2">{item.rating}</span>
            </div>

            <div className="flex items-center gap-3">
              <Image
                src={item.img}
                alt={item.name}
                width={48}
                height={48}
                className="rounded-full object-cover border-2 border-white shadow"
              />
              <div>
                <h4 className="text-sm font-semibold text-[#2d1f1a]">
                  {item.name}
                </h4>
                <p className="text-xs text-gray-500">{item.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
