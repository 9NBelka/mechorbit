import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqData = [
  {
    question: "Чи потрібні спеціальні камери для AI-контролю?",
    answer: "Ні. MECHorbit сумісна з 95% сучасних IP-камер. Вам не потрібно купувати дороге специфічне обладнання. Ми надамо інструкції з налаштування ваших існуючих камер для роботи з нашою нейромережею."
  },
  {
    question: "Наскільки складно перейти з Excel або іншої CRM?",
    answer: "Ми зробили цей процес максимально безболісним. Наша команда допоможе імпортувати базу клієнтів та історію ремонтів. Інтерфейс MECHorbit інтуїтивно зрозумілий, тому навчання персоналу займає в середньому 2-3 дні."
  },
  {
    question: "Чи підійде система для маленького сервісу (1-2 пости)?",
    answer: "Так. Ви можете почати з базового функціоналу та модуля 'Верифікація' для отримання клієнтів, а повний AI-контроль підключити, коли будете готові до масштабування."
  },
  {
    question: "Як працює B2C додаток для клієнтів?",
    answer: "Клієнти встановлюють додаток 'MECHorbit Driver'. Там вони бачать історію обслуговування, рекомендації та можуть записатися до вас в один клік. Для вас це безкоштовне джерело лояльних клієнтів."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="max-w-3xl mx-auto">
      {faqData.map((item, index) => (
        <div key={index} className="mb-4 bg-brand-900/20 border border-brand-800 rounded-lg overflow-hidden transition-all hover:border-brand-500/50">
          <button
            className="w-full flex justify-between items-center p-5 text-left focus:outline-none"
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
          >
            <span className={`font-semibold text-lg ${openIndex === index ? 'text-brand-400' : 'text-slate-200'}`}>
              {item.question}
            </span>
            {openIndex === index ? (
              <ChevronUp className="text-brand-500" />
            ) : (
              <ChevronDown className="text-slate-500" />
            )}
          </button>
          
          <div 
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="p-5 pt-0 text-slate-400 leading-relaxed border-t border-brand-800/50">
              {item.answer}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};