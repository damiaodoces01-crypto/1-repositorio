/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Instagram, Phone, Mail, MapPin, ExternalLink, ShieldCheck } from 'lucide-react';
import { WHATSAPP_NUMBER, INSTAGRAM_USERNAME } from '../data';
import dmLogo from '../assets/images/dm_express_logo_1780593554659.png';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const formattedWhatsAppUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=Olá! Preciso de atendimento sobre entregas da DM Express.`;

  return (
    <footer className="bg-slate-950 text-white border-t-2 border-slate-900 pt-16 pb-8 text-sm relative overflow-hidden font-sans">
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-orange-500/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Split Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-slate-900">
          
          {/* Col 1: Brand & Bio (4 Columns) */}
          <div className="md:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-orange-600 flex items-center justify-center font-black text-white">
                DM
              </div>
              <span className="text-lg font-black uppercase tracking-tight text-white">
                DM Express
              </span>
            </div>
            
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm font-sans">
              Sua melhor solução em entregas rápidas urbanas e transporte de produtos de alto requinte ou confeitaria no mesmo dia. Rapidez, segurança e atendimento humanizado.
            </p>

            <div className="flex items-center gap-2">
              <a
                href={formattedWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-900 hover:bg-slate-850 hover:text-emerald-400 rounded-lg border border-slate-800 transition-colors"
                title="Fale no WhatsApp"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={`https://instagram.com/${INSTAGRAM_USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-slate-900 hover:bg-slate-850 hover:text-orange-500 rounded-lg border border-slate-800 transition-colors"
                title="Siga no Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Shortcuts (3 Columns) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-orange-500">Navegação Rápida</h4>
            <ul className="space-y-2.5 text-xs text-slate-400 font-sans">
              <li>
                <a href="#inicio" className="hover:text-orange-500 transition-colors font-bold uppercase tracking-wider text-[10px]">Voltar ao Topo</a>
              </li>
              <li>
                <a href="#whatsapp" className="hover:text-orange-500 transition-colors font-bold uppercase tracking-wider text-[10px]">Serviços WhatsApp</a>
              </li>
              <li>
                <a href="#atendimento" className="hover:text-orange-500 transition-colors font-bold uppercase tracking-wider text-[10px]">Chat & Atendimento Direto</a>
              </li>
              <li>
                <a href="#instagram" className="hover:text-orange-500 transition-colors font-bold uppercase tracking-wider text-[10px] flex items-center gap-1">
                  <span>Nosso Instagram</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-orange-500 transition-colors font-bold uppercase tracking-wider text-[10px]">Perguntas Frequentes</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact & Logistics Headquarters (5 Columns) */}
          <div className="md:col-span-5 space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-orange-500">Contato & Localização</h4>
            
            <ul className="space-y-3.5 text-xs text-slate-400 font-sans">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                <span>Rua das Coletas Expressas, 1200 — Jardim Paulista, São Paulo - SP</span>
              </li>

              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-slate-500 shrink-0" />
                <span>+55 (11) 99999-9999 — Suporte Geral</span>
              </li>

              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-slate-500 shrink-0" />
                <span>damiaodoces01@gmail.com</span>
              </li>
            </ul>

            {/* Quality badge wrapper */}
            <div className="bg-slate-900 border-2 border-slate-800 max-w-sm rounded-xl p-3 flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-emerald-400 fill-emerald-500/10 shrink-0" />
              <div>
                <p className="text-[10px] font-black uppercase text-slate-300 leading-none">Segurança Operacional Ativa</p>
                <span className="text-[9px] text-slate-500">Entregadores cadastrados, rastreados e verificados.</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright area */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 select-none">
          <p>© {currentYear} DM Express Servicos e Logistica. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <span>Privacidade</span>
            <span>Termos de Uso</span>
            <span className="text-slate-600">Desenvolvido para DM Express</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
