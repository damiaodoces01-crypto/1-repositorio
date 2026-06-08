/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle, ShieldCheck } from 'lucide-react';
import { FAQ_ITEMS } from '../data';

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>('faq_1');

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-slate-950 text-white relative border-b-2 border-slate-900 font-sans">
      <div className="absolute top-0 left-1/4 w-80 h-80 bg-orange-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-orange-500 text-xs font-black uppercase tracking-widest bg-orange-500/10 px-3.5 py-1.5 rounded-full">
            Dúvidas Frequentes
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter text-white">
            FAQ & <span className="text-orange-500">Respostas</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Esclareça suas principais dúvidas sobre transporte de produtos delicados, taxas, prazos e faturamento comercial rapidamente.
          </p>
        </div>

        {/* Collapsible Accordion Grid */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="bg-slate-900 border-2 border-slate-800 rounded-2xl overflow-hidden transition-all duration-300"
              >
                {/* Accordion Trigger Header */}
                <button
                  onClick={() => toggleFAQ(item.id)}
                  className="w-full px-6 py-5 sm:py-6 flex items-center justify-between text-left focus:outline-none hover:bg-slate-850/50 transition-colors cursor-pointer"
                  id={`faq_trigger_${item.id}`}
                >
                  <div className="flex items-start gap-4 pr-4">
                    <HelpCircle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] font-black text-orange-500 uppercase tracking-widest bg-orange-500/10 px-2 py-0.5 rounded-md">
                        {item.category}
                      </span>
                      <h4 className="text-sm sm:text-base font-bold text-white mt-2 leading-snug">
                        {item.question}
                      </h4>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-orange-500' : ''
                    }`}
                  />
                </button>

                {/* Animated Accordion Content Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 sm:pb-7 pt-1 border-t border-slate-800/40 text-xs sm:text-sm text-slate-300 leading-relaxed font-sans pl-14">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Safe quality promise tagline */}
        <div className="mt-12 bg-slate-900/40 p-5 rounded-2xl border-2 border-slate-800/60 flex items-center gap-3.5 max-w-2xl mx-auto">
          <div className="w-9 h-9 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500 shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <p className="text-[11px] text-slate-400 leading-normal">
            Não encontrou sua resposta? Não se preocupe! Chame nossa equipe de atendimento no WhatsApp ou abra um chamado pelo formulário que responderemos em instantes.
          </p>
        </div>

      </div>
    </section>
  );
}
