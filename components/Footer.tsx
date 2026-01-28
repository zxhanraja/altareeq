
import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';
import { CONTACT_INFO, NAV_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-24 pb-12 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-indigo-900/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-teal-900/10 blur-[100px] rounded-full" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-8">
            <Link to="/" className="flex items-center space-x-3 group w-fit">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden group-hover:scale-110 transition-transform duration-300">
                <img
                  src="https://ik.imagekit.io/ioktbcewp/tr:w-200,h-200,q-90,f-auto/ChatGPT%20Image%20Jan%2027,%202026,%2006_03_01%20PM.png"
                  alt="Altareeq Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="text-2xl font-bold tracking-tight text-white block leading-none">ALTAREEQ</span>
                <span className="text-[10px] font-bold tracking-[0.2em] text-indigo-400 uppercase">Overseas Consultancy</span>
              </div>
            </Link>
            <p className="text-slate-400 leading-relaxed max-w-sm">
              Your trusted partner for overseas employment. We bridge the gap between skilled Indian professionals and global opportunities in the Gulf, ensuring transparency and growth.
            </p>
            <div className="flex items-center space-x-4 pt-2">
              <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 flex items-center space-x-3">
                <div className="bg-indigo-500/10 p-2 rounded-md">
                  <span className="font-bold text-indigo-400 text-xs">ISO</span>
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Certified</p>
                  <p className="text-[10px] text-slate-500">9001:2015 Quality Management</p>
                </div>
              </div>
            </div>
            <div className="flex space-x-3 pt-2">
              {[Facebook, Twitter, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-indigo-600 hover:text-white hover:border-indigo-500 transition-all duration-300 group">
                  <Icon size={18} className="group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-bold text-lg mb-8 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-indigo-600 rounded-full" />
            </h3>
            <ul className="space-y-4">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-slate-400 hover:text-indigo-400 transition-colors flex items-center group">
                    <span className="w-0 overflow-hidden group-hover:w-3 transition-all duration-300 text-indigo-500 mr-0 group-hover:mr-2">›</span>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/apply" className="text-slate-400 hover:text-indigo-400 transition-colors flex items-center group">
                  <span className="w-0 overflow-hidden group-hover:w-3 transition-all duration-300 text-indigo-500 mr-0 group-hover:mr-2">›</span>
                  Apply Now
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal / Policies */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-bold text-lg mb-8 relative inline-block">
              Legal
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-indigo-600 rounded-full" />
            </h3>
            <ul className="space-y-4">
              {['Privacy Policy', 'Terms & Conditions', 'Cookie Policy', 'Fraud Alert'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-slate-400 hover:text-indigo-400 transition-colors flex items-center group">
                    <span className="w-0 overflow-hidden group-hover:w-3 transition-all duration-300 text-indigo-500 mr-0 group-hover:mr-2">›</span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4">
            <h3 className="text-white font-bold text-lg mb-8 relative inline-block">
              Get in Touch
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-indigo-600 rounded-full" />
            </h3>
            <ul className="space-y-6 mb-8">
              <li className="flex items-start space-x-4 group">
                <div className="mt-1 p-2 bg-slate-900 rounded-lg group-hover:bg-indigo-600/20 transition-colors">
                  <MapPin className="text-indigo-500" size={18} />
                </div>
                <span className="text-slate-400 text-sm leading-relaxed max-w-xs">{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-center space-x-4 group">
                <div className="p-2 bg-slate-900 rounded-lg group-hover:bg-indigo-600/20 transition-colors">
                  <Phone className="text-indigo-500" size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-slate-400 text-sm">{CONTACT_INFO.phone[0]}</span>
                  <span className="text-xs text-slate-500">Mon-Sat, 10am - 7pm</span>
                </div>
              </li>
              <li className="flex items-center space-x-4 group">
                <div className="p-2 bg-slate-900 rounded-lg group-hover:bg-indigo-600/20 transition-colors">
                  <Mail className="text-indigo-500" size={18} />
                </div>
                <span className="text-slate-400 text-sm">{CONTACT_INFO.email[0]}</span>
              </li>
            </ul>

            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
              <p className="text-white font-bold mb-3">Subscribe to Updates</p>
              <form className="relative">
                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pl-4 pr-24 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 text-sm text-white outline-none transition-all"
                />
                <button className="absolute right-1 top-1 bottom-1 bg-indigo-600 hover:bg-indigo-700 text-white px-4 rounded-lg text-sm font-bold transition-colors">
                  Join
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">© {new Date().getFullYear()} ALTAREEQ. All rights reserved. <span className="hidden md:inline mx-2">•</span> License No: B-0000/KOL/PART/1000+/5/0000/2026</p>
          <div className="flex items-center space-x-6">
            <span className="text-xs text-slate-600 font-medium">Designed for Excellence</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
