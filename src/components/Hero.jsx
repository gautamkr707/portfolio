import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiArrowRight, FiMail, FiDownload } from 'react-icons/fi';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center mt-12 md:mt-0">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-3/5 text-center md:text-left order-2 md:order-1 mt-10 md:mt-0"
        >
          <h2 className="text-xl md:text-2xl font-medium text-accent-light dark:text-accent-dark mb-4">
            Hello, I'm
          </h2>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gray-900 dark:text-white">
            Gautam Kumar
          </h1>
          <div className="text-2xl md:text-4xl font-semibold mb-8 text-gray-700 dark:text-gray-300 min-h-[60px]">
            <TypeAnimation
              sequence={[
                'Cloud Engineer',
                2000,
                'DevOps Specialist',
                2000,
                'Infrastructure Architect',
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="bg-clip-text text-transparent bg-gradient-to-r from-accent-light to-purple-500 dark:from-accent-dark dark:to-purple-400"
            />
          </div>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto md:mx-0 text-balance">
            Aspiring Cloud Engineer focused on architecting secure, highly resilient cloud infrastructure and managing large-scale environments. Passionate about optimizing performance, ensuring high availability, and building scalable distributed systems using modern tools like AWS, Docker, Kubernetes, and Terraform.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 flex-wrap">
            <a 
              href="#projects"
              className="flex items-center space-x-2 bg-accent-light dark:bg-accent-dark text-white px-6 py-3 rounded-full font-medium hover:scale-105 transition-transform"
            >
              <span>View Projects</span>
              <FiArrowRight />
            </a>
            <a 
              href="/Gautam_cv_.pdf"
              download="Gautam_cv_.pdf"
              className="flex items-center space-x-2 glass text-gray-900 dark:text-white px-6 py-3 rounded-full font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <span>Download CV</span>
              <FiDownload />
            </a>
            <a 
              href="#contact"
              className="flex items-center space-x-2 glass text-gray-900 dark:text-white px-6 py-3 rounded-full font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <span>Contact Me</span>
              <FiMail />
            </a>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full md:w-2/5 flex justify-center order-1 md:order-2"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full p-2 bg-gradient-to-tr from-accent-light to-purple-500 dark:from-accent-dark dark:to-purple-400">
            <div className="w-full h-full rounded-full bg-white dark:bg-gray-900 overflow-hidden flex items-center justify-center">
              <img 
                src="/profile.jpg" 
                alt="Gautam Kumar" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Decorative dots/circles around the profile pic */}
            <div className="absolute -z-10 top-0 left-0 w-full h-full rounded-full bg-accent-light/30 dark:bg-accent-dark/30 blur-2xl animate-pulse"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
