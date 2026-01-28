
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle,
  Star,
  Users,
  Briefcase,
  Globe2,
  ChevronLeft,
  ChevronRight,
  Quote
} from 'lucide-react';
import { INDUSTRIES, SERVICES, COUNTRIES, TESTIMONIALS, HERO_SLIDER_IMAGES } from '../constants';

const Home: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDER_IMAGES.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.95
    })
  };

  const paginate = useCallback((newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) nextIndex = TESTIMONIALS.length - 1;
      if (nextIndex >= TESTIMONIALS.length) nextIndex = 0;
      return nextIndex;
    });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      paginate(1);
    }, 7000);
    return () => clearInterval(timer);
  }, [paginate]);

  return (
    <div className="flex flex-col w-full bg-slate-50 dark:bg-slate-950 transition-colors duration-500">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-slate-50 dark:bg-slate-950">
        <div className="absolute top-0 right-0 w-full h-full opacity-20 dark:opacity-40 pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-indigo-500/20 blur-[80px] rounded-full" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-teal-500/10 blur-[60px] rounded-full" />
        </div>

        <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-6 py-2 rounded-full text-xs font-bold tracking-wide uppercase mb-8 border border-indigo-100 dark:border-indigo-800">
              <Globe2 size={14} />
              <span>Leading Overseas Consultant in West Bengal</span>
            </motion.div>

            <motion.h1 variants={itemVariants} className="text-5xl lg:text-7xl font-extrabold text-slate-900 dark:text-white leading-[1.05] tracking-tight mb-8">
              Bridge to Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-indigo-500 to-teal-400 dark:from-indigo-400 dark:via-indigo-300 dark:to-teal-300">Global Future</span>
            </motion.h1>

            <motion.p variants={itemVariants} className="text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-lg leading-relaxed font-medium">
              Unlock prestigious job opportunities across the Gulf. We handle the complexity, you embrace the success.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-5">
              <Link to="/jobs" className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded-full text-lg font-bold transition-all shadow-xl hover:shadow-2xl hover:translate-y-[-2px] flex items-center group">
                Browse Global Jobs
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-16 border-t border-slate-200 dark:border-slate-800/60 pt-8 grid grid-cols-3 gap-6 md:gap-12">
              <div className="flex flex-col">
                <span className="text-4xl font-black text-indigo-600 dark:text-indigo-400">10+</span>
                <span className="text-xs text-slate-500 uppercase tracking-widest font-bold mt-2">Years Exp.</span>
              </div>
              <div className="flex flex-col">
                <span className="text-4xl font-black text-indigo-600 dark:text-indigo-400">5k+</span>
                <span className="text-xs text-slate-500 uppercase tracking-widest font-bold mt-2">Placements</span>
              </div>
              <div className="flex flex-col">
                <span className="text-4xl font-black text-indigo-600 dark:text-indigo-400">98%</span>
                <span className="text-xs text-slate-500 uppercase tracking-widest font-bold mt-2">Success Rate</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-[8px] border-white dark:border-slate-800 transform will-change-transform aspect-[4/5]">
              <AnimatePresence initial={false}>
                <motion.img
                  key={heroIndex}
                  src={HERO_SLIDER_IMAGES[heroIndex]}
                  alt="Hero Slider"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 1.2,
                    ease: "easeInOut"
                  }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 glass p-6 rounded-3xl border border-white/20 dark:border-slate-700/50">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-500 flex items-center justify-center text-white shadow-lg">
                    <Star fill="currentColor" size={28} />
                  </div>
                  <div>
                    <p className="text-slate-900 dark:text-white font-bold text-lg">Premier Partner</p>
                    <p className="text-slate-600 dark:text-slate-300 text-sm">ISO Certified Recruitment Agency</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Element */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -left-10 bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-700 hidden lg:block"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                  <CheckCircle size={24} />
                </div>
                <div>
                  <p className="font-bold dark:text-white text-sm">Real Vacancies</p>
                  <p className="text-slate-500 text-xs">Updated Daily</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
        <div className="container mx-auto px-6">
          <p className="text-center text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.3em] mb-12">Deployment Regions</p>
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20">
            {COUNTRIES.map((country) => (
              <div key={country.name} className="flex items-center space-x-3 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all cursor-default group transform hover:-translate-y-1">
                <span className="text-4xl filter drop-shadow-sm">{country.flag}</span>
                <span className="text-lg font-bold text-slate-600 dark:text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{country.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Grid (Sectors of Excellence) */}
      <section className="py-24 bg-slate-50 dark:bg-slate-950">
        <div className="container mx-auto px-6 text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6 dark:text-white"
          >
            Sectors of Excellence
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg"
          >
            We curate talent across specialized fields, ensuring a perfect fit for complex industrial and service requirements.
          </motion.p>
        </div>
        <div className="container mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {INDUSTRIES.map((industry, idx) => (
            <motion.div
              key={industry.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{
                y: -8,
                scale: 1.02,
                transition: { type: "spring", stiffness: 400, damping: 25 }
              }}
              className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:border-indigo-100 dark:hover:border-indigo-900/50 transition-all duration-300 group overflow-hidden relative"
            >
              <div className={`w-20 h-20 rounded-3xl flex items-center justify-center mb-8 mx-auto transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 ${industry.color}`}>
                <div className="transform transition-transform duration-500 group-hover:scale-110">
                  {industry.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white text-center group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{industry.title}</h3>
              <div className="mt-4 flex justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                <span className="text-xs font-bold text-indigo-500">Explore Roles →</span>
              </div>
              <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-indigo-500/5 rounded-full blur-xl group-hover:bg-indigo-500/15 transition-colors" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-white dark:bg-slate-900/20">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 dark:text-white leading-tight">Elite Recruitment <br />Infrastructure</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">
              Our process is designed for precision. We bridge the distance with technology and human expertise.
            </p>
            <div className="space-y-6 mb-12">
              {[
                { label: 'Technical Trade Testing', desc: 'On-site skill evaluation centers.' },
                { label: 'Document Attestation', desc: 'Seamless legal and medical clearance.' },
                { label: 'Ethical Standards', desc: 'Transparent fees and worker welfare.' }
              ].map((item) => (
                <div key={item.label} className="flex items-start space-x-4 group">
                  <div className="mt-1 w-7 h-7 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400 flex-shrink-0 group-hover:scale-110 transition-transform">
                    <CheckCircle size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg dark:text-white">{item.label}</h4>
                    <p className="text-slate-500 dark:text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/services" className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded-full font-bold inline-flex items-center hover:bg-indigo-600 dark:hover:bg-indigo-400 hover:text-white transition-all">
              Our Full Service Range <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-8">
            {SERVICES.slice(0, 4).map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-slate-50 dark:bg-slate-800/50 p-10 rounded-[2.5rem] border border-slate-100 dark:border-slate-700/50 hover:border-indigo-200 dark:hover:border-indigo-800 transition-all shadow-sm"
              >
                <div className="text-indigo-600 dark:text-indigo-400 mb-6 bg-white dark:bg-slate-900 w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 dark:text-white">{service.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-sm">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Slider */}
      <section className="py-24 bg-slate-900 dark:bg-slate-950 text-white overflow-hidden relative">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <motion.h2
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-6"
            >
              Voices of Success
            </motion.h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">Real journeys from West Bengal to the World.</p>
          </div>

          <div className="relative h-[500px] md:h-[450px] flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 200, damping: 25 },
                  opacity: { duration: 0.4 }
                }}
                className="absolute w-full max-w-4xl"
              >
                <div className="bg-slate-800/50 backdrop-blur-xl p-10 md:p-16 rounded-[4rem] border border-slate-700/50 relative shadow-2xl overflow-hidden">
                  <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
                    <Quote size={200} />
                  </div>

                  <div className="flex flex-col md:flex-row items-center gap-10 md:gap-14 relative z-10">
                    <div className="relative flex-shrink-0 group">
                      <div className="w-32 h-32 md:w-44 md:h-44 rounded-[3rem] overflow-hidden border-4 border-slate-700 shadow-2xl group-hover:scale-105 transition-transform duration-500">
                        <img
                          src={TESTIMONIALS[currentIndex].image}
                          alt={TESTIMONIALS[currentIndex].name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="absolute -bottom-3 -right-3 bg-indigo-600 p-4 rounded-2xl shadow-xl animate-bounce-slow">
                        <Quote size={24} className="text-white" />
                      </div>
                    </div>

                    <div className="flex-grow text-center md:text-left">
                      <div className="flex justify-center md:justify-start gap-1 mb-6">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} size={20} fill="#FACC15" className="text-yellow-400" />
                        ))}
                      </div>
                      <p className="text-xl md:text-2xl leading-relaxed text-slate-200 mb-10 italic font-medium">
                        "{TESTIMONIALS[currentIndex].content}"
                      </p>
                      <div className="border-t border-slate-700/50 pt-8">
                        <p className="font-bold text-3xl text-white mb-2">
                          {TESTIMONIALS[currentIndex].name}
                        </p>
                        <p className="text-indigo-400 font-bold tracking-widest uppercase text-xs flex items-center justify-center md:justify-start gap-3">
                          <span className="w-10 h-px bg-indigo-500/30 hidden md:block" />
                          {TESTIMONIALS[currentIndex].role}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Controls */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-20 px-4">
              <button
                onClick={() => paginate(-1)}
                className="w-16 h-16 rounded-full bg-slate-800/80 backdrop-blur-xl border border-slate-700 flex items-center justify-center text-white hover:bg-indigo-600 transition-all pointer-events-auto shadow-2xl group active:scale-90"
              >
                <ChevronLeft size={32} />
              </button>
              <button
                onClick={() => paginate(1)}
                className="w-16 h-16 rounded-full bg-slate-800/80 backdrop-blur-xl border border-slate-700 flex items-center justify-center text-white hover:bg-indigo-600 transition-all pointer-events-auto shadow-2xl group active:scale-90"
              >
                <ChevronRight size={32} />
              </button>
            </div>
          </div>

          <div className="flex justify-center gap-4 mt-16">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1);
                  setCurrentIndex(idx);
                }}
                className={`h-1.5 rounded-full transition-all duration-500 ${currentIndex === idx ? 'w-16 bg-indigo-500' : 'w-4 bg-slate-800 hover:bg-slate-700'
                  }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-32 bg-slate-50 dark:bg-slate-950">
        <div className="container mx-auto px-6">
          <div className="bg-indigo-600 dark:bg-indigo-900 rounded-[4rem] p-12 lg:p-24 text-center relative overflow-hidden shadow-3xl">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-indigo-800 opacity-50" />
            <div className="absolute -top-20 -left-20 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />

            <h2 className="text-4xl lg:text-6xl font-bold text-white mb-10 relative z-10 leading-tight">Your Destination <br />Awaits.</h2>
            <p className="text-indigo-100 text-xl mb-14 max-w-2xl mx-auto relative z-10">
              Join the ranks of thousands of successful professionals who found their career growth through Altareeq.
            </p>
            <div className="flex flex-wrap justify-center gap-8 relative z-10">
              <Link to="/apply" className="bg-white text-indigo-700 px-12 py-6 rounded-3xl text-xl font-bold hover:shadow-2xl transition-all transform hover:-translate-y-1 active:scale-95">
                Apply for Jobs
              </Link>
              <Link to="/contact" className="bg-indigo-500/30 backdrop-blur-xl border border-indigo-400/30 text-white px-12 py-6 rounded-3xl text-xl font-bold hover:bg-indigo-500/50 transition-all">
                Speak with Experts
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
