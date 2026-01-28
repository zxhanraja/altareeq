
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Phone, Mail, MapPin, Upload, CheckCircle, ChevronRight, ChevronLeft } from 'lucide-react';

const Apply: React.FC = () => {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    category: '',
    experience: '',
    country: '',
    cv: null as File | null
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="pt-40 pb-24 container mx-auto px-6 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-xl mx-auto bg-white dark:bg-slate-800 p-12 rounded-[3rem] shadow-2xl"
        >
          <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mx-auto mb-8">
            <CheckCircle size={48} />
          </div>
          <h1 className="text-3xl font-bold mb-4 dark:text-white">Application Received!</h1>
          <p className="text-slate-600 dark:text-slate-400 mb-10 leading-relaxed">
            Thank you, {formData.fullName.split(' ')[0]}. Your application has been successfully submitted. Our team will review your CV and contact you shortly.
          </p>
          <button
            onClick={() => window.location.href = '#/'}
            className="bg-indigo-600 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:bg-indigo-700 transition-colors"
          >
            Back to Home
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-slate-50 dark:bg-slate-900 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-extrabold mb-4 dark:text-white">Start Your Journey</h1>
            <p className="text-slate-600 dark:text-slate-400">Fill out the form below to apply for overseas opportunities.</p>
          </div>

          <div className="mb-12 flex justify-between items-center relative px-2 sm:px-0">
            <div className="absolute top-1/2 left-2 right-2 sm:left-0 sm:right-0 h-0.5 bg-slate-200 dark:bg-slate-800 -z-10" />
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-bold text-base sm:text-lg transition-all ${step >= s ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                  }`}
              >
                {step > s ? <CheckCircle size={18} className="sm:w-5 sm:h-5" /> : s}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 p-8 lg:p-12 rounded-[3rem] shadow-xl border border-slate-100 dark:border-slate-700">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h2 className="text-2xl font-bold mb-8 dark:text-white">Personal Information</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                          type="text"
                          required
                          placeholder="John Doe"
                          className="w-full pl-12 pr-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border-none outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          className="w-full pl-12 pr-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border-none outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                          type="email"
                          required
                          placeholder="your@email.com"
                          className="w-full pl-12 pr-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border-none outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="pt-6">
                    <button
                      type="button"
                      onClick={nextStep}
                      className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-colors shadow-lg"
                    >
                      Next Step <ChevronRight size={20} />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h2 className="text-2xl font-bold mb-8 dark:text-white">Job Preferences</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Trade / Category</label>
                      <select
                        className="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border-none outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white appearance-none"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      >
                        <option value="">Select a category</option>
                        <option value="electrician">Electrician</option>
                        <option value="plumber">Plumber</option>
                        <option value="hvac">AC Technician</option>
                        <option value="mason">Mason</option>
                        <option value="helper">Helper</option>
                        <option value="hotel">Hotel Staff</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Years of Experience</label>
                      <input
                        type="number"
                        placeholder="e.g. 5"
                        className="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border-none outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white"
                        value={formData.experience}
                        onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Preferred Country</label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <select
                          className="w-full pl-12 pr-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border-none outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white appearance-none"
                          value={formData.country}
                          onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                        >
                          <option value="">Select a country</option>
                          <option value="saudi">Saudi Arabia</option>
                          <option value="uae">UAE</option>
                          <option value="qatar">Qatar</option>
                          <option value="oman">Oman</option>
                          <option value="kuwait">Kuwait</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4 pt-6">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="flex-1 bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 py-5 rounded-2xl font-bold flex items-center justify-center gap-2"
                    >
                      <ChevronLeft size={20} /> Previous
                    </button>
                    <button
                      type="button"
                      onClick={nextStep}
                      className="flex-[2] bg-indigo-600 text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-colors shadow-lg"
                    >
                      Next Step <ChevronRight size={20} />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h2 className="text-2xl font-bold mb-8 dark:text-white">Upload Your CV</h2>
                  <div className="space-y-2">
                    <p className="text-slate-500 text-sm mb-4">Please upload your resume in PDF format (Max 5MB).</p>
                    <div className="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-[2rem] p-12 text-center bg-slate-50 dark:bg-slate-900 transition-all hover:border-indigo-400">
                      <input
                        type="file"
                        id="cv-upload"
                        className="hidden"
                        accept=".pdf"
                        onChange={(e) => setFormData({ ...formData, cv: e.target.files?.[0] || null })}
                      />
                      <label htmlFor="cv-upload" className="cursor-pointer">
                        <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center text-indigo-600 mx-auto mb-4 shadow-sm">
                          <Upload size={28} />
                        </div>
                        <span className="block font-bold text-slate-700 dark:text-slate-300">
                          {formData.cv ? formData.cv.name : "Click to browse or drag your PDF here"}
                        </span>
                      </label>
                    </div>
                  </div>
                  <div className="flex gap-4 pt-6">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="flex-1 bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 py-5 rounded-2xl font-bold flex items-center justify-center gap-2"
                    >
                      <ChevronLeft size={20} /> Previous
                    </button>
                    <button
                      type="submit"
                      className="flex-[2] bg-indigo-600 text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-colors shadow-lg"
                    >
                      Submit Application <CheckCircle size={20} />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Apply;
