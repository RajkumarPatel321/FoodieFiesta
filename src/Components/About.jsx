import React from "react";

// Updated About section
// Matches your dark textured background style
// Replaced images with styled cards (clean + human feel)

const data = {
  title: "DISCOVER OUR FOOD APP'S KEY FEATURES",
  description:
    "Welcome to our food delivery app! We're passionate about bringing delicious meals to your door quickly and easily.",
  features: [
    {
      title: "Easy Ordering",
      text: "Browse menus & order in just a few taps.",
      icon: "📱",
    },
    {
      title: "Fast Delivery",
      text: "Get your food delivered hot & fresh in no time.",
      icon: "⏱️",
    },
    {
      title: "Top Restaurants",
      text: "Access the best restaurants in your area.",
      icon: "❤️",
    },
    {
      title: "Exclusive Offers",
      text: "Enjoy special deals and discounts.",
      icon: "⭐",
    },
  ],
};

export default function About() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-16 bg-[#4b3f3a] text-white">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT SIDE */}
        <div>
          <p className="text-orange-400 text-sm mb-2 tracking-wide">
            ABOUT US
          </p>

          <h1 className="text-3xl font-bold mb-4 leading-snug">
            DISCOVER OUR FOOD APP'S KEY FEATURES
          </h1>

          <p className="text-sm text-gray-300 mb-8 leading-relaxed max-w-md">
            {data.description}
          </p>

          <div className="space-y-6">
            {data.features.map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-orange-500 text-white text-lg">
                  {item.icon}
                </div>

                <div>
                  <h3 className="font-semibold text-sm">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE (REPLACED IMAGES WITH CARDS) */}
        <div className="grid grid-cols-2 gap-5">
          <div className="col-span-1 row-span-2 bg-[#3e3430] rounded-2xl p-6 shadow-lg flex flex-col justify-between">
            <h3 className="text-lg font-semibold">Real-Time Tracking</h3>
            <p className="text-sm text-gray-300">
              Track your order live from kitchen to doorstep without confusion.
            </p>
          </div>

          <div className="bg-[#3e3430] rounded-2xl p-5 shadow-lg">
            <h3 className="text-sm font-semibold mb-2">Multiple Payments</h3>
            <p className="text-xs text-gray-300">
              Supports UPI, cards, and wallets for flexibility.
            </p>
          </div>

          <div className="bg-[#3e3430] rounded-2xl p-5 shadow-lg">
            <h3 className="text-sm font-semibold mb-2">Smart Suggestions</h3>
            <p className="text-xs text-gray-300">
              Discover food based on your taste and previous orders.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
