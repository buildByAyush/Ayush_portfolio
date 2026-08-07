import React from 'react';
import { motion } from 'motion/react';

export const BackgroundPattern: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/40 via-transparent to-indigo-50/40 dark:from-blue-900/10 dark:via-transparent dark:to-indigo-900/10 mix-blend-multiply dark:mix-blend-screen" />
      
      <motion.div
        className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-300/20 dark:bg-blue-900/20 blur-[120px]"
        animate={{
          x: ['0%', '50%', '0%'],
          y: ['0%', '20%', '0%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      
      <motion.div
        className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-300/20 dark:bg-indigo-900/20 blur-[120px]"
        animate={{
          x: ['0%', '-50%', '0%'],
          y: ['0%', '-20%', '0%'],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
};
