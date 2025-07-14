import React from "react";

const TermsAndConditions = () => {
  return (
    <section className="bg-gray-50 py-16 px-4 md:px-8">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded shadow">
        <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-6 text-center">
          Terms &amp; Conditions
        </h2>

        <p className="text-gray-700 mb-4">
          Welcome to <strong>BondMate</strong>. By accessing and using our website, you agree to comply with and be bound by the following terms and conditions.
        </p>

        <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">1. Eligibility</h3>
        <p className="text-gray-700 mb-4">
          You must be at least 18 years old to use BondMate. By using this site, you represent that you meet this requirement.
        </p>

        <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">2. User Accounts</h3>
        <p className="text-gray-700 mb-4">
          You are responsible for maintaining the confidentiality of your account information and for all activities that occur under your account.
        </p>

        <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">3. Acceptable Use</h3>
        <p className="text-gray-700 mb-4">
          You agree to use BondMate only for lawful purposes. You must not use our site to:
          <ul className="list-disc pl-6">
            <li>Post false or misleading information</li>
            <li>Harass, abuse, or harm others</li>
            <li>Upload viruses or malicious code</li>
          </ul>
        </p>

        <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">4. Termination</h3>
        <p className="text-gray-700 mb-4">
          We reserve the right to suspend or terminate your account if you violate these Terms and Conditions.
        </p>

        <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">5. Privacy</h3>
        <p className="text-gray-700 mb-4">
          Your use of BondMate is also governed by our <a href="/privacy-policy" className="text-red-600 underline">Privacy Policy</a>.
        </p>

        <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">6. Limitation of Liability</h3>
        <p className="text-gray-700 mb-4">
          BondMate is not responsible for any damages resulting from your use of the site. Users are solely responsible for their interactions with other members.
        </p>

        <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">7. Changes to Terms</h3>
        <p className="text-gray-700 mb-4">
          We may update these Terms and Conditions from time to time. Continued use of BondMate means you accept the revised terms.
        </p>

        <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">8. Contact</h3>
        <p className="text-gray-700 mb-4">
          If you have any questions about these Terms and Conditions, please <a href="/contact" className="text-red-600 underline">contact us</a>.
        </p>

        <p className="text-gray-500 text-sm mt-8 text-center">
          Last updated: July 2025
        </p>
      </div>
    </section>
  );
};

export default TermsAndConditions;
