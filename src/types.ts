/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface WhatsAppTopic {
  id: string;
  name: string;
  description: string;
  prefilledMessage: string;
  iconName: string;
  badge?: string;
}

export interface InstagramPost {
  id: string;
  imageUrl: string;
  caption: string;
  likes: number;
  comments: number;
  date: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  quickReplies?: { text: string; actionId: string }[];
}
