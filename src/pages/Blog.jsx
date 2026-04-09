import React from "react";
import { useNavigate } from "react-router-dom";

const blogs = [
  {
    id: 1,
    title: "Why Fresh Food Matters",
    desc: "Eating fresh food improves your health and keeps your energy levels high.",
    date: "March 10, 2026",
  },
  {
    id: 2,
    title: "Top 5 Quick Meals",
    desc: "Short on time? Here are 5 quick meals you can enjoy.",
    date: "March 12, 2026",
  },
  {
    id: 3,
    title: "Healthy Eating Tips",
    desc: "Simple habits that can make your meals healthier.",
    date: "March 15, 2026",
  },
];

const Blog = () => {
  const navigate = useNavigate();

  return (
    <section className="min-h-screen bg-[#3f342f] text-white px-6 py-16">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="mb-10 pt-10">
          <h1 className="text-3xl font-bold mb-2">
            Our <span className="text-orange-400">Blog</span>
          </h1>
          <p className="text-gray-300 text-sm">
            Stay updated with food tips and ideas.
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-[#4b3f3a] rounded-2xl p-5"
            >
              <p className="text-xs text-gray-400 mb-2">{blog.date}</p>

              <h2 className="text-lg font-semibold mb-2">
                {blog.title}
              </h2>

              <p className="text-sm text-gray-300 mb-4">
                {blog.desc}
              </p>

              <button
                onClick={() => navigate(`/blog/${blog.id}`)}
                className="text-orange-400 text-sm hover:underline"
              >
                Read More →
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Blog;