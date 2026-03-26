import { motion } from 'framer-motion';
import { FiBookOpen, FiAward } from 'react-icons/fi';

const Education = () => {
  const educationData = [
    {
      id: 1,
      degree: "B.Tech in Computer Science and Engineering",
      institution: "Lovely Professional University - Phagwara, Punjab",
      period: "2023 - 2027",
      description: "Status: Currently Pursuing | CGPA: 6.73",
      icon: <FiBookOpen className="w-6 h-6" />
    },
    {
      id: 2,
      degree: "Higher Secondary (12th Grade)",
      institution: "Resonance International School - Muzaffarpur, Bihar",
      period: "2021 - 2022",
      description: "Status: Completed | Percentage: 65%",
      icon: <FiAward className="w-6 h-6" />
    },
    {
      id: 3,
      degree: "Secondary School (10th Grade)",
      institution: "Sushant Public School - Muzaffarpur, Bihar",
      period: "2020 - 2021",
      description: "Status: Completed | Percentage: 72%",
      icon: <FiAward className="w-6 h-6" />
    }
  ];

  return (
    <section id="education" className="py-20 bg-primary-light dark:bg-primary-dark">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent-light to-purple-500 dark:from-accent-dark dark:to-purple-400 inline-block">
            Education
          </h2>
          <div className="w-20 h-1 bg-accent-light dark:bg-accent-dark mx-auto mt-4 rounded"></div>
        </motion.div>

        <div className="relative border-l-2 border-accent-light/30 dark:border-accent-dark/30 ml-3 md:ml-6 space-y-12">
          {educationData.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative pl-8 md:pl-0"
            >
              {/* Timeline dot */}
              <div className="md:hidden absolute -left-[41px] top-1 w-10 h-10 rounded-full bg-accent-light dark:bg-accent-dark flex items-center justify-center text-white border-4 border-primary-light dark:border-primary-dark">
                {item.icon}
              </div>

              <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
                {/* Desktop Date */}
                <div className="hidden md:block w-1/4 text-right pr-8 font-bold text-accent-light dark:text-accent-dark">
                  {item.period}
                </div>

                {/* Desktop Timeline dot */}
                <div className="hidden md:flex absolute left-0 md:left-[25%] -translate-x-1/2 w-10 h-10 rounded-full bg-accent-light dark:bg-accent-dark items-center justify-center text-white border-4 border-primary-light dark:border-primary-dark z-10">
                  {item.icon}
                </div>

                {/* Content Card */}
                <div className="w-full md:w-3/4 md:pl-8">
                  <div className="glass p-6 rounded-2xl hover:shadow-lg transition-shadow border border-gray-200 dark:border-gray-700">
                    <div className="md:hidden font-bold text-accent-light dark:text-accent-dark mb-2">
                      {item.period}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{item.degree}</h3>
                    <h4 className="text-lg text-purple-600 dark:text-purple-400 font-medium mb-3">{item.institution}</h4>
                    <p className="text-gray-600 dark:text-gray-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
