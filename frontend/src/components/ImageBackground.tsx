'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const ImageBackground: React.FC = () => {
  // Define an array of circles with fixed values to avoid hydration issues
  const circles = [
    { width: 80, height: 90, left: 5, top: 30, x: 30, y: 20, duration: 20, delay: 0 },
    { width: 70, height: 75, left: 20, top: 25, x: -20, y: 40, duration: 18, delay: 2 },
    { width: 150, height: 75, left: 55, top: 75, x: 40, y: -30, duration: 22, delay: 1 },
    { width: 110, height: 75, left: 10, top: 35, x: -40, y: 20, duration: 25, delay: 3 },
    { width: 145, height: 70, left: 15, top: 55, x: 20, y: -40, duration: 19, delay: 2 },
  ];

  return (
    <div className="fixed inset-0 overflow-hidden -z-10">
      {/* Background image layer */}
      <div className="absolute inset-0 w-full h-full">
        <Image 
          src="/landing-bg.svg" 
          alt="Landing page background" 
          fill 
          priority
          className="object-cover"
        />
      </div>
      
      {/* Animated effects layer */}
      <motion.div 
        className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-500/5 via-transparent to-purple-500/5"
        animate={{
          opacity: [0.3, 0.5, 0.3],
          scale: [1, 1.05, 1]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      />
      
      {/* Additional animated elements */}
      <div className="absolute inset-0">
        {/* Animated circles with fixed values */}
        {circles.map((circle, index) => (
          <motion.div
            key={`circle-${index}`}
            className="absolute rounded-full bg-white/10 backdrop-blur-sm"
            style={{
              width: circle.width,
              height: circle.height,
              left: `${circle.left}%`,
              top: `${circle.top}%`,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: [0, 0.3, 0],
              scale: [0, 1, 0],
              x: [0, circle.x, 0],
              y: [0, circle.y, 0],
            }}
            transition={{
              duration: circle.duration,
              repeat: Infinity,
              delay: circle.delay,
            }}
          />
        ))}
      </div>
      
      {/* Blur effect layer */}
      <div className="absolute inset-0 backdrop-blur-[1px]" />
    </div>
  );
};

export default ImageBackground;