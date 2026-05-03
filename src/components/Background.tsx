import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';

export const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-dark-bg">
      {/* Radial gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,#1a1b26,transparent)] opacity-40" />
      
      {/* Sophisticated grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.05]" 
        style={{ 
          backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Decorative cyber elements */}
      <div className="absolute top-0 right-0 p-10 opacity-10 font-mono text-[10px] uppercase tracking-[0.5em] vertical-rl h-full text-neon-cyan leading-none select-none pointer-events-none">
        01011001 01000111 01000100 01010010 01000001 01010011 01001001 01001100
      </div>
      
      {/* Subtle Glows */}
      <motion.div 
        animate={{ 
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
        }}
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-neon-cyan/10 blur-[150px]"
      />
      <motion.div 
        animate={{ 
          opacity: [0.03, 0.07, 0.03],
        }}
        transition={{ 
          duration: 12,
          repeat: Infinity,
          delay: 4
        }}
        className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-neon-purple/10 blur-[200px]"
      />
    </div>
  );
};
