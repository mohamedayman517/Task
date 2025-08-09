'use client';

import React, { useState } from 'react';
import { generateSections } from '@/services/api';
import { Section } from '@/types/section';
import SectionPreview from '@/components/SectionPreview';
import LoadingState from '@/components/LoadingState';
import ErrorMessage from '@/components/ErrorMessage';
import { FaLightbulb, FaMagic, FaRocket, FaBrain, FaPencilRuler } from 'react-icons/fa';
import ImageBackground from '@/components/ImageBackground';
import { motion } from 'framer-motion';

export default function Home() {
  const [idea, setIdea] = useState('');
  const [sections, setSections] = useState<Section[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!idea.trim()) return;

    setLoading(true);
    setError(null);
    setSubmitted(true);

    try {
      const generatedSections = await generateSections(idea);
      setSections(generatedSections);
    } catch (err) {
      setError('An error occurred while generating page content. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* إضافة الخلفية بالصورة */}
      <ImageBackground />
      
      <div className="container mx-auto px-4 py-12 relative z-10">
        <motion.header 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="inline-block p-3 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full mb-6 shadow-lg"
            initial={{ scale: 0 }}
            animate={{ scale: 1, rotate: [0, 10, 0] }}
            transition={{ 
              duration: 0.8, 
              delay: 0.3,
              rotate: { repeat: Infinity, repeatType: "reverse", duration: 5 }
            }}
          >
            <FaMagic className="text-white text-3xl inline-block" />
          </motion.div>
          <motion.h1 
            className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-6 drop-shadow-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            Landing Page Generator
          </motion.h1>
          <motion.p 
            className="text-gray-700 text-xl max-w-2xl mx-auto font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
          >
            Enter your website idea and we'll generate suitable landing page content using artificial intelligence
          </motion.p>
          
          {/* إضافة أيقونات متحركة تعبر عن فكرة المشروع */}
          <motion.div 
            className="flex justify-center mt-8 space-x-8 rtl:space-x-reverse"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <motion.div 
              className="flex flex-col items-center"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <div className="bg-blue-100 p-3 rounded-full mb-2">
                <FaBrain className="text-blue-600 text-xl" />
              </div>
              <span className="text-sm text-gray-600">Artificial Intelligence</span>
            </motion.div>
            
            <motion.div 
              className="flex flex-col items-center"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <div className="bg-purple-100 p-3 rounded-full mb-2">
                <FaPencilRuler className="text-purple-600 text-xl" />
              </div>
              <span className="text-sm text-gray-600">Creative Design</span>
            </motion.div>
            
            <motion.div 
              className="flex flex-col items-center"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <div className="bg-indigo-100 p-3 rounded-full mb-2">
                <FaRocket className="text-indigo-600 text-xl" />
              </div>
              <span className="text-sm text-gray-600">Fast Completion</span>
            </motion.div>
          </motion.div>
        </motion.header>

        <motion.div 
          className="max-w-2xl mx-auto bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-8 mb-16 border border-indigo-100"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          whileHover={{ scale: 1.02 }}
        >
          <motion.div 
            className="flex items-center mb-6"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.4 }}
          >
            <motion.div 
              className="bg-gradient-to-r from-amber-400 to-amber-500 p-3 rounded-full mr-4 shadow-md"
              animate={{ rotate: [0, 5, 0, -5, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              <FaLightbulb className="text-white text-xl" />
            </motion.div>
            <h2 className="text-2xl font-bold text-gray-800">Start with Your Idea</h2>
          </motion.div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="idea" className="block text-gray-700 text-lg font-medium mb-2">
                Your Website Idea
              </label>
              <input
                type="text"
                id="idea"
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                placeholder="Example: Landing page for bakery"
                className="w-full px-4 py-4 border border-indigo-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all shadow-sm"
                required
              />
            </div>
            <motion.button
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 px-6 rounded-xl font-medium text-lg flex items-center justify-center shadow-md"
              disabled={loading}
              whileHover={{ scale: 1.03, boxShadow: "0 10px 25px -5px rgba(79, 70, 229, 0.4)" }}
              whileTap={{ scale: 0.98 }}
            >
              {loading ? 'Generating...' : (
                <>
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="mr-2"
                  >
                    <FaRocket />
                  </motion.div> 
                  Generate Content
                </>
              )}
            </motion.button>
          </form>
        </motion.div>

        {error && <ErrorMessage message={error} />}

        {loading && <LoadingState />}

        {!loading && submitted && sections.length > 0 && (
          <motion.div 
            className="mt-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="text-center mb-12"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.div 
                className="inline-block p-3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mb-4 shadow-lg"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ 
                  type: "spring", 
                  stiffness: 260, 
                  damping: 20, 
                  delay: 0.4 
                }}
              >
                <motion.div
                  animate={{ 
                    y: [0, -10, 0],
                    rotate: [0, 10, 0, -10, 0]
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity,
                    repeatType: "reverse" 
                  }}
                >
                  <FaRocket className="text-white text-2xl inline-block" />
                </motion.div>
              </motion.div>
              <motion.h2 
                className="text-3xl font-bold text-gray-800 mb-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                Landing Page Preview
              </motion.h2>
              <motion.p 
                className="text-gray-600"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                This is a preview of your landing page, you can modify it according to your needs
              </motion.p>
            </motion.div>
            <motion.div 
              className="max-w-5xl mx-auto space-y-10 bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-indigo-100"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              {sections.map((section, index) => (
                <SectionPreview key={index} section={section} />
              ))}
            </motion.div>
          </motion.div>
        )}

        {!loading && submitted && sections.length === 0 && !error && (
          <motion.div 
            className="text-center py-16 bg-white/90 backdrop-blur-sm rounded-2xl shadow-md max-w-2xl mx-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div 
              className="inline-block p-4 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full mb-4 shadow-md"
              animate={{ 
                rotate: [0, 10, 0, -10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity,
                repeatType: "reverse" 
              }}
            >
              <FaLightbulb className="text-white text-3xl" />
            </motion.div>
            <motion.p 
              className="text-gray-600 text-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              No content found. Please try again.
            </motion.p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
