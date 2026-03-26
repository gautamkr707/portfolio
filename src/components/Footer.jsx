import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0 text-center md:text-left">
            <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent-light to-purple-500 dark:from-accent-dark dark:to-purple-400">
              Gautam Kumar
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
              Architecting secure and scalable cloud infrastructure.
            </p>
          </div>
          
          <div className="flex space-x-6">
            <a 
              href="https://github.com/gautamkr707" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
            >
              <FiGithub size={20} />
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors"
            >
              <FiLinkedin size={20} />
            </a>
            <a 
              href="mailto:roygautam707@gmail.com" 
              className="text-gray-500 hover:text-accent-light dark:text-gray-400 dark:hover:text-accent-dark transition-colors"
            >
              <FiMail size={20} />
            </a>
          </div>
        </div>
        <div className="text-center text-gray-500 dark:text-gray-500 text-xs mt-8">
          &copy; {new Date().getFullYear()} Gautam Kumar. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
