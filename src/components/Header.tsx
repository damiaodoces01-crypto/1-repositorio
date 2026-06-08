/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Instagram, Clock, Menu, X, Check, Copy } from 'lucide-react';
import { WHATSAPP_NUMBER, INSTAGRAM_USERNAME } from '../data';

export default function Header() {
  const [copied, setCopied] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [businessOpen, setBusinessOpen] = useState(true);

  useEffect(() => {
    // Determine if business is open based on hour of the day (8h to 20h)
    const hour = new Date().getHours();
    setBusinessOpen(hour >= 8 && hour < 20);
  }, []);

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(`+55 (11) 99999-9999`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formattedWhatsAppUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=Olá! Vim através do site da DM Express e desejo atendimento.`;

  return (
    <header className="sticky top-0 z-50 bg-slate-950/98 border-b-2 border-slate-900 text-white font-sans">
      {/* Top Banner Alert Info */}
      <div className="bg-orange-600 text-white text-xs font-black uppercase tracking-widest px-12 py-3 flex justify-between items-center select-none">
        <div className="flex items-center gap-2 mx-auto sm:mx-0">
          <Clock className="w-4 h-4" />
          <span>Atendimento: Segunda a Sábado — 08h às 20h</span>
        </div>
        <div className="hidden sm:flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full ${businessOpen ? 'bg-emerald-400 animate-pulse' : 'bg-rose-500'}`} />
          <span className="text-[11px] font-black">
            {businessOpen ? 'Status: Online' : 'FORA DO EXPEDIENTE'}
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Brand Layout */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center font-black text-white italic text-xl shadow-md group-hover:scale-105 transition-transform">
              DM
            </div>
            <div>
              <span className="text-2xl font-black tracking-tighter uppercase">
                DM Express
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 font-black uppercase text-[11px] tracking-widest text-slate-400">
            <a href="#inicio" className="hover:text-orange-500 transition-colors">Início</a>
            <a href="#whatsapp" className="hover:text-orange-500 transition-colors">Serviços</a>
            <a href="#atendimento" className="hover:text-orange-500 transition-colors">Atendimento</a>
            <a href="#instagram" className="hover:text-orange-500 transition-colors">Instagram</a>
            <a href="#faq" className="hover:text-orange-500 transition-colors">Dúvidas</a>
          </nav>

          {/* Action Buttons for social contact */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Instagram Link Button */}
            <a
              href={`https://instagram.com/${INSTAGRAM_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-850 rounded-xl transition-all duration-205 flex items-center gap-2 text-[11px] font-black uppercase tracking-wider border border-slate-800"
              title="Siga no Instagram"
              id="header_instagram_btn"
            >
              <Instagram className="w-4 h-4 text-orange-500" />
              <span>@{INSTAGRAM_USERNAME}</span>
            </a>

            {/* Quick copy phone or launch WhatsApp */}
            <button
              onClick={handleCopyPhone}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-850 rounded-xl transition-all duration-205 text-[11px] font-black tracking-wider uppercase flex items-center gap-2 border border-slate-800"
              title="Copiar número para contato"
              id="header_phone_copy_btn"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                  <span>Atendimento</span>
                </>
              )}
            </button>

            <a
              href={formattedWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-orange-600 hover:bg-orange-500 text-white rounded-xl font-black uppercase text-[11px] tracking-widest transition-all duration-202 shadow-lg shadow-orange-600/10 hover:scale-[1.02] flex items-center gap-2"
              id="header_whatsapp_direct"
            >
              <Phone className="w-4 h-4 text-white fill-current" />
              <span>WhatsApp Direct</span>
            </a>
          </div>

          {/* Mobile hamburger menu toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-400 hover:text-white transition-colors"
              aria-label="Toggle menu"
              id="header_toggle_menu_btn"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-slate-800 bg-slate-900"
          >
            <div className="px-4 pt-2 pb-6 space-y-3">
              <a
                href="#inicio"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-lg text-base font-semibold hover:bg-slate-800 text-slate-200"
              >
                Início
              </a>
              <a
                href="#whatsapp"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-lg text-base font-semibold hover:bg-slate-800 text-slate-200"
              >
                Categorias WhatsApp
              </a>
              <a
                href="#atendimento"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-lg text-base font-semibold hover:bg-slate-800 text-slate-200"
              >
                Atendimento Direto
              </a>
              <a
                href="#instagram"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-lg text-base font-semibold hover:bg-slate-800 text-slate-200"
              >
                Nosso Instagram
              </a>
              <a
                href="#faq"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-lg text-base font-semibold hover:bg-slate-800 text-slate-200"
              >
                Dúvidas Frequentes
              </a>

              <div className="pt-4 border-t border-slate-800 flex flex-col gap-3 font-sans">
                <a
                  href={`https://instagram.com/${INSTAGRAM_USERNAME}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 bg-slate-900 border border-slate-800 rounded-lg text-center text-xs font-black uppercase tracking-wider text-orange-500 hover:bg-slate-850 flex items-center justify-center gap-2"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Siga @{INSTAGRAM_USERNAME}</span>
                </a>
                <a
                  href={formattedWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 bg-orange-600 rounded-lg text-center text-xs font-black uppercase tracking-wider text-white flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 fill-current" />
                  <span>WhatsApp Direto</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
