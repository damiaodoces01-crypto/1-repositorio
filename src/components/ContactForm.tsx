/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Send, User, Phone, Mail, HelpCircle, CheckCircle2, 
  Sparkles, Bot, MessageSquare, ArrowRight, CornerDownLeft 
} from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data';

// Chat message interfaces
interface LocalMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  time: string;
}

export default function ContactForm() {
  // Form submission states
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    email: '',
    assunto: 'atendimento_geral',
    mensagem: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');
  const [validationError, setValidationError] = useState('');

  // Chat simulator states
  const [chatMessages, setChatMessages] = useState<LocalMessage[]>([
    {
      id: 'init_1',
      sender: 'assistant',
      text: 'Olá! Sou o atendente virtual da DM Express. ⚡ Como posso facilitar sua entrega ou pedido hoje?',
      time: 'Agora'
    }
  ]);
  const [userInput, setUserInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat to bottom on changes
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, chatLoading]);

  // Form submit process
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');
    
    if (!formData.nome || !formData.telefone || !formData.mensagem) {
      setValidationError('Por favor, preencha todos os campos obrigatórios (Nome, Telefone e Mensagem).');
      return;
    }

    setSubmitting(true);
    // Simulate real database ticket creation delay
    setTimeout(() => {
      const randomId = 'DM-' + Math.floor(100000 + Math.random() * 900000);
      setTicketId(randomId);
      setSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  // Preset quick responses inside chat
  const handleQuickQuestion = (question: string) => {
    if (chatLoading) return;
    
    const userMsg: LocalMessage = {
      id: `u_${Date.now()}`,
      sender: 'user',
      text: question,
      time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    setChatLoading(true);

    // AI simulation logic
    setTimeout(() => {
      let replyText = '';
      if (question.includes('Preço') || question.includes('Taxa')) {
        replyText = 'Nossas taxas de entrega começam em apenas R$ 10,00 para coletas urbanas locais. Para encomendas especiais ou maiores volumes, os valores dependem da quilometragem exata. Deseja realizar uma simulação direto no WhatsApp?';
      } else if (question.includes('Frágeis') || question.includes('E-commerce') || question.includes('doces') || question.includes('Doces')) {
        replyText = 'Sim, fazemos coletas e entregas ultra seguras de mercadorias delicadas, e-commerce e pacotes em geral! O manuseio é feito em caixas protetoras e bolsas acolchoadas.';
      } else if (question.includes('Tempo') || question.includes('Prazo')) {
        replyText = 'Nosso tempo estimado de coleta é de até 25 minutos após aprovação do pedido. Entregas locais levam em média de 30 a 50 minutos dependendo da distância.';
      } else {
        replyText = 'Claro! Entendi perfeitamente seu interesse. Vou providenciar um atendente especializado para falar com você via WhatsApp. Deseja iniciar a conversa imediatamente?';
      }

      const assistantMsg: LocalMessage = {
        id: `a_${Date.now()}`,
        sender: 'assistant',
        text: replyText,
        time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
      };

      setChatMessages(prev => [...prev, assistantMsg]);
      setChatLoading(false);
    }, 1000);
  };

  // Text message submission inside chat simulator
  const handleSendChatMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || chatLoading) return;

    const messageToSend = userInput;
    setUserInput('');

    const userMsg: LocalMessage = {
      id: `u_${Date.now()}`,
      sender: 'user',
      text: messageToSend,
      time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    setChatLoading(true);

    // Generate responsive reply based on user typing
    setTimeout(() => {
      let replyText = 'Anotado! Suas informações foram enviadas para nosso painel. Para agilizar o atendimento, você também pode clicar no botão verde no topo para falar diretamente com nosso suporte!';
      
      const textLower = messageToSend.toLowerCase();
      if (textLower.includes('preco') || textLower.includes('valor') || textLower.includes('frete') || textLower.includes('taxa')) {
        replyText = 'As taxas variam conforme a distância (km). Coletas locais custam em média R$ 12 a R$ 20. Para um orçamento preciso, nos passe o CEP de origem e destino!';
      } else if (textLower.includes('frágil') || textLower.includes('fragil') || textLower.includes('delicado') || textLower.includes('caixa')) {
        replyText = 'Mercadorias frágeis e encomendas especiais são transportadas com suportes anti-impacto de proteção ativa. Para agendar sua entrega ou tirar dúvidas, chame um de nossos especialistas no WhatsApp!';
      } else if (textLower.includes('local') || textLower.includes('onde') || textLower.includes('endereco') || textLower.includes('area')) {
        replyText = 'Atendemos a região metropolitana inteira, cobrindo um raio de até 50km da nossa central de triagem. Para confirmar cobertura do seu endereço, mande sua localização!';
      }

      const assistantMsg: LocalMessage = {
        id: `a_${Date.now()}`,
        sender: 'assistant',
        text: replyText,
        time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
      };

      setChatMessages(prev => [...prev, assistantMsg]);
      setChatLoading(false);
    }, 1200);
  };

  // Format WhatsApp Link from submitted form
  const getWhatsAppFromForm = () => {
    const assuntoTexto = formData.assunto === 'entregas_urgentes' ? 'E-commerce & Encomendas Frágeis' :
                         formData.assunto === 'entregas_rapidas' ? 'Entrega Comercial' :
                         formData.assunto === 'parcerias' ? 'Planos para Empresas' : 'Atendimento Geral';
                         
    const preMessage = `Olá! Meu nome é ${formData.nome}.\n• Meu contato: ${formData.telefone}\n• Meu e-mail: ${formData.email || 'Não informado'}\n• Assunto: *${assuntoTexto}*\n\n*Mensagem:* ${formData.mensagem}`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(preMessage)}`;
  };

  return (
    <section id="atendimento" className="py-24 bg-slate-900 text-white relative border-b-2 border-slate-950 font-sans">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,_var(--tw-gradient-stops))] from-orange-500/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Module Title */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-orange-500 text-xs font-black uppercase tracking-widest bg-orange-500/10 px-3.5 py-1.5 rounded-full">
            Contato Direto & Suporte
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter text-white">
            Fale com a <span className="text-orange-500">Gente</span>
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Escolha entre enviar um ticket direto para nossos analistas através do formulário ou interagir imediatamente com nosso assistente virtual personalizado.
          </p>
        </div>

        {/* Dual Form + Live Chat Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Panel: Direct Contact Ticket Form (7 Columns) */}
          <div className="lg:col-span-7 bg-slate-950 rounded-3xl border-2 border-slate-800 p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 blur-2xl rounded-full pointer-events-none" />
            
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleFormSubmit} 
                  className="space-y-6"
                >
                  <div className="border-b border-slate-800 pb-4 mb-2">
                    <h3 className="text-lg font-black uppercase tracking-tight text-white flex items-center gap-2">
                      <MessageSquare className="w-5 h-5 text-orange-500" />
                      <span>Abrir Canal de Atendimento</span>
                    </h3>
                  </div>

                  {validationError && (
                    <div className="p-4 bg-rose-950/40 border border-rose-500/30 rounded-xl text-xs text-rose-300 font-bold">
                      ⚠️ {validationError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name Input */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-slate-500" />
                        <span>Seu Nome *</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Nome Completo"
                        value={formData.nome}
                        onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                        className="w-full px-4 py-3.5 bg-slate-900 border border-slate-800 focus:border-orange-500 rounded-xl text-slate-200 text-sm focus:outline-none transition-colors"
                        id="contact_form_name"
                      />
                    </div>

                    {/* Phone Input */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-slate-500" />
                        <span>WhatsApp / Telefone *</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="(DDD) 99999-9999"
                        value={formData.telefone}
                        onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                        className="w-full px-4 py-3.5 bg-slate-900 border border-slate-800 focus:border-orange-500 rounded-xl text-slate-200 text-sm focus:outline-none transition-colors"
                        id="contact_form_phone"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email Input */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-slate-500" />
                        <span>Seu E-mail (Opcional)</span>
                      </label>
                      <input
                        type="email"
                        placeholder="exemplo@gmail.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3.5 bg-slate-900 border border-slate-800 focus:border-orange-500 rounded-xl text-slate-200 text-sm focus:outline-none transition-colors"
                        id="contact_form_email"
                      />
                    </div>

                    {/* Subject Select */}
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                        <HelpCircle className="w-3.5 h-3.5 text-slate-500" />
                        <span>Setor Desejado</span>
                      </label>
                      <select
                        value={formData.assunto}
                        onChange={(e) => setFormData({ ...formData, assunto: e.target.value })}
                        className="w-full px-4 py-3.5 bg-slate-900 border border-slate-800 focus:border-orange-500 rounded-xl text-slate-200 text-sm focus:outline-none transition-colors appearance-none cursor-pointer"
                        id="contact_form_subject"
                      >
                        <option value="atendimento_geral">💬 Suporte & Atendimento Geral</option>
                        <option value="entregas_urgentes">📦 E-commerce & Encomendas Frágeis</option>
                        <option value="entregas_rapidas">🛵 Orçamento de Logística Urgente</option>
                        <option value="parcerias">💼 Empresarial & Contratos</option>
                      </select>
                    </div>
                  </div>

                  {/* Message Textarea */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                      Como podemos ajudar você? *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Descreva seu pedido, CEPs de entrega, produtos ou dúvidas e responderemos rapidamente..."
                      value={formData.mensagem}
                      onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                      className="w-full px-4 py-3.5 bg-slate-900 border border-slate-800 focus:border-orange-500 rounded-xl text-slate-200 text-sm focus:outline-none transition-colors resize-none"
                      id="contact_form_message"
                    />
                  </div>

                  {/* Buttons */}
                  <div className="pt-2 flex flex-col sm:flex-row gap-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 py-4 bg-orange-600 hover:bg-orange-500 text-white rounded-2xl font-black text-xs uppercase tracking-wider transition-all duration-300 shadow-lg shadow-orange-600/10 flex items-center justify-center gap-2 cursor-pointer"
                      id="contact_form_submit_btn"
                    >
                      {submitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Enviando...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Enviar Chamado de Suporte</span>
                        </>
                      )}
                    </button>
                    
                    <a
                      href={getWhatsAppFromForm()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-2xl font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
                      id="contact_form_whatsapp_btn"
                    >
                      <span>Pedir via WhatsApp</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>

                  <p className="text-[10px] text-center text-slate-500">
                    Seus dados estão protegidos sob protocolos de privacidade da DM Express.
                  </p>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-6 flex flex-col justify-center items-center h-full"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border-2 border-emerald-500 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Atendimento Solicitado</span>
                    <h3 className="text-2xl font-black text-white">Seu Ticket foi Gerado!</h3>
                    <p className="text-slate-400 text-xs sm:text-sm max-w-md mx-auto">
                      Sucesso, <span className="font-semibold text-white">{formData.nome}</span>! Nosso sistema registrou sua mensagem. Um atendente de suporte responderá no seu WhatsApp ou e-mail cadastrado.
                    </p>
                  </div>

                  {/* Ticket Details */}
                  <div className="bg-slate-900 border-2 border-slate-800 p-5 rounded-2xl max-w-sm w-full space-y-3 text-left font-mono text-xs text-slate-300">
                    <div className="flex justify-between border-b border-slate-800 pb-2">
                      <span className="text-slate-500">Código Protocolo:</span>
                      <span className="font-bold text-orange-500">{ticketId}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-800 pb-2">
                      <span className="text-slate-500">Contato:</span>
                      <span className="font-semibold">{formData.telefone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Horário Registro:</span>
                      <span>{new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  </div>

                  {/* Ticket Dual Fast Actions */}
                  <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md pt-4">
                    <a
                      href={getWhatsAppFromForm()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs rounded-xl flex items-center justify-center gap-2 hover:scale-[1.01] transition-transform uppercase tracking-wider"
                    >
                      <span>Acelerar via WhatsApp</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-5 py-3.5 bg-slate-900 hover:bg-slate-850 rounded-xl text-xs font-black uppercase tracking-wider text-slate-300 hover:text-white transition-colors"
                    >
                      Enviar Outro Pedido
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Panel: Interactive Virtual Support Chat Simulator (5 Columns) */}
          <div className="lg:col-span-5 bg-gradient-to-b from-slate-950 to-slate-900 rounded-3xl border-2 border-slate-800 flex flex-col justify-between overflow-hidden">
            {/* Chat header area */}
            <div className="p-4 bg-slate-950 border-b border-slate-850 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500">
                    <Bot className="w-5 h-5 text-orange-500" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-slate-950" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-1">
                    <span>Damião AI</span>
                    <Sparkles className="w-3 h-3 text-orange-400 fill-orange-400" />
                  </h4>
                  <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Assistente Ativo</p>
                </div>
              </div>

              {/* Status Indicator pill */}
              <span className="text-[9px] uppercase font-black tracking-widest text-slate-400 border border-slate-800 px-2.5 py-1 rounded-full">
                Simulado
              </span>
            </div>

            {/* Simulated Live Messages Area */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 max-h-[350px] min-h-[300px]">
              {chatMessages.map(msg => (
                <div 
                  key={msg.id} 
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div 
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                      msg.sender === 'user' 
                        ? 'bg-orange-650 text-white font-bold rounded-tr-none' 
                        : 'bg-slate-900 text-slate-200 rounded-tl-none border border-slate-800/80'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[9px] text-slate-500 mt-1 px-1">{msg.time}</span>
                </div>
              ))}

              {chatLoading && (
                <div className="flex flex-col items-start">
                  <div className="max-w-[85%] rounded-2xl rounded-tl-none px-4 py-3 bg-slate-900 border border-slate-800 flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              
              <div ref={chatEndRef} />
            </div>

            {/* Quick Helper Questions Row */}
            <div className="px-4 py-2 border-t border-slate-800/40 bg-slate-950/45 flex flex-wrap gap-1.5 select-none">
              <button
                onClick={() => handleQuickQuestion('Qual o Preço da Taxa?')}
                className="px-2.5 py-1.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-[10px] text-orange-500 font-bold rounded-lg transition-colors"
                id="quick_btn_rate"
              >
                💸 Taxa de Entrega
              </button>
              <button
                onClick={() => handleQuickQuestion('Como é a entrega de itens Frágeis?')}
                className="px-2.5 py-1.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-[10px] text-orange-500 font-bold rounded-lg transition-colors"
                id="quick_btn_sweets"
              >
                📦 Itens Frágeis / E-commerce
              </button>
              <button
                onClick={() => handleQuickQuestion('Qual o Tempo de Entrega?')}
                className="px-2.5 py-1.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-[10px] text-orange-500 font-bold rounded-lg transition-colors"
                id="quick_btn_time"
              >
                ⚡ Prazo de Coleta
              </button>
            </div>

            {/* Chat message inputs */}
            <form onSubmit={handleSendChatMessage} className="p-4 bg-slate-950 border-t border-slate-800 flex items-center gap-2">
              <input
                type="text"
                placeholder="Escreva sua dúvida aqui..."
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                className="flex-1 bg-slate-900 border border-slate-800 focus:border-orange-500 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:ring-0"
                id="chat_input_text"
              />
              <button
                type="submit"
                className="p-3 bg-orange-650 hover:bg-orange-500 text-white rounded-xl transition-all flex items-center justify-center shadow-lg shadow-orange-600/10 active:scale-95"
                title="Enviar mensagem"
                id="chat_send_message_btn"
              >
                <CornerDownLeft className="w-4 h-4 text-white" />
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
