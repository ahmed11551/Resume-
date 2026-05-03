import React from 'react';
import { motion } from 'motion/react';
import { Calendar, CheckCircle2, Server, Layout, Database, Globe } from 'lucide-react';

const EXPERIENCES = [
  {
    company: 'ГК Т1',
    period: '2024 – н.в.',
    role: 'Ведущий Fullstack-разработчик',
    project: 'Highload-система для госсектора',
    achievements: [
      'Пересобрал монолит на NestJS в микросервисы с RabbitMQ (масштабирование, обработка вебхуков, DLQ, ретраи).',
      'Оптимизация PostgreSQL: снизил время ответа API с 820 мс до 310 мс.',
      'Kubernetes: настроил корректное завершение подов (устранил 502 ошибки).',
      'Производительность: обработка 500–800 запросов/сек без сбоев.',
    ],
    icon: Server,
    color: 'neon-cyan'
  },
  {
    company: 'Ланит',
    period: '2022 – 2023',
    role: 'Fullstack-разработчик',
    project: 'ERP-система для управления ресурсами',
    achievements: [
      'Оптимизация производительности: снизил p99 latency API с 600 мс до 210 мс (clinic.js, 0x, Worker Thread).',
      'Защита от брутфорса: внедрил distributed rate limiter на Redis (leaky bucket).',
      'Фронтенд: динамический дашборд на Vue 3 с графиками.',
    ],
    icon: Database,
    color: 'neon-purple'
  },
  {
    company: 'Inuits (Брюссель)',
    period: '2020 – 2022',
    role: 'Fullstack-разработчик',
    project: 'Логистическая платформа (Европа)',
    achievements: [
      'Оптимизация БД: партиционирование таблицы транзакций (800 ГБ), снижение времени отчётов с 45 мин до 8 сек.',
      'Надёжность очередей: RabbitMQ с подтверждениями, DLX, экспоненциальными ретраями.',
      'Международный опыт: код-ревью на английском, распределённая команда.',
    ],
    icon: Globe,
    color: 'neon-green'
  },
  {
    company: 'WebCraft',
    period: '2016 – 2019',
    role: 'Web-разработчик',
    project: 'Start-career projects',
    achievements: [
      'Старт карьеры, сайты на CMS, работа с легаси, сдача проектов.',
      'Интеграция сторонних API и оптимизация клиентских сайтов.',
    ],
    icon: Layout,
    color: 'gray-500'
  }
];

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-32 px-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-2xl font-black uppercase tracking-tighter">История Проектов</h2>
        <div className="h-[1px] flex-grow mx-6 bg-gradient-to-r from-neon-cyan/30 to-transparent opacity-20"></div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {EXPERIENCES.map((exp, i) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className="neon-border p-8 border-l-[3px] border-l-neon-purple group"
          >
            <div className="flex flex-col md:flex-row justify-between items-start mb-4 gap-2">
              <div>
                <h3 className="text-xl font-black uppercase tracking-tight text-white group-hover:text-neon-purple transition-colors">
                  {exp.company} <span className="text-xs font-mono font-normal text-gray-500 mx-2">—</span> <span className="text-sm font-bold text-neon-purple/70 uppercase">{exp.role}</span>
                </h3>
                <p className="text-sm text-gray-500 font-mono mt-1 opacity-80 uppercase tracking-wider">{exp.project}</p>
              </div>
              <div className="text-[10px] font-mono text-gray-600 uppercase tracking-widest border border-white/5 px-3 py-1 rounded">
                [{exp.period}]
              </div>
            </div>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3 mt-6">
              {exp.achievements.map((achievement, idx) => (
                <li key={idx} className="flex gap-3 text-xs text-gray-400 leading-relaxed font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-neon-purple/30 mt-1.5 shrink-0" />
                  {achievement}
                </li>
              ))}
            </ul>

            <div className="flex justify-between items-center mt-8 pt-4 border-t border-white/5 opacity-40">
              <span className="text-[9px] font-mono uppercase tracking-widest">sys.log_v{i+1}</span>
              <div className="flex gap-2">
                <div className="w-2 h-2 rounded-full bg-neon-cyan" />
                <div className="w-2 h-2 rounded-full bg-neon-purple" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
