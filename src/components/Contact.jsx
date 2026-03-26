import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin, FiPhone } from 'react-icons/fi';

const Contact = () => {
  const [result, setResult] = useState("");

  const contactInfo = [
    {
      icon: <FiMail size={24} />,
      label: "Email",
      value: "roygautam707@gmail.com",
      href: "mailto:roygautam707@gmail.com"
    },
    {
      icon: <FiPhone size={24} />,
      label: "Mobile",
      value: "+91 8207717989",
      href: "tel:+918207717989"
    },
    {
      icon: <FiLinkedin size={24} />,
      label: "LinkedIn",
      value: "Connect with me",
      href: "https://linkedin.com/in/"
    },
    {
      icon: <FiGithub size={24} />,
      label: "GitHub",
      value: "github.com/gautamkr707",
      href: "https://github.com/gautamkr707"
    }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult("Sending...");
    
    const formData = new FormData(e.target);
    
    // IMPORTANT: Get your access key from https://web3forms.com/ and replace YOUR_ACCESS_KEY_HERE
    formData.append("access_key", "d8db5a10-b9ad-4a8a-b689-2b1ab2379db9");
    
    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: json
      });

      const data = await response.json();

      if (data.success) {
        setResult("Message Sent Successfully!");
        e.target.reset();
      } else {
        console.log("Error", data);
        setResult(data.message);
      }
    } catch (error) {
      console.log("Error", error);
      setResult("Something went wrong!");
    }
    
    setTimeout(() => {
        setResult("");
    }, 5000);
  };

  return (
    <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent-light to-purple-500 dark:from-accent-dark dark:to-purple-400 inline-block">
            Get In Touch
          </h2>
          <div className="w-20 h-1 bg-accent-light dark:bg-accent-dark mx-auto mt-4 rounded"></div>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-12 max-w-5xl mx-auto">
          {/* Contact Info Cards */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {contactInfo.map((info, idx) => (
              <a
                key={idx}
                href={info.href}
                target={info.href.startsWith('http') ? "_blank" : "_self"}
                rel="noopener noreferrer"
                className="glass p-6 rounded-2xl flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300 border border-gray-100 dark:border-gray-700/50 shadow-sm hover:shadow-md group"
              >
                <div className="w-12 h-12 bg-accent-light/10 dark:bg-accent-dark/10 rounded-full flex items-center justify-center text-accent-light dark:text-accent-dark mb-4 group-hover:scale-110 transition-transform">
                  {info.icon}
                </div>
                <h3 className="font-medium text-gray-900 dark:text-white mb-1">{info.label}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 break-all">{info.value}</p>
              </a>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full md:w-1/2"
          >
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800">
              <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Send a Message</h3>
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
                  <input 
                    type="text" 
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-accent-light dark:focus:ring-accent-dark focus:border-transparent outline-none transition-all text-gray-900 dark:text-white"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-accent-light dark:focus:ring-accent-dark focus:border-transparent outline-none transition-all text-gray-900 dark:text-white"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Message</label>
                  <textarea 
                    id="message" 
                    name="message"
                    required
                    rows="4" 
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-accent-light dark:focus:ring-accent-dark focus:border-transparent outline-none transition-all resize-none text-gray-900 dark:text-white"
                    placeholder="Tell me about your project..."
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  disabled={result === "Sending..."}
                  className="w-full bg-accent-light dark:bg-accent-dark text-white font-medium py-3 rounded-lg hover:opacity-90 transition-opacity flex justify-center items-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  <span>{result === "Sending..." ? "Sending..." : "Send Message"}</span>
                  <FiMail />
                </button>
                {result && result !== "Sending..." && (
                  <div className="mt-4 p-3 rounded bg-accent-light/10 dark:bg-accent-dark/10 border border-accent-light/20 dark:border-accent-dark/20 text-accent-light dark:text-accent-dark text-center font-medium">
                    {result}
                  </div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
