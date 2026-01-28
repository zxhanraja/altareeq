
import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6 mb-16 text-center">
        <h1 className="text-5xl font-extrabold mb-6 dark:text-white">Get In Touch</h1>
        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Have questions about overseas jobs? Our experts are here to help you.
        </p>
      </div>

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        <div className="space-y-8">
          <div className="bg-white dark:bg-slate-800 p-8 sm:p-10 rounded-[2.5rem] border border-slate-100 dark:border-slate-700 shadow-sm space-y-8">
            <h2 className="text-2xl font-bold dark:text-white">Contact Information</h2>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-slate-700 flex items-center justify-center text-indigo-600 flex-shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <p className="font-bold text-slate-800 dark:text-slate-200">Our Office</p>
                <p className="text-slate-500">{CONTACT_INFO.address}</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-teal-50 dark:bg-slate-700 flex items-center justify-center text-teal-600 flex-shrink-0">
                <Phone size={24} />
              </div>
              <div>
                <p className="font-bold text-slate-800 dark:text-slate-200">Phone Numbers</p>
                {CONTACT_INFO.phone.map(p => <p key={p} className="text-slate-500">{p}</p>)}
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-slate-700 flex items-center justify-center text-rose-600 flex-shrink-0">
                <Mail size={24} />
              </div>
              <div>
                <p className="font-bold text-slate-800 dark:text-slate-200">Emails</p>
                {CONTACT_INFO.email.map(e => <p key={e} className="text-slate-500">{e}</p>)}
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-slate-700 flex items-center justify-center text-amber-600 flex-shrink-0">
                <Clock size={24} />
              </div>
              <div>
                <p className="font-bold text-slate-800 dark:text-slate-200">Office Hours</p>
                <p className="text-slate-500">{CONTACT_INFO.hours}</p>
              </div>
            </div>
          </div>

          <div className="bg-indigo-600 p-10 rounded-[2.5rem] text-white flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-2">WhatsApp Quick Chat</h3>
              <p className="text-indigo-100 mb-6">Chat with us directly for instant queries.</p>
              <a
                href="https://wa.me/919903956891"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-2 bg-white text-indigo-600 px-6 py-3 rounded-full font-bold hover:scale-105 transition-transform"
              >
                <MessageCircle size={20} />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <form className="bg-slate-50 dark:bg-slate-800 p-10 lg:p-12 rounded-[2.5rem] space-y-6">
          <h2 className="text-3xl font-bold dark:text-white mb-8">Send an Inquiry</h2>
          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input type="text" placeholder="Full Name" className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-slate-900 border-none outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white" />
              <input type="email" placeholder="Email Address" className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-slate-900 border-none outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white" />
            </div>
            <input type="tel" placeholder="Phone Number" className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-slate-900 border-none outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white" />
            <select className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-slate-900 border-none outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white appearance-none">
              <option>General Inquiry</option>
              <option>Job Application Status</option>
              <option>Business Partnership</option>
              <option>Other</option>
            </select>
            <textarea placeholder="Your Message" rows={5} className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-slate-900 border-none outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white" />
          </div>
          <button className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all shadow-lg">
            Send Message <Send size={20} />
          </button>
        </form>
      </div>

      {/* FAQ Section */}
      <section className="container mx-auto px-6 mt-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 dark:text-white">Frequently Asked Questions</h2>
          <p className="text-slate-600 dark:text-slate-400">Common queries about our overseas recruitment process.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {[
            { q: "Do you charge any fees from candidates?", a: "We follow ethical recruitment practices. Any service charges are strictly in accordance with government regulations and are transparently communicated." },
            { q: "How long does the visa processing take?", a: "Typically, the process takes 30-45 days after selection, depending on the destination country's embassy timelines." },
            { q: "Do you provide training for trade tests?", a: "Yes, we have partnerships with technical training centers to help candidates prepare for their trade tests and interviews." },
            { q: "What documents are required for applying?", a: "A valid passport (min 6 months validity), detailed CV, academic certificates, and experience letters are mandatory for initial screening." }
          ].map((faq, i) => (
            <div key={i} className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="font-bold text-lg mb-3 dark:text-white">{faq.q}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="container mx-auto px-6 mt-24">
        <div className="w-full h-[500px] bg-slate-200 dark:bg-slate-800 rounded-[3rem] overflow-hidden">
          {/* Mock Google Map iframe */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117621.57917757913!2d88.3683885!3d22.8885662!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f8997a38994511%3A0xc66953503f136611!2sGarulia%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
};

export default Contact;
