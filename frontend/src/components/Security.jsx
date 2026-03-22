import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Fingerprint, CheckCircle2 } from 'lucide-react';

const features = [
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: "Verified Employers",
    description: "Every company on our platform undergoes a rigorous manual verification process to ensure authenticity."
  },
  {
    icon: <Lock className="w-6 h-6" />,
    title: "End-to-End Encryption",
    description: "Your personal data and resume are encrypted at rest and in transit using military-grade standards."
  },
  {
    icon: <Fingerprint className="w-6 h-6" />,
    title: "2FA Login",
    description: "Secure your account with multi-factor authentication for an extra layer of protection."
  },
  {
    icon: <CheckCircle2 className="w-6 h-6" />,
    title: "Privacy First",
    description: "You control who sees your profile. Keep your job search completely confidential from your current employer."
  }
];

const Security = () => {
  return (
    <section className="py-24 bg-dark-900 text-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-600/20 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            Your security is our <span className="text-brand-400">top priority</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-dark-100/70 text-lg"
          >
            We take trust seriously. Our platform is built from the ground up to protect your data, privacy, and career progression.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 + 0.2 }}
              className="bg-dark-800/50 border border-dark-800 p-8 rounded-2xl hover:bg-dark-800 transition-colors"
            >
              <div className="w-12 h-12 bg-dark-900 rounded-xl flex items-center justify-center text-brand-400 mb-6 shadow-inner border border-dark-800">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-dark-100/60 leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Security;
