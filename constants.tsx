
import React from 'react';
import {
  Construction,
  Zap,
  Droplets,
  Wind,
  Hotel,
  Wrench,
  Brush,
  Globe,
  Handshake,
  UserCheck,
  FileText,
  Plane,
  MonitorCheck
} from 'lucide-react';

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Job Categories', path: '/jobs' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' }
];

export const INDUSTRIES = [
  { id: '1', title: 'Construction', icon: <Construction className="w-8 h-8" />, color: 'bg-orange-100 text-orange-600' },
  { id: '2', title: 'Electrical', icon: <Zap className="w-8 h-8" />, color: 'bg-yellow-100 text-yellow-600' },
  { id: '3', title: 'Plumbing', icon: <Droplets className="w-8 h-8" />, color: 'bg-blue-100 text-blue-600' },
  { id: '4', title: 'HVAC / AC', icon: <Wind className="w-8 h-8" />, color: 'bg-cyan-100 text-cyan-600' },
  { id: '5', title: 'Hotel & Catering', icon: <Hotel className="w-8 h-8" />, color: 'bg-rose-100 text-rose-600' },
  { id: '6', title: 'Maintenance', icon: <Wrench className="w-8 h-8" />, color: 'bg-emerald-100 text-emerald-600' },
  { id: '7', title: 'Cleaning & Helpers', icon: <Brush className="w-8 h-8" />, color: 'bg-indigo-100 text-indigo-600' }
];

export const SERVICES = [
  { id: 'rec', title: 'Overseas Recruitment', description: 'Expert manpower supply tailored to global standards.', icon: <Globe className="w-8 h-8" /> },
  { id: 'int', title: 'Employer Interviews', description: 'Facilitating physical and virtual interview sessions.', icon: <Handshake className="w-8 h-8" /> },
  { id: 'eval', title: 'Skill Evaluation', description: 'Rigorous trade tests to ensure technical competency.', icon: <UserCheck className="w-8 h-8" /> },
  { id: 'doc', title: 'Documentation Support', description: 'Comprehensive help with visas, medicals, and attestation.', icon: <FileText className="w-8 h-8" /> },
  { id: 'dep', title: 'Deployment Assistance', description: 'End-to-end coordination for smooth relocation.', icon: <Plane className="w-8 h-8" /> },
  { id: 'screen', title: 'Candidate Screening', description: 'Detailed verification of history and credentials.', icon: <MonitorCheck className="w-8 h-8" /> }
];

export const COUNTRIES = [
  { name: 'Saudi Arabia', flag: '🇸🇦', description: 'High demand for construction & maintenance.' },
  { name: 'Oman', flag: '🇴🇲', description: 'Excellent opportunities in hospitality & trade.' },
  { name: 'Qatar', flag: '🇶🇦', description: 'Premier roles in infrastructure & energy.' },
  { name: 'UAE', flag: '🇦🇪', description: 'Global hub for diverse professional roles.' },
  { name: 'Kuwait', flag: '🇰🇼', description: 'Stable market for skilled technical staff.' },
  { name: 'Bahrain', flag: '🇧🇭', description: 'Growing demand in manufacturing & services.' }
];

export const CONTACT_INFO = {
  address: "38/1, Garulia Main Road, Pinkal More, P.O. Garulia, Kolkata, West Bengal 743133, India",
  phone: ["+91 9903956891", "+91 7980376348"],
  email: ["ceo.altareeq@gmail.com", "altareeqkolkata@gmail.com"],
  hours: "10:30 AM – 6:00 PM (Mon - Sat)"
};

export const TESTIMONIALS = [
  {
    id: '1',
    name: 'Mohammad Ali',
    role: 'Electrician in Qatar',
    content: 'Altareeq helped me secure a high-paying job in Qatar. The entire process was transparent and quick.',
    image: 'https://picsum.photos/100/100?random=1'
  },
  {
    id: '2',
    name: 'Suresh Kumar',
    role: 'HVAC Technician in UAE',
    content: 'Very professional team. They guided me through every documentation step without any hassle.',
    image: 'https://picsum.photos/100/100?random=2'
  },
  {
    id: '3',
    name: 'Iqbal Ahmed',
    role: 'Plumber in Saudi Arabia',
    content: 'I highly recommend Altareeq for anyone looking for legitimate overseas jobs from Kolkata.',
    image: 'https://picsum.photos/100/100?random=3'
  }
];

export const HERO_SLIDER_IMAGES = [
  "https://ik.imagekit.io/ioktbcewp/tr:w-1200,h-1500,q-90,f-auto/sliddff3554664.jpg.bv_resized_desktop.jpg.bv.webp",
  "https://ik.imagekit.io/ioktbcewp/tr:w-1200,h-1500,q-90,f-auto/gfsffshssh.jpg.bv_resized_desktop.jpg.bv.webp",
  "https://ik.imagekit.io/ioktbcewp/tr:w-1200,h-1500,q-90,f-auto/hHSHa.jpg.bv_resized_desktop.jpg.bv.webp",
  "https://ik.imagekit.io/ioktbcewp/tr:w-1200,h-1500,q-90,f-auto/slider6464554.jpg.bv_resized_desktop.jpg.bv.webp",
  "https://ik.imagekit.io/ioktbcewp/tr:w-1200,h-1500,q-90,f-auto/slider2222.jpg.bv_resized_desktop.jpg.bv.webp",
  "https://ik.imagekit.io/ioktbcewp/tr:w-1200,h-1500,q-90,f-auto/Untitled-design-17.jpg.bv_resized_desktop.jpg.bv.webp",
  "https://ik.imagekit.io/ioktbcewp/tr:w-1200,h-1500,q-90,f-auto/slider333.jpg.bv_resized_desktop.jpg.bv.webp",
  "https://ik.imagekit.io/ioktbcewp/tr:w-1200,h-1500,q-90,f-auto/Untitled-design-20.jpg.bv_resized_desktop.jpg.bv.webp",
  "https://ik.imagekit.io/ioktbcewp/tr:w-1200,h-1500,q-90,f-auto/Untitled-design-19.jpg.bv_resized_desktop.jpg.bv.webp",
  "https://ik.imagekit.io/ioktbcewp/tr:w-1200,h-1500,q-90,f-auto/Untitled-design-21.jpg.bv_resized_desktop.jpg.bv.webp"
];
