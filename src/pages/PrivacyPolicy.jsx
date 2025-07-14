import React from "react";

const PrivacyPolicy = () => {
  return (
    <section className="bg-gray-50 py-16 px-4 md:px-8">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded shadow">
        <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-6 text-center">
          Privacy Policy
        </h2>
        <p className="text-gray-700 mb-4">
          At <strong>BondMate</strong>, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, and protect your information when you use our website.
        </p>

        <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">1. Information We Collect</h3>
        <p className="text-gray-700 mb-4">
          We collect personal information you provide when registering, creating a biodata, or contacting us — such as your name, email address, and biodata details.
        </p>

        <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">2. How We Use Your Information</h3>
        <p className="text-gray-700 mb-4">
          We use your information to:
          <ul className="list-disc pl-6">
            <li>Provide and manage your account</li>
            <li>Match you with potential partners</li>
            <li>Respond to your queries and provide support</li>
            <li>Improve our services</li>
          </ul>
        </p>

        <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">3. How We Protect Your Information</h3>
        <p className="text-gray-700 mb-4">
          We use industry-standard security measures to protect your data. However, no online service is 100% secure — please keep your login details safe.
        </p>

        <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">4. Sharing Your Information</h3>
        <p className="text-gray-700 mb-4">
          We do not sell or share your personal information with third parties except to provide our services or when required by law.
        </p>

        <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">5. Your Rights</h3>
        <p className="text-gray-700 mb-4">
          You can update or delete your personal information at any time by accessing your dashboard or contacting us.
        </p>

        <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">6. Changes to This Policy</h3>
        <p className="text-gray-700 mb-4">
          We may update this Privacy Policy from time to time. We will notify you of any significant changes by posting a notice on our website.
        </p>

        <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">7. Contact Us</h3>
        <p className="text-gray-700 mb-4">
          If you have any questions about this Privacy Policy, please <a href="/contact" className="text-red-600 underline">contact us</a>.
        </p>

        <p className="text-gray-500 text-sm mt-8 text-center">
          Last updated: July 2025
        </p>
      </div>
    </section>
  );
};

export default PrivacyPolicy;
