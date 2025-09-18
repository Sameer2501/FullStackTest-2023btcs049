import React from 'react';

const Pricing = () => {
  const plans = [
    {
      name: "Basic",
      price: "$19/mo",
      features: ["Feature One", "Feature Two", "Feature Three"],
      bgColor: "bg-white",
      textColor: "text-gray-900",
    },
    {
      name: "Standard",
      price: "$49/mo",
      features: ["Feature One", "Feature Two", "Feature Three", "Feature Four"],
      bgColor: "bg-violet-600",
      textColor: "text-white",
      popular: true,
    },
    {
      name: "Premium",
      price: "$99/mo",
      features: ["Feature One", "Feature Two", "Feature Three", "Feature Four", "Feature Five"],
      bgColor: "bg-white",
      textColor: "text-gray-900",
    },
  ];

  return (
    <section className="py-20 bg-gray-100" id="pricing">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Pricing Plans</h2>
        <p className="text-gray-600 mb-12">Choose a plan that fits your needs</p>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative ${plan.bgColor} ${plan.textColor} p-8 rounded-xl shadow-lg transform transition duration-300 hover:scale-105`}
            >
              {plan.popular && (
                <span className="absolute top-0 right-0 bg-yellow-400 text-gray-900 px-3 py-1 rounded-bl-lg font-semibold text-sm">
                  Popular
                </span>
              )}
              <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
              <p className="text-3xl font-extrabold mb-6">{plan.price}</p>
              <ul className="mb-6 space-y-2">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center">
                    <svg
                      className="w-5 h-5 text-green-500 mr-2 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 rounded-lg font-semibold ${plan.popular ? "bg-white text-violet-600 hover:bg-gray-100" : "bg-violet-600 text-white hover:bg-violet-700"}`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
