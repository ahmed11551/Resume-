import React from 'react';
import { motion } from 'motion/react';
import { Code2, Cpu, Database, Zap } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-32 px-6 max-w-6xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-16 items-stretch">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex-1 neon-border p-10 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-5 font-black text-6xl select-none pointer-events-none">ABOUT</div>
          
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-2xl font-black uppercase tracking-tighter">ОБО МНЕ</h2>
            <div className="h-[1px] flex-1 bg-neon-cyan/20 opacity-30" />
          </div>
          
          <div className="space-y-6 text-sm text-gray-400 leading-relaxed font-medium uppercase tracking-tight">
            <p>
              <span className="text-white font-black text-base">8 лет в разработке</span>, последние 5 — плотно с <span className="text-neon-cyan font-mono">Node.js</span> и <span className="text-neon-purple font-mono">TypeScript</span>. 
              Начинал с PHP и фронтенда, но постепенно ушёл в глубину: микросервисы, очереди, высокие нагрузки.
            </p>
            <p>
              Делал ERP для крупного бизнеса, логистику для европейских клиентов, Highload для госсектора. 
              Сильные стороны — проектирование архитектуры с нуля и доведение производительности до адекватных цифр.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-12">
            {[
              { icon: Cpu, label: 'Микросервисы', desc: 'Scalabilty' },
              { icon: Zap, label: 'Highload', desc: 'Performance' },
              { icon: Database, label: 'Архитектура', desc: 'Core Design' },
              { icon: Code2, label: 'Fullstack', desc: 'JS/TS focus' },
            ].map((item, i) => (
              <div 
                key={item.label}
                className="bg-white/5 border border-white/5 p-4 rounded-sm flex items-center gap-4 hover:border-neon-cyan/30 transition-all group"
              >
                <item.icon className="w-5 h-5 text-neon-cyan group-hover:neon-text-cyan transition-all" />
                <div>
                  <div className="font-black text-white text-[10px] uppercase tracking-widest">{item.label}</div>
                  <div className="text-[9px] text-gray-500 uppercase tracking-tighter">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.aside 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:w-80 w-full neon-border p-10 flex flex-col justify-between"
        >
          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-neon-purple mb-8">Career Log</h3>
            
            <div className="space-y-10 relative">
              <div className="absolute left-1 top-0 bottom-0 w-[1px] bg-white/10" />
              
              {[
                { year: '2022 - 2024', event: 'Focus on Node.js/TS, Highload Systems' },
                { year: '2020 - 2022', event: 'International Logistics & ERP' },
                { year: '2016 - 2019', event: 'PHP & Frontend Beginnings' },
              ].map((item, i) => (
                <div key={i} className="relative pl-8">
                  <div className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-neon-purple shadow-[0_0_8px_#BC13FE]" />
                  <div className="text-[10px] font-mono text-neon-purple/50 mb-1">[{item.year}]</div>
                  <div className="text-[11px] font-black text-white uppercase leading-tight tracking-tight">{item.event}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/5 mt-auto">
            <span className="text-[9px] font-mono uppercase text-gray-600 tracking-[0.3em]">Status: active_dev</span>
          </div>
        </motion.aside>
      </div>
    </section>
  );
};
