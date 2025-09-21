// src/app/page.tsx

"use client";

import React from "react";

const Home = () => {
  return (
    <main className="flex min-h-screen flex-col items-center bg-gradient-to-b from-yellow-50 to-green-50 px-6 py-12">
      {/* Hero Section */}
      <section className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-green-700 mb-4">
          The World of Fruits
        </h1>
        <p className="text-gray-700 max-w-2xl mx-auto">
          Fruits sirf taste ke liye nahi, balki vitamins, minerals aur healthy 
          lifestyle ke liye essential hain. Har fruit apni ek unique flavor, 
          color aur health benefits rakhta hai.
        </p>
      </section>

      {/* Cards Section */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-5xl">
        {/* Card 1 */}
        <div className="bg-white shadow-md rounded-lg p-6 hover:scale-105 transition-transform">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Citrus Fruits
          </h2>
          <p className="text-gray-600 text-sm">
            Oranges, lemons aur limes vitamin C ka best source hain jo 
            immunity strong banate hain.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white shadow-md rounded-lg p-6 hover:scale-105 transition-transform">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Tropical Fruits
          </h2>
          <p className="text-gray-600 text-sm">
            Mango, pineapple aur banana jese fruits energy aur natural sweetness 
            provide karte hain.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white shadow-md rounded-lg p-6 hover:scale-105 transition-transform">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Berries
          </h2>
          <p className="text-gray-600 text-sm">
            Strawberries, blueberries aur raspberries antioxidants se rich 
            hote hain jo heart aur skin ke liye bohot healthy hain.
          </p>
        </div>
      </section>
    </main>
  );
};

export default Home;