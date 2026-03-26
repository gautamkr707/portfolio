import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';
import { FiX } from 'react-icons/fi';

const Certifications = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const items = [
    {
      title: "Introduction To IoT",
      description: "Elite NPTEL Online Certification (Funded by the MoE, Govt. of India) in Introduction to Internet of Things.",
      icon: <FaGraduationCap className="text-red-500" size={24} />,
      type: 'certification',
      image: '/nptel-iot-certificate.png'
    },
    {
      title: "Basics of DSA",
      description: "Certificate of Merit (Grade - A) from Lovely Professional University for completing the skill development course in Basics of DSA.",
      icon: <FaGraduationCap className="text-orange-500" size={24} />,
      type: 'certification',
      image: '/lpu-dsa-certificate.png'
    },
    {
      title: "Symposium 2.O Certificate",
      description: "Participated and demonstrated excellence at Symposium 2.O.",
      icon: <FaGraduationCap className="text-purple-500" size={24} />,
      type: 'certification',
      image: '/SYMPOSIUM 2.O Certificate.jpg'
    },
    {
      title: "Infosys AI Certification",
      description: "Successfully completed professional certification displaying competence in foundational Artificial Intelligence concepts, tools, and modern approaches.",
      icon: <FaGraduationCap className="text-blue-500" size={24} />,
      type: 'certification',
      image: '/ai-certificate.png'
    },
    {
      title: "Responsive Web Design",
      description: "Certified by FreeCodeCamp in responsive web design, HTML, CSS, and modern web accessibility practices.",
      icon: <FaGraduationCap className="text-green-500" size={24} />,
      type: 'certification',
      image: '/responsive-web.png'
    },
    {
      title: "Web Development Bootcamp",
      description: "Certified by Binary Blitz, covering full-stack web development methodologies.",
      icon: <FaGraduationCap className="text-accent-light dark:text-accent-dark" size={24} />,
      type: 'certification',
      image: '/web-bootcamp.png'
    }
  ];

  return (
    <section id="certifications" className="py-20 relative bg-gray-50 dark:bg-gray-800/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent-light to-purple-500 dark:from-accent-dark dark:to-purple-400 inline-block">
             Certifications
          </h2>
          <div className="w-20 h-1 bg-accent-light dark:bg-accent-dark mx-auto mt-4 rounded"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-8 rounded-2xl hover:shadow-xl transition-all duration-300 border border-gray-200/50 dark:border-gray-700/50 flex flex-col items-start group hover:-translate-y-2"
            >
              {item.image ? (
                <div 
                  className="w-full h-48 mb-6 rounded-xl overflow-hidden relative border border-gray-100 dark:border-gray-700 shadow-sm bg-gray-50 dark:bg-gray-800/30 flex items-center justify-center p-2 cursor-pointer group/image"
                  onClick={() => setSelectedImage(item.image)}
                >
                  <img src={item.image} alt={item.title} className="w-full h-full object-contain group-hover/image:scale-105 transition-transform duration-500 rounded" />
                  <div className="absolute inset-0 bg-black/0 group-hover/image:bg-black/20 dark:group-hover/image:bg-white/10 transition-colors duration-300 flex items-center justify-center">
                    <span className="opacity-0 group-hover/image:opacity-100 bg-black/60 text-white font-medium px-4 py-2 rounded-lg backdrop-blur text-sm transition-opacity duration-300">
                      View Fullscreen
                    </span>
                  </div>
                </div>
              ) : (
                <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm mb-6 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
              )}
              
              <div className="mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-accent-light dark:text-accent-dark">
                  {item.type}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 line-clamp-2">
                {item.title}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mt-auto">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
          >
            <button 
              onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
              className="absolute top-6 right-6 text-white hover:text-accent-light transition-colors z-[110] bg-black/50 hover:bg-black/70 p-2 rounded-full"
            >
              <FiX size={24} />
            </button>
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-5xl w-full max-h-[90vh] flex items-center justify-center rounded-xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedImage} 
                alt="Certificate Fullscreen" 
                className="max-w-full max-h-[90vh] object-contain rounded-lg"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certifications;
