import React from 'react';
import { FaExclamationTriangle, FaTimes } from 'react-icons/fa';
import { motion } from 'framer-motion';

interface ErrorMessageProps {
  message: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => {
  return (
    <motion.div 
      className="bg-gradient-to-r from-red-50 to-white border-l-4 border-red-500 p-6 rounded-lg shadow-lg my-8 max-w-2xl mx-auto relative overflow-hidden"
      role="alert"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ 
        type: "spring", 
        stiffness: 300, 
        damping: 20 
      }}
    >
      {/* Add decorative element in the background */}
      <motion.div 
        className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-red-100 opacity-40"
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 45, 0]
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity,
          ease: "easeInOut" 
        }}
      />
      
      <div className="flex items-center relative z-10">
        <motion.div 
          className="bg-gradient-to-br from-red-500 to-red-600 p-3 rounded-full mr-4 shadow-md"
          animate={{ 
            scale: [1, 1.1, 1],
          }}
          transition={{ 
            duration: 2, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
        >
          <FaExclamationTriangle className="text-white text-xl" />
        </motion.div>
        
        <div className="flex-1">
          <motion.p 
            className="font-bold text-xl mb-2 text-red-700"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            Error!
          </motion.p>
          
          <motion.p 
            className="text-red-600 text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            {message}
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
};

export default ErrorMessage;