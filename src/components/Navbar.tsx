import React from 'react';
import { motion } from 'motion/react';

const NAV_LINKS = [
  { name: 'Обо мне', href: '#about' },
  { name: 'Опыт', href: '#experience' },
  { name: 'Стек', href: '#stack' },
  { name: 'Контакты', href: '#contact' },
];

export const Navbar: React.FC = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center p-6"
    >
      <div className="glass-card rounded-full px-8 py-3 flex items-center gap-8 shadow-2xl">
        <a href="#" className="font-mono text-neon-cyan font-bold tracking-widest text-lg hover:neon-text-cyan transition-all">
          AHMED.DEV
        </a>
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.href}
              href={link.href}
              className="text-xs uppercase tracking-widest font-semibold hover:text-neon-cyan transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </motion.nav>
  );
};
