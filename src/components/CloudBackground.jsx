import { motion } from 'framer-motion';
import { FiCloud } from 'react-icons/fi';

const CloudBackground = () => {
  // Generate random drifting clouds representing cloud infrastructure
  const clouds = Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    size: Math.random() * 80 + 40,
    xStart: `${Math.random() * 100}vw`,
    yStart: `${Math.random() * 100}vh`,
    xEnd: `${Math.random() * 100}vw`,
    yEnd: `${Math.random() * 100}vh`,
    duration: Math.random() * 30 + 30, // 30 to 60 seconds
    delay: Math.random() * -30, // Random start points in the animation
  }));

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Base Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_0%,#000_70%,transparent_110%)] dark:[mask-image:radial-gradient(ellipse_80%_80%_at_50%_0%,#fff_70%,transparent_110%)]"></div>
      
      {/* Animated Glowing Cloud Blobs */}
      <motion.div 
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] md:w-[600px] md:h-[600px] bg-accent-light/30 dark:bg-accent-dark/20 rounded-full blur-[100px]"
      />
      <motion.div 
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-[40%] right-[-10%] w-[400px] h-[400px] md:w-[600px] md:h-[600px] bg-purple-500/20 dark:bg-purple-900/20 rounded-full blur-[120px]"
      />
      <motion.div 
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-[-10%] left-[20%] w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-blue-500/20 dark:bg-blue-900/20 rounded-full blur-[90px]"
      />

      {/* Floating Infrastructure Clouds */}
      {clouds.map((cloud) => (
        <motion.div
          key={cloud.id}
          initial={{ x: cloud.xStart, y: cloud.yStart, opacity: 0 }}
          animate={{
            x: [cloud.xStart, cloud.xEnd, cloud.xStart],
            y: [cloud.yStart, cloud.yEnd, cloud.yStart],
            opacity: [0.1, 0.5, 0.1],
          }}
          transition={{
            duration: cloud.duration,
            repeat: Infinity,
            ease: "linear",
            delay: cloud.delay,
          }}
          className="absolute text-accent-light/40 dark:text-accent-dark/30"
        >
          <FiCloud size={cloud.size} />
        </motion.div>
      ))}
    </div>
  );
};

export default CloudBackground;
