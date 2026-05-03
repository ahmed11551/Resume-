import React from 'react';
import { motion } from 'motion/react';
import { Server, Database, MessageSquare, Terminal, Layout, Wrench } from 'lucide-react';

const STACK = [
  {
    category: 'Бэкенд',
    icon: Server,
    color: 'neon-cyan',
    items: ['Node.js', 'NestJS', 'Express', 'Fastify']
  },
  {
    category: 'Базы данных',
    icon: Database,
    color: 'neon-purple',
    items: ['PostgreSQL', 'MongoDB', 'Redis']
  },
  {
    category: 'Очереди',
    icon: MessageSquare,
    color: 'neon-green',
    items: ['RabbitMQ', 'Bull']
  },
  {
    category: 'API Protocols',
    icon: Terminal,
    color: 'white',
    items: ['REST', 'WebSocket']
  },
  {
    category: 'DevOps / Infra',
    icon: Wrench,
    color: 'orange-500',
    items: ['Docker', 'Kubernetes (Base)', 'GitLab CI']
  },
  {
    category: 'Фронтенд',
    icon: Layout,
    color: 'blue-500',
    items: ['React (Next.js)', 'Vue 3 (Nuxt)']
  }
];

export const TechStack: React.FC = () => {
  return (
    <section id="stack" className="py-32 px-6 max-w-6xl mx-auto">
      <div className="flex items-center gap-6 mb-20 justify-end">
        <div className="h-[1px] flex-1 bg-gradient-to-r from-neon-cyan/20 to-transparent opacity-20" />
        <h2 className="text-2xl font-black uppercase tracking-tighter">Стек Технологий</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {STACK.map((group, i) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            viewport={{ once: true }}
            className="neon-border p-8 rounded-sm hover:border-white/20 transition-all group"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded bg-white/5 text-neon-cyan group-hover:neon-text-cyan transition-all">
                <group.icon className="w-5 h-5" />
              </div>
              <h3 className="font-black uppercase tracking-widest text-[10px] text-gray-500 group-hover:text-white transition-colors">{group.category}</h3>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {group.items.map((item) => (
                <div 
                  key={item}
                  title={`Exp in ${item}`}
                  className="bg-white/[0.03] border border-white/[0.05] py-2 px-3 text-[11px] rounded-[2px] text-center text-gray-500 hover:text-neon-green hover:border-neon-green/50 transition-all cursor-crosshair font-mono"
                >
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
