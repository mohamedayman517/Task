import React from 'react';
import { FaMagic, FaSpinner, FaStar } from 'react-icons/fa';
import { motion } from 'framer-motion';

const LoadingState: React.FC = () => {
  // Define motion effects for stars
  const starVariants = {
    animate: (i: number) => ({
      scale: [1, 1.5, 1],
      opacity: [0.5, 1, 0.5],
      transition: {
        duration: 2,
        repeat: Infinity,
        delay: i * 0.3,
      },
    }),
  };

  // Create an array of stars
  const stars = Array.from({ length: 5 }, (_, i) => i);

  return (
    <motion.div 
      className="flex flex-col items-center justify-center py-16 bg-gradient-to-br from-white to-indigo-50 rounded-2xl shadow-xl max-w-2xl mx-auto border border-indigo-100 relative overflow-hidden"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Decorative background */}
      <div className="absolute inset-0 overflow-hidden">
        {stars.map((i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              top: `${20 + i * 15}%`,
              left: `${10 + i * 20}%`,
              zIndex: 0,
            }}
            custom={i}
            variants={starVariants}
            animate="animate"
          >
            <FaStar className="text-indigo-200 text-xl" />
          </motion.div>
        ))}
      </div>

      <motion.div 
        className="relative z-10 mb-8"
        animate={{ 
          rotate: 360,
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity,
          ease: "linear" 
        }}
      >
        <motion.div 
          className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full p-6 shadow-lg"
          animate={{ 
            scale: [1, 1.1, 1],
          }}
          transition={{ 
            duration: 2, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
        >
          <FaMagic className="text-white text-3xl" />
        </motion.div>
      </motion.div>

      <motion.div
        className="flex flex-col items-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <motion.p 
          className="text-gray-700 text-2xl font-bold mb-3"
          animate={{ 
            opacity: [0.7, 1, 0.7],
          }}
          transition={{ 
            duration: 2, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
        >
          Generating page content...
        </motion.p>
        <motion.p 
          className="text-gray-600 text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          We're creating a distinctive landing page for you
        </motion.p>
      </motion.div>

      {/* Animated progress bar */}
      <motion.div 
        className="w-64 h-1 bg-gray-200 rounded-full mt-8 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.5 }}
      >
        <motion.div 
          className="h-full bg-gradient-to-r from-indigo-500 to-purple-600"
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ 
            duration: 3, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
        />
      </motion.div>
    </motion.div>
  );
};

export default LoadingState;