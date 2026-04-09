import React, { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Dummy mail redirect (opens user's mail app)
    const subject = `Contact from ${form.name}`;
    const body = `Name: ${form.name}%0AEmail: ${form.email}%0A%0AMessage:%0A${form.message}`;

    window.location.href = `mailto:rajjp6123@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="min-h-screen bg-[#3f342f] text-white px-20  py-40">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* Left Info */}
        <div>
          <h1 className="text-3xl font-bold mb-4">
            Get in <span className="text-orange-400">Touch</span>
          </h1>

          <p className="text-gray-300 mb-6">
            Have questions, feedback, or just want to say hello? Fill out the form and we’ll get back to you.
          </p>

          <div className="space-y-3 text-sm text-gray-300">
            <p><span className="text-orange-400">Email:</span> rajjp6123@gmail.com</p>
            <p><span className="text-orange-400">Support:</span> Available 24/7</p>
          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-[#4b3f3a] p-6 rounded-2xl space-y-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full p-3 rounded bg-[#3f342f] text-white outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full p-3 rounded bg-[#3f342f] text-white outline-none"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            required
            rows="4"
            className="w-full p-3 rounded bg-[#3f342f] text-white outline-none"
          />

          <button
            type="submit"
            className="w-full py-3 bg-orange-500 hover:bg-orange-600 rounded font-semibold transition"
          >
            Send Message
          </button>
        </form>

      </div>
    </section>
  );
};

export default Contact;