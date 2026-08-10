import React from 'react';
import { HERO_DATA, METRIC_STATS } from '../data/portfolioData';
import { BookOpen, FileText, Mail, Sparkles, Award, ArrowUpRight, GraduationCap, Code2, LineChart, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onOpenAIChat: () => void;
  onOpenCVModal: () => void;
  lang: 'vi' | 'en';
}

export const Hero: React.FC<HeroProps> = ({ onOpenAIChat, onOpenCVModal, lang }) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex flex-col justify-center overflow-hidden bg-slate-950 text-slate-100">
      {/* Subtle Background Glow Elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-20 left-10 w-[300px] h-[300px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Copy & Value Proposition */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Status Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono bg-cyan-950/80 text-cyan-300 border border-cyan-800/60 shadow-sm">
                <GraduationCap className="w-3.5 h-3.5 mr-1.5 text-cyan-400" />
                IUH Senior Student - Data Science
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono bg-indigo-950/80 text-indigo-300 border border-indigo-800/60 shadow-sm">
                <Award className="w-3.5 h-3.5 mr-1.5 text-indigo-400" />
                Google Student Ambassador
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono bg-emerald-950/80 text-emerald-300 border border-emerald-800/60 shadow-sm">
                <CheckCircle2 className="w-3.5 h-3.5 mr-1.5 text-emerald-400" />
                Accepted VQA Paper Author
              </span>
            </div>

            {/* Name & Main Headline */}
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-slate-200 to-slate-400">
                  {HERO_DATA.name}
                </span>
                <span className="block mt-2 text-2xl sm:text-3xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 font-bold">
                  {HERO_DATA.headline}
                </span>
              </h1>
            </div>

            {/* Subheadline / Value Prop Description */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal max-w-2xl">
              {HERO_DATA.tagline}
            </p>

            {/* Key Identities Pills Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-2 gap-2.5 pt-2 max-w-xl">
              <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800/80 flex items-center space-x-2.5">
                <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-200">VQA Researcher</div>
                  <div className="text-[11px] text-slate-400">Accepted Paper on Multimodal AI</div>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800/80 flex items-center space-x-2.5">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                  <LineChart className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-200">Quant Signals Engineer</div>
                  <div className="text-[11px] text-slate-400">WorldQuant BRAIN 50+ Alphas</div>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800/80 flex items-center space-x-2.5">
                <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-200">Google Ambassador</div>
                  <div className="text-[11px] text-slate-400">Leading GSA Community @ IUH</div>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800/80 flex items-center space-x-2.5">
                <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                  <Code2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-200">Research Team Lead</div>
                  <div className="text-[11px] text-slate-400">IUH-Chickengang Research Group</div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <button
                onClick={() => scrollToSection('research')}
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-slate-950 font-semibold text-sm shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center space-x-2"
              >
                <BookOpen className="w-4 h-4" />
                <span>Xem Bài Báo VQA</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenCVModal}
                className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700/80 text-slate-100 border border-slate-700 font-medium text-sm transition-all flex items-center space-x-2"
              >
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>Tải CV Đầy Đủ (PDF)</span>
              </button>

              <button
                onClick={onOpenAIChat}
                className="px-4 py-3 rounded-xl bg-purple-950/60 hover:bg-purple-900/60 border border-purple-700/50 text-purple-200 text-sm font-medium transition-all flex items-center space-x-2"
              >
                <Sparkles className="w-4 h-4 text-yellow-300 animate-spin-slow" />
                <span>Hỏi AI Twin</span>
              </button>
            </div>
          </div>

          {/* Right Column: High-tech Visual Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Glowing Border */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 opacity-30 blur-lg transition duration-1000 group-hover:opacity-100"></div>

              <div className="relative rounded-3xl bg-slate-900 border border-slate-800 p-6 shadow-2xl space-y-6">
                
                {/* Profile Header */}
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <img
                      src={HERO_DATA.avatarUrl}
                      alt={HERO_DATA.name}
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 rounded-2xl object-cover border-2 border-cyan-500/40 shadow-md"
                    />
                    <div className="absolute -bottom-1 -right-1 p-1 bg-slate-900 rounded-full">
                      <div className="w-4 h-4 rounded-full bg-emerald-500 border-2 border-slate-900" title="Available for research" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white">{HERO_DATA.name}</h3>
                    <p className="text-xs text-cyan-400 font-mono mt-0.5">Khoa học Dữ liệu @ IUH</p>
                    <div className="mt-2 flex items-center space-x-1.5 text-xs text-slate-400">
                      <Mail className="w-3.5 h-3.5 text-slate-500" />
                      <a href={`mailto:${HERO_DATA.email}`} className="hover:text-cyan-300 transition-colors">
                        {HERO_DATA.email}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Research Spotlight Widget */}
                <div className="p-4 rounded-2xl bg-slate-950/90 border border-cyan-900/40 space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-mono text-cyan-400 font-semibold flex items-center">
                      <span className="w-2 h-2 rounded-full bg-cyan-400 mr-2 animate-ping" />
                      FEATURED PAPER
                    </span>
                    <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800/50 text-[10px] font-mono">
                      ACCEPTED
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-slate-100 leading-snug">
                    Multimodal Cross-Attention Fusion for VQA in Complex Contexts
                  </h4>
                  <div className="flex items-center justify-between text-xs text-slate-400 pt-1 border-t border-slate-800">
                    <span>Hội nghị Khoa học IUH</span>
                    <button
                      onClick={() => scrollToSection('research')}
                      className="text-cyan-400 hover:text-cyan-300 font-medium flex items-center"
                    >
                      Chi tiết <ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
                    </button>
                  </div>
                </div>

                {/* Technical Stack Tags */}
                <div>
                  <div className="text-xs font-mono text-slate-400 mb-2">CORE TECH STACK:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {['PyTorch', 'VQA', 'Transformers', 'WorldQuant BRAIN', 'NetworkX', 'Python', 'Weka', 'FastAPI'].map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-slate-800/90 text-slate-300 border border-slate-700/60 text-xs font-mono hover:border-cyan-500/40 hover:text-cyan-300 transition-all cursor-default"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* AI Assistant Quick Prompt Box */}
                <div className="p-3 rounded-xl bg-gradient-to-r from-purple-950/40 to-indigo-950/40 border border-purple-800/30 flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-xs text-purple-200">
                    <Sparkles className="w-4 h-4 text-yellow-300 flex-shrink-0" />
                    <span>Muốn hỏi AI về nghiên cứu hay dự án của Hoàng?</span>
                  </div>
                  <button
                    onClick={onOpenAIChat}
                    className="px-2.5 py-1 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-medium transition-colors flex-shrink-0"
                  >
                    Hỏi ngay
                  </button>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* Bottom Metrics Stat Bar */}
        <div className="mt-16 pt-10 border-t border-slate-800/80">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {METRIC_STATS.map((stat, index) => (
              <div key={index} className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800/80 hover:border-slate-700 transition-all text-center">
                <div className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 font-mono">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-slate-200 mt-1">{stat.label}</div>
                <div className="text-xs text-slate-400 mt-0.5 line-clamp-2">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
