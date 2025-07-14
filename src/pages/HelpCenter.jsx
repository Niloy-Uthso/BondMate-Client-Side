import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";

const HelpCenter = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    issue: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    Swal.fire({
      title: "Sending...",
      text: "Please wait while we submit your help request.",
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });

    try {
      const result = await emailjs.send(
        "service_kl4icmu",  // ✅ Replace with your EmailJS service ID
        "template_hnu6bg6", // ✅ Replace with your EmailJS template ID
        {
          title: "Help Center Request",
          name: formData.name,
          email: formData.email,
          message: formData.issue, // You can use same `message` variable
        },
        "Iiyjrmb-ueGucPDl9" // ✅ Replace with your EmailJS public key
      );

      console.log(result.text);
      Swal.fire(
        "Request Sent!",
        "Your help request has been submitted. We’ll reach out to you soon.",
        "success"
      );
      setFormData({ name: "", email: "", issue: "" });
    } catch (error) {
      console.error(error);
      Swal.fire(
        "Oops!",
        "Something went wrong. Please try again later.",
        "error"
      );
    }
  };

  return (
    <section className="bg-gray-50 py-16 px-4 md:px-8">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded shadow">
        <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-4 text-center">
          Help Center
        </h2>
        <p className="text-gray-600 text-center mb-8">
          Facing issues? Let us know and we’ll help you as soon as possible.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full border px-4 py-2 rounded focus:outline-none focus:ring focus:ring-red-200"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full border px-4 py-2 rounded focus:outline-none focus:ring focus:ring-red-200"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Describe your issue</label>
            <textarea
              name="issue"
              rows="5"
              value={formData.issue}
              onChange={handleChange}
              required
              className="w-full border px-4 py-2 rounded focus:outline-none focus:ring focus:ring-red-200"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700 transition"
          >
            Submit Request
          </button>
        </form>
      </div>
    </section>
  );
};

export default HelpCenter;
