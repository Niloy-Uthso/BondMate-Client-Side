import React, { useState } from "react";

const Faq = () => {
  const faqs = [
    {
      question: "How does BondMate work?",
      answer:
        "BondMate connects individuals looking for genuine life partners. Create your biodata, browse matches, and communicate securely."
    },
    {
      question: "Is BondMate free to use?",
      answer:
        "BondMate offers free basic features. For advanced contact options, we have premium plans available."
    },
    {
      question: "How do I upgrade to premium?",
      answer:
        "You can upgrade anytime through your dashboard. We use secure payment gateways for your safety."
    },
    {
      question: "How is my information protected?",
      answer:
        "We take privacy seriously. Your contact details are only shared with verified matches, and we use secure encryption."
    },
    {
      question: "Can I delete my biodata?",
      answer:
        "Yes! You can delete or edit your biodata anytime from your dashboard."
    },
    {
      question: "How do I contact support?",
      answer:
        "You can reach us anytime via the Contact Us page or our Help Center link in the footer."
    }
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-16 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-red-600 mb-10">
          Frequently Asked Questions
        </h2>

        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border-b py-4 cursor-pointer"
            onClick={() => toggleFAQ(index)}
          >
            <h3 className="flex justify-between items-center text-lg font-medium text-gray-800">
              {faq.question}
              <span className="ml-4 text-red-600">
                {activeIndex === index ? "-" : "+"}
              </span>
            </h3>
            {activeIndex === index && (
              <p className="mt-2 text-gray-700">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Faq;
