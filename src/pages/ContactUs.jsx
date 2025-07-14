import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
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
      text: "Please wait while we send your message.",
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });

    try {
      const result = await emailjs.send(
        "service_kl4icmu",  // ✅ Your Service ID
        "template_hnu6bg6", // ✅ Your Template ID
        {
          title: "Contact from BondMate Website",
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        "Iiyjrmb-ueGucPDl9" // ✅ Your Public Key
      );

      console.log(result.text);
      Swal.fire(
        "Message Sent!",
        "Your message was sent successfully. We’ll get back to you soon.",
        "success"
      );
      setFormData({ name: "", email: "", message: "" });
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
    <section className="bg-gray-100 py-16 px-4 md:px-8">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded shadow">
        <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-4 text-center">
          Contact Us
        </h2>
        <p className="text-gray-600 text-center mb-8">
          Have questions, feedback, or need help? Reach out to us — we’re here for you!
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
            <label className="block mb-1 font-medium">Message</label>
            <textarea
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full border px-4 py-2 rounded focus:outline-none focus:ring focus:ring-red-200"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactUs;
