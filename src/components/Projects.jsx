import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const Projects = () => {
  const projects = [
    {
      title: "Water Distribution Optimization System",
      description: "Implemented an algorithmic system to optimize water pipeline distribution networks. It features an interactive UI for pipeline visualization and leverages graph algorithms for maximum efficiency.",
      tech: ["HTML", "CSS", "DSA"],
      github: "https://github.com/gautamkr707/Water-Distribution-Optimization-in-Rural-Areas-using-DSA-Project",
      image: "/water.png"
    },
    {
      title: "Public Health Tracker",
      description: "Developed a real-time health monitoring system aggregating over 500+ data sources. Includes live dashboards and integrated chatbot alerts for timely updates.",
      tech: ["PHP", "HTML", "CSS"],
      github: "https://github.com/gautamkr707/Public-Health-Tracker-Project",
      image: "/health.png"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent-light to-purple-500 dark:from-accent-dark dark:to-purple-400 inline-block">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-accent-light dark:bg-accent-dark mx-auto mt-4 rounded"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group border border-gray-100 dark:border-gray-800"
            >
              <div className="h-48 bg-gray-200 dark:bg-gray-800 relative overflow-hidden flex items-center justify-center">
                 {project.image ? (
                   <>
                     <img src={project.image} alt={project.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                     <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
                   </>
                 ) : (
                   <>
                     <div className="absolute inset-0 bg-accent-light/10 dark:bg-accent-dark/10 group-hover:scale-110 transition-transform duration-500"></div>
                     <h3 className="text-3xl font-bold text-gray-400 dark:text-gray-600 opacity-50 z-10 px-4 text-center">
                        {project.title.split(' ')[0]}
                     </h3>
                   </>
                 )}
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-3">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((tech, i) => (
                    <span 
                      key={i} 
                      className="px-3 py-1 text-xs font-semibold rounded-full bg-accent-light/10 text-accent-light dark:bg-accent-dark/10 dark:text-accent-dark"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center space-x-4">
                  <a 
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-accent-light dark:hover:text-accent-dark transition-colors"
                  >
                    <FiGithub size={20} />
                    <span>Code</span>
                  </a>
                  {/* Optional Live Demo generic link container */}
                   <a 
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-accent-light dark:hover:text-accent-dark transition-colors"
                  >
                    <FiExternalLink size={20} />
                    <span>Demo</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
