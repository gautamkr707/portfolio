import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent-light to-purple-500 dark:from-accent-dark dark:to-purple-400 inline-block">
            About Me
          </h2>
          <div className="w-20 h-1 bg-accent-light dark:bg-accent-dark mx-auto mt-4 rounded"></div>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full md:w-1/2"
          >
            <div className="glass p-8 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 dark:bg-purple-500/20 rounded-bl-full -z-10"></div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Who am I?</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                I am a B.Tech CSE student at Lovely Professional University. I have a strong foundation in Cloud Architecture, DevOps methodologies, and distributed systems.
              </p>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                My technical journey involves architecting highly resilient cloud networks, provisioning infrastructure as code, and automating workflows using modern technologies including AWS, Docker, Kubernetes, Terraform, and CloudStack. 
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-full md:w-1/2 space-y-6"
          >
            {/* Quick Facts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
                <h4 className="font-bold text-accent-light dark:text-accent-dark mb-2">Education</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">B.Tech CSE @ LPU</p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
                <h4 className="font-bold text-accent-light dark:text-accent-dark mb-2">Focus</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Cloud & Infrastructure</p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow text-center sm:col-span-2">
                 <h4 className="font-bold text-purple-500 dark:text-purple-400 mb-2">Primary Stack</h4>
                 <p className="text-sm text-gray-600 dark:text-gray-400">AWS, Jenkins, Docker, Kubernetes, Linux</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
