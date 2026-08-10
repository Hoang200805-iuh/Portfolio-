import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Research } from './components/Research';
import { Projects } from './components/Projects';
import { Leadership } from './components/Leadership';
import { Skills, CVModal } from './components/Skills';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AITwinChatModal } from './components/AITwinChatModal';

export default function App() {
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);
  const [isCVModalOpen, setIsCVModalOpen] = useState(false);
  const [lang, setLang] = useState<'vi' | 'en'>('vi');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950">
      
      {/* Fixed Sticky Header */}
      <Navbar
        onOpenAIChat={() => setIsAIChatOpen(true)}
        lang={lang}
        setLang={setLang}
      />

      {/* Main Portfolio Content */}
      <main>
        <Hero
          onOpenAIChat={() => setIsAIChatOpen(true)}
          onOpenCVModal={() => setIsCVModalOpen(true)}
          lang={lang}
        />

        <About lang={lang} />

        <Research lang={lang} />

        <Projects lang={lang} />

        <Leadership lang={lang} />

        <Skills
          onOpenCVModal={() => setIsCVModalOpen(true)}
          lang={lang}
        />

        <Contact lang={lang} />
      </main>

      {/* Footer */}
      <Footer />

      {/* AI Assistant Chat Modal */}
      <AITwinChatModal
        isOpen={isAIChatOpen}
        onClose={() => setIsAIChatOpen(false)}
      />

      {/* CV Preview & Download Modal */}
      <CVModal
        isOpen={isCVModalOpen}
        onClose={() => setIsCVModalOpen(false)}
      />

    </div>
  );
}
