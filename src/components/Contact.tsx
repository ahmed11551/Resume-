import React from 'react';
import { motion } from 'motion/react';
import { Mail, MessageCircle, Github, Globe } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <footer id="contact" className="py-32 px-6 relative border-t border-white/5">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="neon-border rounded-sm p-12 md:p-20 relative overflow-hidden"
        >
          {/* Decorative glows */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-neon-cyan/10 blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-neon-purple/10 blur-3xl translate-x-1/2 translate-y-1/2" />

          <span className="text-[10px] font-mono tracking-[0.5em] text-neon-cyan opacity-50 uppercase block mb-6">READY_FOR_HIRE // GLOBAL</span>
          <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter uppercase leading-none">КОНТАКТЫ<span className="text-neon-cyan">.</span></h2>
          <p className="text-gray-500 text-xs md:text-sm mb-12 uppercase tracking-[0.2em] font-mono">Connect through the secure protocols below</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
            <a 
              href="https://t.me/SebievTL"
              target="_blank"
              className="flex items-center justify-between p-6 rounded-sm bg-white/[0.02] border border-white/5 hover:border-neon-purple/50 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded bg-neon-purple/5 text-neon-purple">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-[9px] uppercase tracking-widest text-gray-600 font-bold">Telegram</div>
                  <div className="font-black text-lg tracking-tight text-white/90">@SebievTL</div>
                </div>
              </div>
              <Github className="w-4 h-4 text-gray-700 group-hover:text-neon-purple transition-colors" />
            </a>
            
            <a 
              href="mailto:Ahmed1155@mail.ru"
              className="flex items-center justify-between p-6 rounded-sm bg-white/[0.02] border border-white/5 hover:border-neon-cyan/50 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded bg-neon-cyan/5 text-neon-cyan">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-[9px] uppercase tracking-widest text-gray-600 font-bold">Email</div>
                  <div className="font-black text-lg tracking-tight text-white/90 italic">Ahmed1155@mail.ru</div>
                </div>
              </div>
              <Globe className="w-4 h-4 text-gray-700 group-hover:text-neon-cyan transition-colors" />
            </a>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-12 border-t border-white/5 opacity-40 font-mono text-[10px]">
            <div className="tracking-widest uppercase">© 2026 AHMED_DEV. ALL RIGHTS RESERVED.</div>
            <div className="flex gap-4">
              <span>STATUS: ONLINE</span>
              <span>VER: 3.0.4</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};
