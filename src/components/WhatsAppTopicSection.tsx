/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Zap, Package, Briefcase, HeartHandshake, ArrowRight, MessageSquareCode } from 'lucide-react';
import { WHATSAPP_TOPICS, WHATSAPP_NUMBER } from '../data';

export default function WhatsAppTopicSection() {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Zap':
        return <Zap className="w-6 h-6 text-orange-500" />;
      case 'Package':
        return <Package className="w-6 h-6 text-orange-500" />;
      case 'Briefcase':
        return <Briefcase className="w-6 h-6 text-orange-500" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-6 h-6 text-orange-500" />;
      default:
        return <MessageSquareCode className="w-6 h-6 text-orange-500" />;
    }
  };

  const handleTopicClick = (prefilledMessage: string) => {
    const encodedText = encodeURIComponent(prefilledMessage);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="whatsapp" className="py-24 bg-slate-950 border-y-2 border-slate-900 text-white relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,_var(--tw-gradient-stops))] from-orange-500/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-orange-500 text-xs font-black uppercase tracking-widest bg-orange-500/10 px-3.5 py-1.5 rounded-full">
            Atendimento Instantâneo
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter text-white">
            Atendimento <span className="text-orange-500">Direto</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Selecione a categoria de atendimento desejada abaixo. Nós já preparamos um modelo de mensagem exclusivo para você iniciar sua conversa sem precisar digitar nada!
          </p>
        </div>

        {/* WhatsApp Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {WHATSAPP_TOPICS.map((topic, idx) => (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              onClick={() => handleTopicClick(topic.prefilledMessage)}
              className="group cursor-pointer bg-slate-900 p-6 sm:p-8 rounded-3xl border-2 border-slate-800 hover:border-orange-500 hover:bg-slate-900/70 transition-all duration-350 flex flex-col justify-between hover:shadow-2xl hover:shadow-orange-500/[0.04]"
              id={`whatsapp_topic_card_${topic.id}`}
            >
              <div className="space-y-4">
                {/* Header of Card */}
                <div className="flex justify-between items-start">
                  <div className="p-3.5 bg-slate-950 rounded-2xl border border-slate-850 group-hover:bg-orange-500/10 group-hover:border-orange-500/20 transition-all">
                    {getIcon(topic.iconName)}
                  </div>
                  {topic.badge && (
                    <span className="text-[9px] uppercase font-black tracking-wider text-white bg-orange-600 px-3 py-1 rounded-full">
                      {topic.badge}
                    </span>
                  )}
                </div>

                {/* Info Text */}
                <div className="space-y-2">
                  <h3 className="text-xl font-bold group-hover:text-orange-500 transition-colors uppercase tracking-tight">
                    {topic.name}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                    {topic.description}
                  </p>
                </div>
              </div>

              {/* Prefilled preview and click trigger */}
              <div className="mt-8 pt-6 border-t border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-slate-500 italic max-w-[70%] truncate">
                  "{topic.prefilledMessage}"
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-black text-orange-500 uppercase tracking-wider group-hover:text-orange-400 group-hover:translate-x-1.5 transition-all">
                  <span>Chamar Agora</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic floating helper banner */}
        <div className="mt-12 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <span className="p-2 bg-emerald-500/20 text-emerald-400 rounded-full text-base">🟢</span>
            <div>
              <p className="text-xs font-bold text-slate-200">Nosso tempo médio de resposta é de apenas 3 minutos no WhatsApp!</p>
              <p className="text-[11px] text-slate-400">Atendentes reais do suporte ao cliente sempre ativos durante o horário comercial.</p>
            </div>
          </div>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs rounded-xl transition-colors shrink-0 uppercase tracking-widest"
          >
            Quero Atendimento Geral 💬
          </a>
        </div>
      </div>
    </section>
  );
}
