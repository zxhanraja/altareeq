
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

const IMAGES = [
  { id: 1, src: 'https://picsum.photos/800/600?random=21', title: 'Employer Interview Session' },
  { id: 2, src: 'https://picsum.photos/600/800?random=22', title: 'Worker Orientation' },
  { id: 3, src: 'https://picsum.photos/800/800?random=23', title: 'Kolkata Office' },
  { id: 4, src: 'https://picsum.photos/800/600?random=24', title: 'Visa Processing Team' },
  { id: 5, src: 'https://picsum.photos/600/800?random=25', title: 'Departure at Kolkata Airport' },
  { id: 6, src: 'https://picsum.photos/800/600?random=26', title: 'Trade Testing Site' },
  { id: 7, src: 'https://picsum.photos/800/800?random=27', title: 'Client Meeting' },
  { id: 8, src: 'https://picsum.photos/800/600?random=28', title: 'Successful Placement Group' }
];

const Gallery: React.FC = () => {
  const [selectedImg, setSelectedImg] = useState<typeof IMAGES[0] | null>(null);

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6 mb-16 text-center">
        <h1 className="text-5xl font-extrabold mb-6 dark:text-white">Moments of Success</h1>
        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Take a look at our professional environment and successful deployments.
        </p>
      </div>

      <div className="container mx-auto px-6 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {IMAGES.map((img) => (
          <motion.div
            key={img.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative group cursor-pointer overflow-hidden rounded-[2rem]"
            onClick={() => setSelectedImg(img)}
          >
            <img src={img.src} alt={img.title} className="w-full h-auto transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-indigo-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <div className="text-white text-center p-6">
                <ZoomIn className="mx-auto mb-2" size={32} />
                <p className="font-bold text-lg">{img.title}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] glass flex items-center justify-center p-6"
            onClick={() => setSelectedImg(null)}
          >
            <button className="absolute top-10 right-10 text-slate-800 dark:text-white">
              <X size={40} />
            </button>
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="max-w-5xl w-full bg-white dark:bg-slate-800 rounded-[3rem] overflow-hidden shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <img src={selectedImg.src} alt={selectedImg.title} className="w-full max-h-[80vh] object-contain" />
              <div className="p-8 text-center">
                <h3 className="text-2xl font-bold dark:text-white">{selectedImg.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
