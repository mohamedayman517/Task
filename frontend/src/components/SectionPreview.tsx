import React from 'react';
import { Section } from '@/types/section';
import { FaArrowRight, FaEnvelope, FaUser, FaInfoCircle, FaBuilding, FaComments, FaImage } from 'react-icons/fa';
import { motion } from 'framer-motion';

interface SectionPreviewProps {
  section: Section;
}

const SectionPreview: React.FC<SectionPreviewProps> = ({ section }) => {
  const { title, content } = section;

  // تحديد نمط العرض بناءً على نوع القسم
  const renderSection = () => {
    switch (title.toLowerCase()) {
      case 'hero':
        return (
          <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white p-16 rounded-2xl text-center shadow-xl relative overflow-hidden">
            {/* أشكال زخرفية متحركة في الخلفية */}
            <motion.div 
              className="absolute top-10 right-10 w-32 h-32 rounded-full bg-white opacity-10"
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360]
              }}
              transition={{ 
                duration: 20, 
                repeat: Infinity,
                ease: "linear" 
              }}
            />
            <motion.div 
              className="absolute bottom-10 left-10 w-24 h-24 rounded-full bg-white opacity-10"
              animate={{ 
                scale: [1, 1.5, 1],
                x: [0, 30, 0]
              }}
              transition={{ 
                duration: 15, 
                repeat: Infinity,
                ease: "easeInOut" 
              }}
            />
            
            <motion.h1 
              className="text-5xl font-extrabold mb-6 leading-tight"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              {title}
            </motion.h1>
            
            <motion.p 
              className="text-xl mb-8 max-w-2xl mx-auto opacity-90"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              {content}
            </motion.p>
            
            <motion.button 
              className="mt-6 bg-white text-indigo-600 px-8 py-3 rounded-full font-bold shadow-md flex items-center mx-auto"
              whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(255, 255, 255, 0.3)" }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Get Started</span>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="ml-2"
              >
                <FaArrowRight />
              </motion.div>
            </motion.button>
            
            <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-black opacity-20 rounded-b-2xl"></div>
          </div>
        );
      case 'about':
        return (
          <div className="bg-gradient-to-br from-white to-indigo-50 p-12 rounded-2xl shadow-lg border border-indigo-100 relative overflow-hidden">
            <motion.div 
              className="absolute top-0 right-0 bg-gradient-to-br from-indigo-500 to-purple-500 p-4 rounded-bl-2xl"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <FaInfoCircle className="text-white text-xl" />
            </motion.div>
            
            {/* إضافة عنصر زخرفي */}
            <motion.div 
              className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-indigo-100 opacity-50"
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 45, 0]
              }}
              transition={{ 
                duration: 12, 
                repeat: Infinity,
                ease: "easeInOut" 
              }}
            />
            
            <motion.div 
              className="flex items-center mb-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-indigo-100 p-3 rounded-full mr-4">
                <FaBuilding className="text-indigo-600 text-xl" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800">{title}</h2>
            </motion.div>
            
            <motion.div 
              className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mb-6 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: "5rem" }}
              transition={{ duration: 0.8 }}
            />
            
            <motion.p 
              className="text-gray-600 text-lg leading-relaxed relative z-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {content}
            </motion.p>
          </div>
        );
      case 'contact':
        return (
          <div className="bg-gradient-to-br from-white to-indigo-50 border border-indigo-100 p-12 rounded-2xl shadow-lg relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 to-purple-500"></div>
            
            {/* إضافة عناصر زخرفية */}
            <motion.div 
              className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-indigo-100 opacity-40"
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 45, 0]
              }}
              transition={{ 
                duration: 15, 
                repeat: Infinity,
                ease: "easeInOut" 
              }}
            />
            
            <motion.div 
              className="flex items-center mb-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-indigo-100 p-3 rounded-full mr-4">
                <FaComments className="text-indigo-600 text-xl" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800">{title}</h2>
            </motion.div>
            
            <motion.p 
              className="text-gray-600 text-lg mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {content}
            </motion.p>
            
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <motion.div 
                className="relative"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaUser className="text-indigo-400" />
                </div>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="pl-10 w-full px-4 py-3 border border-indigo-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all bg-white/80"
                />
              </motion.div>
              
              <motion.div 
                className="relative"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaEnvelope className="text-indigo-400" />
                </div>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="pl-10 w-full px-4 py-3 border border-indigo-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all bg-white/80"
                />
              </motion.div>
              
              <motion.div 
                className="md:col-span-2"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <textarea
                  placeholder="Your Message"
                  className="w-full px-4 py-3 border border-indigo-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all h-32 bg-white/80"
                ></textarea>
              </motion.div>
              
              <div className="md:col-span-2">
                <motion.button 
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-xl font-bold shadow-md w-full md:w-auto"
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(79, 70, 229, 0.4)" }}
                  whileTap={{ scale: 0.98 }}
                >
                  Send Message
                </motion.button>
              </div>
            </motion.div>
          </div>
        );
      default:
        return (
          <div className="bg-gradient-to-br from-white to-indigo-50 border border-indigo-100 p-10 rounded-2xl shadow-lg relative overflow-hidden">
            {/* إضافة عنصر زخرفي */}
            <motion.div 
              className="absolute -bottom-20 -right-20 w-48 h-48 rounded-full bg-indigo-100 opacity-30"
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 20, 0]
              }}
              transition={{ 
                duration: 10, 
                repeat: Infinity,
                ease: "easeInOut" 
              }}
            />
            
            <motion.div 
              className="flex items-center mb-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-indigo-100 p-3 rounded-full mr-4">
                <FaImage className="text-indigo-600 text-xl" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
            </motion.div>
            
            <motion.div 
              className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mb-6 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: "4rem" }}
              transition={{ duration: 0.8 }}
            />
            
            <motion.p 
              className="text-gray-600 leading-relaxed relative z-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {content}
            </motion.p>
          </div>
        );
    }
  };

  // تعريف تأثيرات الحركة للأقسام
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.8,
        ease: "easeOut"
      }
    },
    hover: {
      y: -10,
      boxShadow: "0 25px 50px -12px rgba(79, 70, 229, 0.25)",
      transition: { 
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div 
      className="my-12"
      initial="hidden"
      animate="visible"
      whileHover="hover"
      variants={sectionVariants}
    >
      {renderSection()}
    </motion.div>
  );
};

export default SectionPreview;