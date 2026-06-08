/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import WhatsAppTopicSection from './components/WhatsAppTopicSection';
import ContactForm from './components/ContactForm';
import InstagramFeed from './components/InstagramFeed';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-105 selection:bg-amber-500 selection:text-slate-950 scroll-smooth">
      <Header />
      
      <main>
        {/* Animated entering sections */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Hero />
        </motion.div>

        <WhatsAppTopicSection />

        <ContactForm />

        <InstagramFeed />

        <FAQ />
      </main>

      <Footer />
    </div>
  );
}

