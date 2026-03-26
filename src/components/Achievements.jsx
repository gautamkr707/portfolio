import { motion } from 'framer-motion';
import { FiAward, FiStar } from 'react-icons/fi';

const Achievements = () => {
  const items = [
    {
      title: "HackerRank Gold Badge",
      description: "Achieved the Gold Badge in Java programming, demonstrating proficiency in data structures, algorithms, and logical problem solving.",
      icon: <FiStar className="text-yellow-500" size={24} />,
      type: 'achievement'
    },
    {
      title: "Patent Filed",
      description: "AI-Based Smart Helmet with AR Display - Designed an innovative wearable tech solution aimed at improving safety and user interaction through augmented reality.",
      icon: <FiAward className="text-purple-500" size={24} />,
      type: 'achievement'
    }
  ];

  return (
    <section id="achievements" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent-light to-purple-500 dark:from-accent-dark dark:to-purple-400 inline-block">
             Achievements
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
                <div className="w-full h-48 mb-6 rounded-xl overflow-hidden relative border border-gray-100 dark:border-gray-700 shadow-sm bg-gray-50 dark:bg-gray-800/30 flex items-center justify-center p-2">
                  <img src={item.image} alt={item.title} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 rounded" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-transparent transition-colors duration-300"></div>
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
    </section>
  );
};

export default Achievements;
