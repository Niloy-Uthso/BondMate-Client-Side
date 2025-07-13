import React from "react";

const HowItWorks = () => {
  const steps = [
    {
      title: "1. Create Your Profile",
      description: "Register for free and create your biodata with personal details, photos, and preferences.",
      icon: "📝",
    },
    {
      title: "2. Browse & Connect",
      description: "Search and filter biodatas that match your criteria. Shortlist your favorites.",
      icon: "🔍",
    },
    {
      title: "3. Request Contact",
      description: "Send a secure contact request. After approval and payment, you can view contact info.",
      icon: "📞",
    },
    {
      title: "4. Find Your Partner",
      description: "Chat, meet, and finalize your life partner with full trust and support from BondMate.",
      icon: "💍",
    },
  ];

  return (
    <section className="py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-center mb-8 text-red-600">How BondMate Works</h2>
        <p className="text-gray-600 mb-10 max-w-3xl mx-auto">
          Finding your perfect match has never been this easy. Just follow these simple steps and let BondMate take care of the rest.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="p-6 border rounded-lg shadow hover:shadow-lg transition">
              <div className="text-5xl mb-4">{step.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
