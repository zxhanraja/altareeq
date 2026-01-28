
import React from 'react';
import { motion } from 'framer-motion';
// Added Globe2 to the imports from lucide-react
import { ShieldCheck, Target, Heart, Award, MapPin, Building2, Globe2, Quote } from 'lucide-react';

const About: React.FC = () => {
  const timeline = [
    { year: '2014', event: 'Founded in Kolkata with a vision to streamline overseas recruitment.' },
    { year: '2017', event: 'Established strong presence in Saudi Arabia & UAE markets.' },
    { year: '2020', event: 'Reached a milestone of 2,000+ successful deployments.' },
    { year: '2023', event: 'Expanded agent network across 7 Indian states.' },
    { year: '2026', event: 'Recognized as West Bengal\'s most trusted manpower consultant.' }
  ];

  return (
    <div className="pt-32 pb-24">
      {/* Intro */}
      <section className="container mx-auto px-6 mb-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-5xl font-extrabold mb-8 dark:text-white">Empowering Lives Through <span className="text-indigo-600">Global Opportunities</span></h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              Altareeq Overseas Employment Consultancy is a premier human resource and manpower recruitment firm based in the heart of Kolkata, West Bengal. With over a decade of hands-on experience, we bridge the gap between talented Indian workforce and leading global employers.
            </p>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              Our expansive network stretches across West Bengal, Bihar, Odisha, Jharkhand, Uttarakhand, Punjab, and Rajasthan, ensuring that we source the best talent from the diverse landscapes of India.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-indigo-50 dark:bg-slate-800 p-8 rounded-3xl mt-0 lg:mt-10">
              <Building2 className="text-indigo-600 mb-4" size={32} />
              <h3 className="text-xl font-bold mb-2 dark:text-white">10+ Years</h3>
              <p className="text-slate-500 text-sm">Of excellence in recruitment</p>
            </div>
            <div className="bg-slate-100 dark:bg-slate-800 p-8 rounded-3xl">
              <MapPin className="text-teal-600 mb-4" size={32} />
              <h3 className="text-xl font-bold mb-2 dark:text-white">7+ States</h3>
              <p className="text-slate-500 text-sm">Expansive sourcing network</p>
            </div>
          </div>
        </div>
      </section>

      {/* CEO Message */}
      <section className="bg-white dark:bg-slate-800/50 py-20 mb-24 border-y border-slate-100 dark:border-slate-800">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
            <div className="w-48 h-48 flex-shrink-0 bg-indigo-100 dark:bg-slate-700 rounded-full overflow-hidden border-4 border-white dark:border-slate-600 shadow-xl">
              <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80" alt="CEO" className="w-full h-full object-cover" />
            </div>
            <div className="flex-grow text-center md:text-left">
              <div className="mb-6">
                <Quote className="text-indigo-600 dark:text-indigo-400 opacity-20 mx-auto md:mx-0" size={48} />
              </div>
              <h3 className="text-2xl font-bold mb-4 dark:text-white">A Message from our CEO</h3>
              <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed italic mb-6">
                "At Altareeq, we believe that migration is not just about changing locations; it's about transforming lives. For over a decade, we have dedicated ourselves to being the ethical bridge between ambition and opportunity. Our commitment is simple: we treat every candidate's dream as our own responsibility."
              </p>
              <div>
                <p className="font-bold text-slate-900 dark:text-white text-xl">Mr. Arshad Khan</p>
                <p className="text-indigo-600 dark:text-indigo-400 font-medium">Founder & Managing Director</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-slate-50 dark:bg-slate-900 py-24 mb-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 dark:text-white">Our Core Values</h2>
            <p className="text-slate-600 dark:text-slate-400">The pillars that sustain our commitment to quality and ethics.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Integrity', desc: 'We operate with complete transparency and ethical standards in every placement.', icon: <ShieldCheck size={40} className="text-indigo-600" /> },
              { title: 'Excellence', desc: 'We don\'t just fill positions; we ensure every candidate is perfectly matched for the role.', icon: <Award size={40} className="text-indigo-600" /> },
              { title: 'Empathy', desc: 'We understand the dreams of our candidates and treat every application with care.', icon: <Heart size={40} className="text-indigo-600" /> }
            ].map((value) => (
              <div key={value.title} className="bg-white dark:bg-slate-800 p-10 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm text-center">
                <div className="flex justify-center mb-6">{value.icon}</div>
                <h3 className="text-2xl font-bold mb-4 dark:text-white">{value.title}</h3>
                <p className="text-slate-600 dark:text-slate-400">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="container mx-auto px-6 mb-24">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold mb-4 dark:text-white">Our Journey</h2>
          <p className="text-slate-600 dark:text-slate-400">A decade of growth and trust-building.</p>
        </div>

        <div className="max-w-4xl mx-auto relative border-l-2 border-indigo-100 dark:border-slate-800 pl-10 space-y-16">
          {timeline.map((item, idx) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <div className="absolute -left-[51px] top-0 w-5 h-5 bg-indigo-600 rounded-full border-4 border-white dark:border-slate-900" />
              <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                <span className="text-2xl font-black text-indigo-600 mb-2 block">{item.year}</span>
                <p className="text-lg text-slate-700 dark:text-slate-300 font-medium leading-relaxed">{item.event}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Mission Vision */}
      <section className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 p-12 rounded-[2.5rem] text-white">
            <Target className="mb-6" size={48} />
            <h3 className="text-3xl font-bold mb-6">Our Mission</h3>
            <p className="text-indigo-100 text-lg leading-relaxed">
              To empower the Indian workforce by providing ethical and high-value overseas employment opportunities, ensuring a brighter future for families through professional growth.
            </p>
          </div>
          <div className="bg-slate-900 p-12 rounded-[2.5rem] text-white">
            <Globe2 className="mb-6 text-indigo-400" size={48} />
            <h3 className="text-3xl font-bold mb-6">Our Vision</h3>
            <p className="text-slate-400 text-lg leading-relaxed">
              To become the global benchmark for manpower consultancy by fostering a culture of trust, transparency, and technical excellence in the recruitment industry.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
