
import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES } from '../constants';
import { CheckCircle2 } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6 mb-20 text-center">
        <h1 className="text-5xl font-extrabold mb-6 dark:text-white">Our Expertise</h1>
        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
          We provide a holistic approach to recruitment, ensuring both employers and candidates find their perfect match.
        </p>
      </div>

      <section className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group bg-white dark:bg-slate-800 p-10 rounded-[2rem] border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-500"
          >
            <div className="w-16 h-16 bg-indigo-50 dark:bg-slate-700/50 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-8 group-hover:scale-110 transition-transform duration-300">
              {service.icon}
            </div>
            <h3 className="text-2xl font-bold mb-4 dark:text-white">{service.title}</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              {service.description}
            </p>
            <ul className="space-y-3">
              {[1, 2, 3].map((_, i) => (
                <li key={i} className="flex items-center space-x-2 text-sm text-slate-500 dark:text-slate-500">
                  <CheckCircle2 size={16} className="text-indigo-500" />
                  <span>Verified performance metrics</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </section>

      {/* Process Section */}
      <section className="bg-indigo-600 py-24 mt-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Our Recruitment Process</h2>
            <p className="text-indigo-100">A structured path from application to deployment.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { step: '01', title: 'Sourcing', desc: 'We utilize our vast network to find candidates.' },
              { step: '02', title: 'Screening', desc: 'Intensive interviews and skill trade tests.' },
              { step: '03', title: 'Visa Processing', desc: 'Expert handling of all legal paperwork.' },
              { step: '04', title: 'Deployment', desc: 'Final orientation and travel coordination.' }
            ].map((p) => (
              <div key={p.step} className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl text-white">
                <span className="text-4xl font-black opacity-30 block mb-4">{p.step}</span>
                <h3 className="text-xl font-bold mb-4">{p.title}</h3>
                <p className="text-indigo-100 text-sm">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="container mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-8 dark:text-white">Why Choose Altareeq?</h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg mb-8 leading-relaxed">
              In a crowded market, reliability is our currency. We don't just process visas; we build careers and support businesses with unwavering commitment.
            </p>
            <div className="space-y-6">
              {[
                { title: "No Hidden Costs", desc: "Transparent fee structure with zero surprise charges for candidates." },
                { title: "Speed & Efficiency", desc: "Streamlined processing that gets workers deployed 30% faster." },
                { title: "Post-Deployment Support", desc: "We remain in touch with candidates even after they land abroad." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-slate-800 flex items-center justify-center text-indigo-600 flex-shrink-0">
                    <span className="font-bold text-xl">{i + 1}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-xl dark:text-white">{item.title}</h4>
                    <p className="text-slate-500 dark:text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-slate-100 dark:bg-slate-900 rounded-[3rem] p-8 lg:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl" />
            <div className="relative z-10 grid gap-6">
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex items-center gap-4">
                <div className="text-green-500 font-bold text-2xl">98%</div>
                <div className="text-slate-600 dark:text-slate-300 font-medium">Visa Success Rate</div>
              </div>
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex items-center gap-4">
                <div className="text-blue-500 font-bold text-2xl">5000+</div>
                <div className="text-slate-600 dark:text-slate-300 font-medium">Happy Candidates</div>
              </div>
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex items-center gap-4">
                <div className="text-purple-500 font-bold text-2xl">24/7</div>
                <div className="text-slate-600 dark:text-slate-300 font-medium">Candidate Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
