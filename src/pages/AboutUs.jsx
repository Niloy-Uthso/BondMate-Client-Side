import React from "react";

const AboutUs = () => {
  return (
    <section className="bg-white py-16 px-4 md:px-8">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-4">
          About Us
        </h2>
        <p className="text-gray-700 text-lg mb-6">
          Welcome to <strong>BondMate</strong> — where meaningful connections turn into lifelong bonds.
        </p>
        <p className="text-gray-600 mb-4">
          At BondMate, we believe that finding your perfect life partner should be simple,
          secure, and sincere. Founded with the vision to help people discover love beyond
          boundaries, BondMate brings together modern technology and trusted matchmaking
          to create true success stories.
        </p>
        <p className="text-gray-600 mb-4">
          Whether you’re searching for someone who shares your faith, culture, or dreams for
          the future, our smart platform makes it easy to connect with genuine profiles.
          We value trust and privacy, and our advanced features ensure your journey is safe
          and respectful every step of the way.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3 text-left">
          <div className="bg-red-50 p-6 rounded shadow">
            <h3 className="text-xl font-semibold mb-2">Why BondMate?</h3>
            <ul className="list-disc list-inside text-gray-700">
              <li>Verified biodatas with real people</li>
              <li>Smart tools for meaningful matches</li>
              <li>Contact sharing & premium features</li>
              <li>True love success stories</li>
            </ul>
          </div>

          <div className="bg-red-50 p-6 rounded shadow">
            <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
            <p className="text-gray-700">
              To build bridges between hearts, families, and communities
              through trusted, meaningful matchmaking.
            </p>
          </div>

          <div className="bg-red-50 p-6 rounded shadow">
            <h3 className="text-xl font-semibold mb-2">Our Promise</h3>
            <p className="text-gray-700">
              Genuine connections. Secure experiences.
              And a platform where love always comes first.
            </p>
          </div>
        </div>

        <p className="mt-8 text-gray-700">
          Ready to start your journey?{" "}
          <a
            href="/register"
            className="text-red-600 font-semibold hover:underline"
          >
            Join BondMate now!
          </a>
        </p>
      </div>
    </section>
  );
};

export default AboutUs;

