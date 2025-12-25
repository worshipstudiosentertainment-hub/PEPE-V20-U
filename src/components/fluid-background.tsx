"use client";
import { motion } from 'framer-motion';

const FluidBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-background">
      <motion.div
        className="absolute top-0 left-0 w-1/2 h-1/2 bg-cyan-500/10 dark:bg-cyan-500/10 rounded-full filter blur-3xl opacity-50 dark:opacity-50"
        animate={{
          x: ['-25%', '25%', '-25%'],
          y: ['-25%', '25%', '-25%'],
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0]
        }}
        transition={{
          duration: 40,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-primary/10 dark:bg-primary/10 rounded-full filter blur-3xl opacity-50 dark:opacity-50"
        animate={{
          x: ['25%', '-25%', '25%'],
          y: ['25%', '-25%', '25%'],
          scale: [1.2, 1, 1.2],
          rotate: [0, -90, 0]
        }}
        transition={{
          duration: 45,
          ease: "easeInOut",
          repeat: Infinity,
          delay: 7,
        }}
      />
      <motion.div
        className="absolute bottom-1/4 left-1/4 w-1/3 h-1/3 bg-black/5 rounded-full filter blur-3xl opacity-30"
        animate={{
          x: [50, -50, 50],
          y: [-50, 50, -50],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 35,
          ease: "easeInOut",
          repeat: Infinity,
          delay: 10,
        }}
      />
    </div>
  );
};

export default FluidBackground;
