import React from 'react';
import { motion } from 'motion/react';
import { Mail, MessageCircle, ArrowRight } from 'lucide-react';

const TAGS = ['#удаленка', '#fullstack', '#javascript', '#nodejs', '#typescript', '#react', '#vuejs', '#backend'];

export const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center pt-20 px-6 relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10 max-w-5xl"
      >
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 mb-6"
        >
          <span className="text-[10px] font-mono tracking-[0.4em] text-neon-cyan opacity-70 uppercase">system.identity_v3</span>
          <div className="h-[1px] w-12 bg-neon-cyan/30" />
        </motion.div>
        
        <h1 className="text-6xl md:text-9xl font-black mb-4 tracking-tighter uppercase leading-none">
          АХМЕД<span className="text-neon-cyan neon-text-cyan">.</span>
        </h1>
        
        <h2 className="text-sm md:text-base font-mono text-gray-500 mb-8 tracking-[0.2em] uppercase max-w-2xl mx-auto">
          Fullstack-разработчик <span className="text-neon-cyan/40">::</span> (Бэкенд — Основное)
        </h2>

        <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-2xl mx-auto">
          {TAGS.map((tag, i) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 * i }}
              className="tag hover:bg-neon-cyan hover:text-black transition-all cursor-default"
            >
              {tag}
            </motion.span>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-16 max-w-4xl mx-auto border-y border-white/5 py-10">
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-500 uppercase tracking-tighter opacity-50 mb-1">Возраст</span>
            <span className="text-2xl font-black text-white">27 Лет</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-500 uppercase tracking-tighter opacity-50 mb-1">Опыт</span>
            <span className="text-2xl font-black text-white">8 Лет</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-500 uppercase tracking-tighter opacity-50 mb-1">Зарплата</span>
            <span className="text-2xl font-black text-neon-cyan neon-text-cyan">от $3000</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-500 uppercase tracking-tighter opacity-50 mb-1">Занятость</span>
            <span className="text-2xl font-black text-white">Полная</span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <a 
            href="mailto:Ahmed1155@mail.ru" 
            className="group flex items-center gap-3 px-8 py-3 rounded-lg border border-neon-cyan/20 bg-neon-cyan/5 hover:bg-neon-cyan hover:text-black transition-all font-bold tracking-tight text-sm"
          >
            <Mail className="w-4 h-4" />
            Ahmed1155@mail.ru
          </a>
          <a 
            href="https://t.me/SebievTL" 
            target="_blank"
            className="group flex items-center gap-3 px-8 py-3 rounded-lg border border-neon-purple/20 bg-neon-purple/5 text-neon-purple hover:bg-neon-purple hover:text-white transition-all font-bold tracking-tight text-sm"
          >
            <MessageCircle className="w-4 h-4" />
            @SebievTL
          </a>
        </div>
      </motion.div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
        <ArrowRight className="w-4 h-4 rotate-90" />
      </motion.div>
    </section>
  );
};
