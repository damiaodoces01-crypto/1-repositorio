/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Zap, ShieldCheck, HeartHandshake, PhoneIcon, ArrowDownCircle } from 'lucide-react';
import dmLogo from '../assets/images/dm_express_logo_1780593554659.png';
import dmBanner from '../assets/images/delivery_hero_branding_1780594508706.png';
import { WHATSAPP_NUMBER } from '../data';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', sharpness: 100, stiffness: 80 }
    }
  };

  const formattedWhatsAppUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=Olá! Quero solicitar uma entrega com a DM Express.`;

  return (
    <section id="inicio" className="relative min-h-[90vh] bg-slate-950 text-white overflow-hidden py-16 lg:py-24 flex items-center">
      {/* Dynamic Background Accents & Bold Background Decors */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-orange-500/10 via-slate-950/90 to-slate-950 z-0 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[150px] sm:text-[230px] md:text-[320px] font-black text-slate-900/40 text-stroke-outline leading-none select-none z-0 pointer-events-none italic">
        FAST
      </div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-orange-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text content card (6 Cols) */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-8 text-center lg:text-left"
          >
            {/* Super Header Tag */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold tracking-wider uppercase">
              <Zap className="w-3.5 h-3.5 fill-amber-400" />
              <span>Rápido • Seguro • Comprometido</span>
            </motion.div>

            {/* Captivating Heading */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[100px] xl:text-[110px] leading-[0.9] font-black uppercase tracking-tighter text-white">
                Logística <br />
                <span className="text-orange-500 block sm:inline">Ultra Rápida.</span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-350 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed">
                Na <span className="text-white font-bold underline decoration-orange-500 underline-offset-4 decoration-4">DM Express</span>, transportamos seus produtos, documentos de escritório ou delícias com suspensão segura, agilidade ultra expressa e atendimento integral via WhatsApp.
              </p>
            </motion.div>

            {/* Hero Quick Action Buttons */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#atendimento"
                className="w-full sm:w-auto px-8 py-4 bg-orange-600 hover:bg-orange-500 text-white rounded-2xl font-black uppercase text-xs tracking-wider shadow-xl shadow-orange-600/20 hover:shadow-orange-600/35 transition-all duration-300 hover:scale-[1.03] text-center flex items-center justify-center gap-2.5"
                id="hero_atendimento_cta"
              >
                <span>Iniciar Atendimento Direto</span>
                <span className="text-lg">⚡</span>
              </a>
              <a
                href={formattedWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-slate-900 border-2 border-slate-800 hover:border-orange-500/50 text-slate-200 rounded-2xl font-black uppercase text-xs tracking-wider transition-all duration-200 hover:scale-[1.01] text-center flex items-center justify-center gap-2"
                id="hero_whatsapp_cta"
              >
                <PhoneIcon className="w-4 h-4 text-emerald-400 fill-emerald-400/20" />
                <span>Pedir no WhatsApp</span>
              </a>
            </motion.div>

            {/* Feature Badges Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-3 gap-3 pt-6 max-w-md mx-auto lg:mx-0 font-sans">
              <div className="flex flex-col items-center lg:items-start p-4 bg-slate-900/60 rounded-xl border-2 border-slate-800 transition-all hover:bg-slate-900 hover:border-orange-500/35">
                <span className="text-2xl sm:text-3xl font-black text-orange-500 tracking-tighter uppercase italic">25min</span>
                <span className="text-[9px] text-slate-400 uppercase font-black tracking-widest mt-1">Tempo Coleta</span>
              </div>
              <div className="flex flex-col items-center lg:items-start p-4 bg-slate-900/60 rounded-xl border-2 border-slate-800 transition-all hover:bg-slate-900 hover:border-orange-500/35">
                <span className="text-2xl sm:text-3xl font-black text-orange-500 tracking-tighter uppercase italic">100%</span>
                <span className="text-[9px] text-slate-400 uppercase font-black tracking-widest mt-1">Segurança</span>
              </div>
              <div className="flex flex-col items-center lg:items-start p-4 bg-slate-900/60 rounded-xl border-2 border-slate-800 transition-all hover:bg-slate-900 hover:border-orange-500/35">
                <span className="text-2xl sm:text-3xl font-black text-orange-500 tracking-tighter uppercase italic">+15k</span>
                <span className="text-[9px] text-slate-400 uppercase font-black tracking-widest mt-1">Concluídas</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Visual Showcase Block (5 Cols) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: 'spring' }}
            className="lg:col-span-5 relative"
          >
            {/* Glowing Halo frame */}
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/20 via-orange-500/10 to-transparent blur-3xl -z-10 rounded-full" />

            {/* Custom Banner Framing UI */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-slate-800 bg-slate-900 group">
              <div className="relative aspect-video sm:aspect-square md:aspect-video lg:aspect-[4/3] w-full overflow-hidden bg-slate-900">
                <img
                  src={dmBanner}
                  alt="Serviço Premium DM Express"
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating overlay chip with logo */}
                <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-slate-700/60 flex items-center gap-2">
                  <img
                    src={dmLogo}
                    alt="Logo"
                    className="w-5 h-5 object-contain"
                    referrerPolicy="no-referrer"
                  />
                  <span className="text-xs font-bold text-orange-500 tracking-widest uppercase">DM EXPRESS</span>
                </div>

                {/* Bottom decorative bar */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent p-6 flex items-end">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center font-bold text-slate-950 text-base shadow-lg shadow-orange-500/20">
                      ★
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white leading-tight">Nota 4.9 no Google</h4>
                      <p className="text-[11px] text-slate-300">Baseado em avaliações reais de clientes</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Small hovering Badge */}
            <div className="absolute -bottom-6 -right-2 bg-slate-900 border border-slate-700 p-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce shadow-orange-500/5" style={{ animationDuration: '4s' }}>
              <div className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center text-slate-950">
                <ShieldCheck className="w-5 h-5 text-slate-950 fill-white" />
              </div>
              <div>
                <p className="text-xs font-black text-white leading-none">Seguro Total</p>
                <span className="text-[10px] text-slate-400">Embalagem lacrada inclusa</span>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Scroll action text */}
        <div className="flex justify-center pt-16">
          <a href="#whatsapp" className="inline-flex flex-col items-center gap-2 text-xs text-slate-400 hover:text-orange-500 transition-colors py-2 group">
            <span>Explorar Serviços e Atendimento</span>
            <ArrowDownCircle className="w-4 h-4 animate-bounce text-orange-500 group-hover:scale-110 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
