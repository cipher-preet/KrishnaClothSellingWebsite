"use client";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-[#FDF8F3] border-t border-[#eee]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl heading text-[#2c2c2c] mb-4">
            Join Our World
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            Get exclusive offers, styling tips & new arrivals
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-5 py-3 rounded-full border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#c19a6b]"
            />
            <button className="bg-[#8B2C2C] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[#6f1f1f] transition">
              Subscribe
            </button>
          </div>
        </div>

        <div className="border-t border-gray-200 mb-12"></div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-sm">
          <div>
            <h3 className="text-xl heading text-[#8B2C2C] mb-4">Krishna</h3>
            <p className="text-gray-500 leading-6 text-xs">
              Discover timeless ethnic wear crafted with elegance and tradition.
            </p>

            <div className="flex gap-3 mt-5">
              {[FaFacebookF, FaInstagram, FaYoutube, FaXTwitter].map(
                (Icon, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 hover:border-[#8B2C2C] hover:text-[#8B2C2C] transition cursor-pointer"
                  >
                    <Icon size={14} />
                  </div>
                ),
              )}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-[#2c2c2c] mb-4">Categories</h3>
            <ul className="space-y-2 text-gray-500">
              {["Kurtis", "Sets", "Sarees", "New Arrivals", "Best Sellers"].map(
                (item) => (
                  <li
                    key={item}
                    className="hover:text-[#8B2C2C] cursor-pointer transition"
                  >
                    {item}
                  </li>
                ),
              )}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[#2c2c2c] mb-4">Policies</h3>
            <ul className="space-y-2 text-gray-500">
              {["Privacy Policy", "Shipping", "Returns", "Terms"].map(
                (item) => (
                  <li
                    key={item}
                    className="hover:text-[#8B2C2C] cursor-pointer transition"
                  >
                    {item}
                  </li>
                ),
              )}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[#2c2c2c] mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-500 text-xs">
              <li>Rajasthan, India</li>
              <li>support@krishna.com</li>
              <li>+91 99999 99999</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <span>© 2026 Krishna. All rights reserved.</span>
          <span className="mt-2 md:mt-0">Made in India</span>
        </div>
      </div>
    </footer>
  );
}
