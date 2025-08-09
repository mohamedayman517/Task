'use client';

import React from 'react';
import { motion } from 'framer-motion';

const AnimatedBackground: React.FC = () => {
  // تكوين عناصر الخلفية المتحركة (أشكال هندسية تمثل أفكار وإبداعات)
  const elements = [
    { id: 1, type: 'circle', size: 100, x: '10%', y: '20%', delay: 0, duration: 20 },
    { id: 2, type: 'square', size: 80, x: '70%', y: '15%', delay: 1, duration: 25 },
    { id: 3, type: 'triangle', size: 120, x: '80%', y: '60%', delay: 0.5, duration: 22 },
    { id: 4, type: 'circle', size: 60, x: '30%', y: '70%', delay: 1.5, duration: 18 },
    { id: 5, type: 'square', size: 50, x: '60%', y: '80%', delay: 2, duration: 23 },
    { id: 6, type: 'triangle', size: 90, x: '20%', y: '40%', delay: 0.7, duration: 19 },
    { id: 7, type: 'circle', size: 40, x: '50%', y: '30%', delay: 1.2, duration: 21 },
  ];

  return (
    <div className="fixed inset-0 overflow-hidden -z-10">
      {/* طبقة التدرج اللوني للخلفية */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 via-purple-50 to-blue-100 opacity-80" />
      
      {/* العناصر المتحركة */}
      {elements.map((element) => {
        // تحديد الشكل المناسب لكل عنصر
        let shape;
        if (element.type === 'circle') {
          shape = (
            <motion.div
              className="rounded-full bg-gradient-to-r from-indigo-300 to-purple-300 opacity-20"
              style={{ width: element.size, height: element.size }}
            />
          );
        } else if (element.type === 'square') {
          shape = (
            <motion.div
              className="bg-gradient-to-r from-blue-300 to-indigo-300 opacity-20"
              style={{ width: element.size, height: element.size }}
            />
          );
        } else if (element.type === 'triangle') {
          // إنشاء مثلث باستخدام الحدود
          shape = (
            <motion.div
              className="opacity-20"
              style={{
                width: 0,
                height: 0,
                borderLeft: `${element.size / 2}px solid transparent`,
                borderRight: `${element.size / 2}px solid transparent`,
                borderBottom: `${element.size}px solid rgba(168, 85, 247, 0.4)`,
              }}
            />
          );
        }

        return (
          <motion.div
            key={element.id}
            className="absolute"
            style={{ left: element.x, top: element.y }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              duration: 1.5, 
              delay: element.delay,
              ease: 'easeOut'
            }}
          >
            {/* تحريك العنصر في مسار دائري */}
            <motion.div
              animate={{
                rotate: 360,
                y: [0, 30, 0, -30, 0],
                x: [0, 30, 0, -30, 0],
              }}
              transition={{
                rotate: {
                  duration: element.duration,
                  repeat: Infinity,
                  ease: 'linear',
                },
                y: {
                  duration: element.duration / 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                },
                x: {
                  duration: element.duration / 1.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
              }}
            >
              {shape}
            </motion.div>
          </motion.div>
        );
      })}

      {/* إضافة تأثير الضباب للخلفية */}
      <div className="absolute inset-0 backdrop-blur-[100px]" />
    </div>
  );
};

export default AnimatedBackground;