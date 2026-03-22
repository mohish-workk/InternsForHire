import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const pricingPlans = [
  {
    name: "Basic",
    price: "$99",
    description: "Perfect for startups and small businesses hiring for a single role.",
    features: [
      "1 Active job posting",
      "Standard visibility",
      "Basic candidate filtering",
      "Email support",
      "30-day listing duration"
    ],
    popular: false,
    cta: "Get Started"
  },
  {
    name: "Pro",
    price: "$299",
    description: "Ideal for growing companies with multiple open positions.",
    features: [
      "5 Active job postings",
      "Highlighted listings",
      "Advanced candidate matching",
      "Priority 24/7 support",
      "60-day listing duration",
      "Company profile page"
    ],
    popular: true,
    cta: "Start Free Trial"
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large organizations with continuous hiring needs.",
    features: [
      "Unlimited job postings",
      "Premium placement on homepage",
      "Dedicated account manager",
      "Custom ATS integration",
      "Resume database access",
      "Employer branding suite"
    ],
    popular: false,
    cta: "Contact Sales"
  }
];

const Pricing = () => {
  return (
    <section className="py-24 bg-dark-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-brand-100 text-brand-700 font-semibold text-sm mb-4"
          >
            For Employers
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-dark-900 mb-6"
          >
            Simple, transparent pricing
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-dark-800/70 text-lg"
          >
            Choose the plan that best fits your hiring needs. No hidden fees.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 + 0.3 }}
              className={`relative bg-white rounded-3xl p-8 border ${plan.popular ? 'border-brand-500 shadow-2xl shadow-brand-500/10' : 'border-dark-100 shadow-lg shadow-dark-900/5'} flex flex-col`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-brand-500 text-white px-4 py-1 rounded-full text-sm font-bold tracking-wide shadow-md">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-dark-900 mb-2">{plan.name}</h3>
                <p className="text-dark-800/60 text-sm h-10">{plan.description}</p>
              </div>

              <div className="mb-8 flex items-baseline gap-1">
                <span className="text-5xl font-extrabold text-dark-900">{plan.price}</span>
                {plan.price !== "Custom" && <span className="text-dark-800/50 font-medium">/month</span>}
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3 text-dark-800">
                    <Check className={`w-5 h-5 shrink-0 ${plan.popular ? 'text-brand-500' : 'text-brand-400'}`} />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 ${plan.popular ? 'bg-brand-600 text-white hover:bg-brand-700 shadow-lg shadow-brand-600/25' : 'bg-dark-50 text-dark-900 hover:bg-dark-100 border border-dark-100'}`}>
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
