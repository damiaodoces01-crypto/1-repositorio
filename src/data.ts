/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { WhatsAppTopic, FAQItem } from './types';

export const WHATSAPP_NUMBER = '5511999999999'; // Modificável pelo usuário
export const INSTAGRAM_USERNAME = 'dm.express.delivery';

export const WHATSAPP_TOPICS: WhatsAppTopic[] = [
  {
    id: 'entregas_rapidas',
    name: '🎯 Entrega Expressa Comercial',
    description: 'Buscamos e entregamos documentos, pacotes ou produtos em minutos com total segurança.',
    prefilledMessage: 'Olá! Gostaria de cotar uma entrega expressa para hoje. Como funciona seus valores e tempo de retirada?',
    iconName: 'Zap',
    badge: 'Popular'
  },
  {
    id: 'entregas_urgentes',
    name: '📦 E-commerce & Encomendas Frágeis',
    description: 'Transporte cuidadoso e expresso de produtos eletrônicos, vestuário, e-commerce e pacotes delicados.',
    prefilledMessage: 'Olá! Gostaria de cotar o frete para distribuição de encomendas do meu e-commerce com segurança e agilidade.',
    iconName: 'Package',
    badge: 'Recomendado'
  },
  {
    id: 'parcerias',
    name: '💼 Planos & Contratos para Empresas',
    description: 'Logística integrada frequente para e-commerces, restaurantes, lojas e escritórios.',
    prefilledMessage: 'Olá! Sou lojista e tenho interesse em fechar uma parceria de entregas recorrentes com a DM Express. Vocês possuem tabela especial?',
    iconName: 'Briefcase'
  },
  {
    id: 'atendimento_geral',
    name: '💬 Atendimento & Suporte Direto',
    description: 'Dúvidas sobre faturamento, reclamações, feedback ou parcerias pontuais de marketing.',
    prefilledMessage: 'Olá, equipe DM Express! Preciso de ajuda ou informações extras sobre um serviço de suporte ao cliente.',
    iconName: 'HeartHandshake'
  }
];


export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq_1',
    category: 'Geral',
    question: 'Qual é o horário de atendimento e funcionamento?',
    answer: 'Nosso atendimento via canais virtuais funciona de Segunda a Sábado, das 08h às 20h. As coletas agendadas corporativas podem acontecer em finais de semana ou horários especiais mediante aviso prévio.'
  },
  {
    id: 'faq_2',
    category: 'Entregas',
    question: 'Como é calculada a taxa de entrega?',
    answer: 'A nossa taxa é baseada unicamente na distância em quilômetros (km) entre o ponto de partida e destino final, além do formato (urgente ou agendada). Insira os dados no nosso formulário ou fale conosco no WhatsApp para obter cálculo preciso.'
  },
  {
    id: 'faq_3',
    category: 'Segurança',
    question: 'Como garantem a integridade de mercadorias frágeis?',
    answer: 'Nossos entregadores são rigorosamente treinados nos sitemas de manuseio e amarração de mercadorias. Utilizamos mochilas térmicas especiais e caixas de proteção anti-impacto (baú).'
  },
  {
    id: 'faq_4',
    category: 'Pagamentos',
    question: 'Quais as formas de pagamento aceitas?',
    answer: 'Aceitamos PIX instantâneo, Cartões de Crédito e Débito via maquininha na entrega, e faturamento mensal exclusivo para empresas sob contrato assinado.'
  }
];
