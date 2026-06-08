/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Instagram, ArrowUpRight, Copy, Check } from 'lucide-react';
import { INSTAGRAM_USERNAME } from '../data';

export default function InstagramFeed() {
  const [copied, setCopied] = useState(false);

  const handleCopyUser = () => {
    navigator.clipboard.writeText(`@${INSTAGRAM_USERNAME}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="instagram" className="py-20 bg-slate-950 text-white relative font-sans overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-orange-500/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        
        {/* Section Header */}
        <div className="space-y-6 max-w-xl mx-auto">
          <span className="text-orange-500 text-xs font-black uppercase tracking-widest bg-orange-500/10 px-3.5 py-1.5 rounded-full inline-block">
            Siga Nossa Rotina
          </span>
          <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tighter text-white">
            Nosso <span className="text-orange-500">Instagram</span>
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Acompanhe nossas novidades, avisos de atendimento e a rotina diária das nossas coletas e entregas rápidas diretamente no Instagram oficial!
          </p>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          {/* Copy Username Button */}
          <button
            onClick={handleCopyUser}
            className="w-full sm:w-auto px-6 py-4 bg-slate-900 hover:bg-slate-850 rounded-2xl border border-slate-800 text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
            title="Copiar usuário @instagram"
            id="instagram_copy_user_btn"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-400">@{INSTAGRAM_USERNAME} Copiado!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-slate-400" />
                <span>@{INSTAGRAM_USERNAME}</span>
              </>
            )}
          </button>

          {/* Direct Instagram Link */}
          <a
            href={`https://instagram.com/${INSTAGRAM_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 bg-orange-600 hover:bg-orange-500 text-white font-black uppercase text-sm tracking-wider rounded-2xl flex items-center justify-center gap-2 transition-transform hover:scale-[1.02] shadow-lg shadow-orange-600/15"
            id="instagram_direct_link_cta"
          >
            <Instagram className="w-5 h-5" />
            <span>Visitar Perfil</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
