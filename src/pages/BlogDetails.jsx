import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const blogs = [
  {
    id: 1,
    title: "Why Fresh Food Matters",
    date: "March 10, 2026",
    author: "Admin",
    content:
      "Fresh food provides essential nutrients that improve overall health. It helps maintain energy levels, boosts immunity, and supports a balanced lifestyle. Choosing fresh ingredients over processed food can make a noticeable difference in how you feel daily.",
  },
  {
    id: 2,
    title: "Top 5 Quick Meals",
    date: "March 12, 2026",
    author: "Admin",
    content:
      "Quick meals can be both tasty and healthy. Options like sandwiches, wraps, salads, and rice bowls are easy to prepare and save time. With the right ingredients, you don’t have to compromise on nutrition or flavor.",
  },
  {
    id: 3,
    title: "Healthy Eating Tips",
    date: "March 15, 2026",
    author: "Admin",
    content:
      "Healthy eating doesn’t have to be complicated. Drink more water, include vegetables in every meal, and reduce processed food intake. Small daily habits can lead to long-term health benefits.",
  },
];

const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const blog = blogs.find((b) => b.id === Number(id));

  if (!blog) {
    return <p className="text-white p-10">Blog not found</p>;
  }

  return (
    <section className="min-h-screen bg-[#3f342f] text-white px-8 py-20">
      <div className="max-w-3xl mx-auto px-4">

        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="text-orange-400 mb-6 hover:underline"
        >
          ← Back to Blog
        </button>

        {/* Title */}
        <h1 className="text-4xl font-bold mb-3 leading-tight">
          {blog.title}
        </h1>

        {/* Meta */}
        <div className="text-sm text-gray-400 mb-6 flex gap-4">
          <span>{blog.date}</span>
          <span>•</span>
          <span>By {blog.author}</span>
        </div>

        {/* Divider */}
        <div className="h-[1px] bg-[#5a4a43] mb-6" />

        {/* Content */}
        <p className="text-gray-300 leading-relaxed text-[15px]">
          {blog.content}
        </p>

        {/* Extra section */}
        <div className="mt-10 p-5 bg-[#4b3f3a] rounded-2xl">
          <h3 className="text-lg font-semibold mb-2 text-orange-400">
            Quick Tip
          </h3>
          <p className="text-sm text-gray-300">
            Try adding more fresh ingredients to your meals this week and notice the difference in taste and energy.
          </p>
        </div>

      </div>
    </section>
  );
};

export default BlogDetails;
