import React, { useState, useEffect } from 'react';
import { Bot, FileText, Menu, X, Sparkles, Mail, User, BookOpen, Cpu, Users, ChevronRight } from 'lucide-react';

interface NavbarProps {
  onOpenAIChat: () => void;
  lang: 'vi' | 'en';
  setLang: (l: 'vi' | 'en') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAIChat, lang, setLang }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['hero', 'about', 'research', 'projects', 'leadership', 'skills', 'contact'];
      const scrollPos = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'about', label: lang === 'vi' ? 'Giới Thiệu' : 'About', icon: User },
    { id: 'research', label: lang === 'vi' ? 'Nghiên Cứu' : 'Research', icon: BookOpen },
    { id: 'projects', label: lang === 'vi' ? 'Dự Án' : 'Projects', icon: Cpu },
    { id: 'leadership', label: lang === 'vi' ? 'Lãnh Đạo' : 'Leadership', icon: Users },
    { id: 'skills', label: lang === 'vi' ? 'Kỹ Năng & CV' : 'Skills & CV', icon: FileText },
    { id: 'contact', label: lang === 'vi' ? 'Liên Hệ' : 'Contact', icon: Mail },
  ];

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-900/90 backdrop-blur-md border-b border-slate-800/80 shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand & Status */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-indigo-600 flex items-center justify-center font-bold text-white text-lg shadow-md shadow-cyan-500/20 border border-cyan-400/30">
              MH
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-slate-100 text-base sm:text-lg tracking-tight">
                  Nguyễn Minh Hoàng
                </span>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5 animate-pulse"></span>
                  IUH Senior Student
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono hidden md:block">
                Data Science & AI Researcher
              </p>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2 bg-slate-800/50 p-1.5 rounded-full border border-slate-700/50">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs lg:text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-cyan-500 text-slate-950 font-semibold shadow-md shadow-cyan-500/20'
                      : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{link.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Language Switcher */}
            <button
              onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')}
              className="px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs text-slate-300 font-mono hover:border-slate-600 hover:text-white transition-colors"
              title="Chuyển đổi ngôn ngữ / Switch Language"
            >
              {lang === 'vi' ? '🇻🇳 VI' : '🇬🇧 EN'}
            </button>

            {/* Ask AI Twin Button */}
            <button
              onClick={onOpenAIChat}
              className="group relative inline-flex items-center space-x-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white text-xs sm:text-sm font-medium shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-300 animate-spin-slow" />
              <span className="hidden xs:inline">Hỏi AI Twin</span>
              <span className="xs:hidden">AI Twin</span>
              <Bot className="w-3.5 h-3.5 sm:w-4 sm:h-4 opacity-80" />
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 p-3 rounded-2xl bg-slate-900/95 border border-slate-800 backdrop-blur-xl shadow-2xl animate-fade-in">
            <div className="grid grid-cols-2 gap-2 mb-3">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className="flex items-center space-x-2 p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/50 text-left text-xs text-slate-200 hover:bg-slate-700"
                  >
                    <Icon className="w-4 h-4 text-cyan-400" />
                    <span>{link.label}</span>
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAIChat();
              }}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-indigo-600 text-white font-medium text-xs flex items-center justify-center space-x-2"
            >
              <Bot className="w-4 h-4" />
              <span>Trò chuyện trực tiếp với AI Twin của Hoàng</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
