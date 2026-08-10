import React, { useState } from 'react';
import { FEATURED_PAPER } from '../data/portfolioData';
import { BookOpen, CheckCircle2, Code2, ExternalLink, FileText, Layers, Share2, Sparkles, Eye, X, Copy, Check, ArrowRight } from 'lucide-react';

interface ResearchProps {
  lang: 'vi' | 'en';
}

export const Research: React.FC<ResearchProps> = ({ lang }) => {
  const [showModal, setShowModal] = useState(false);
  const [copiedBibtex, setCopiedBibtex] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture' | 'contributions'>('overview');

  const bibtexText = `@article{nguyen2025multimodal,
  title={Multimodal Cross-Attention Fusion Neural Network for Visual Question Answering in Complex Image Contexts},
  author={Nguyen, Minh Hoang and IUH-Chickengang Research Group},
  journal={Accepted Scientific Paper - IUH IT Conference},
  year={2025},
  publisher={Industrial University of Ho Chi Minh City (IUH)}
}`;

  const copyBibtex = () => {
    navigator.clipboard.writeText(bibtexText);
    setCopiedBibtex(true);
    setTimeout(() => setCopiedBibtex(false), 2000);
  };

  return (
    <section id="research" className="py-20 bg-slate-950 relative border-t border-slate-800/80">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-800/50 text-xs font-mono">
            <BookOpen className="w-3.5 h-3.5" />
            <span>RESEARCH & PUBLICATIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Nghiên Cứu & Báo Cáo Khoa Học
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Công trình nghiên cứu ứng dụng mô hình Đa thức (Multimodal AI) trong bài toán Trả lời câu hỏi trực quan (Visual Question Answering - VQA).
          </p>
        </div>

        {/* Featured Paper Main Card */}
        <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 lg:p-10 shadow-2xl relative overflow-hidden group">
          
          {/* Status Badge */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div className="flex items-center space-x-3">
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-mono font-bold flex items-center">
                <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
                {FEATURED_PAPER.status.toUpperCase()} PAPER
              </span>
              <span className="text-xs font-mono text-slate-400">
                Năm công bố: {FEATURED_PAPER.year}
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowModal(true)}
                className="px-3.5 py-1.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-medium transition-all flex items-center space-x-1.5"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Xem Sơ Đồ Kiến Trúc</span>
              </button>
            </div>
          </div>

          {/* Paper Title & Authors */}
          <div className="mt-6 space-y-4">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug group-hover:text-cyan-300 transition-colors">
              {FEATURED_PAPER.title}
            </h3>

            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-300">
              <span className="font-semibold text-slate-200">Tác giả:</span>
              {FEATURED_PAPER.authors.map((author, i) => (
                <span
                  key={i}
                  className={`px-2.5 py-0.5 rounded-lg text-xs ${
                    author.includes("Nguyễn Minh Hoàng")
                      ? "bg-cyan-950 text-cyan-300 font-bold border border-cyan-700/50"
                      : "bg-slate-800 text-slate-400"
                  }`}
                >
                  {author}
                </span>
              ))}
            </div>

            <div className="text-xs font-mono text-cyan-400">
              📍 {FEATURED_PAPER.venue}
            </div>
          </div>

          {/* Paper Detail Tabs */}
          <div className="mt-8">
            <div className="flex space-x-2 border-b border-slate-800 pb-3">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeTab === 'overview'
                    ? 'bg-cyan-500 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Tóm Tắt (Abstract)
              </button>
              <button
                onClick={() => setActiveTab('architecture')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeTab === 'architecture'
                    ? 'bg-cyan-500 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Phương Pháp Luận (Methodology)
              </button>
              <button
                onClick={() => setActiveTab('contributions')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeTab === 'contributions'
                    ? 'bg-cyan-500 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Đóng Góp Kỹ Thuật (Key Contributions)
              </button>
            </div>

            {/* Tab Content */}
            <div className="pt-5 text-sm text-slate-300 leading-relaxed">
              {activeTab === 'overview' && (
                <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-3 animate-fade-in">
                  <p>{FEATURED_PAPER.abstract}</p>
                </div>
              )}

              {activeTab === 'architecture' && (
                <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-3 animate-fade-in font-mono text-xs sm:text-sm">
                  <pre className="whitespace-pre-wrap font-sans text-slate-300">
                    {FEATURED_PAPER.methodology}
                  </pre>
                </div>
              )}

              {activeTab === 'contributions' && (
                <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-2.5 animate-fade-in">
                  {FEATURED_PAPER.keyContributions.map((contrib, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{contrib}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Tech Stack & Code Links Bar */}
          <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {FEATURED_PAPER.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700/60 text-xs font-mono"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={copyBibtex}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-all flex items-center space-x-1.5 border border-slate-700"
              >
                {copiedBibtex ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedBibtex ? "Đã chép BibTeX" : "Trích dẫn (BibTeX)"}</span>
              </button>

              {FEATURED_PAPER.codeLink && (
                <a
                  href={FEATURED_PAPER.codeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-slate-950 font-bold text-xs hover:scale-105 transition-all flex items-center space-x-1.5"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>Mã Nguồn GitHub</span>
                  <ExternalLink className="w-3 h-3 ml-0.5" />
                </a>
              )}
            </div>
          </div>

        </div>

      </div>

      {/* Interactive VQA Architecture Diagram Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-4xl rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400">
                <Layers className="w-4 h-4" />
                <span>MODEL ARCHITECTURE DIAGRAM</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Mô hình Bidirectional Cross-Attention VQA Fusion Network
              </h3>

              {/* Interactive Visual Graph Flow Diagram (SVG) */}
              <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 my-4 space-y-6">
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                  
                  {/* Visual Branch */}
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                    <div className="text-xs font-mono text-cyan-400 font-bold">BRANCH 1: VISUAL FEATURE</div>
                    <div className="p-2 rounded bg-slate-950 border border-slate-800 text-xs text-slate-300">
                      Input Image (Context)
                    </div>
                    <div className="text-xs text-slate-500">↓ ViT-Base Patches (16x16)</div>
                    <div className="p-2 rounded bg-cyan-950/60 border border-cyan-800 text-xs text-cyan-300 font-bold">
                      Visual Token Embeddings (V)
                    </div>
                  </div>

                  {/* Text Branch */}
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                    <div className="text-xs font-mono text-indigo-400 font-bold">BRANCH 2: TEXT QUESTION</div>
                    <div className="p-2 rounded bg-slate-950 border border-slate-800 text-xs text-slate-300">
                      Input Question ("Cái gì ở trên bàn?")
                    </div>
                    <div className="text-xs text-slate-500">↓ BERT-Base Tokenizer</div>
                    <div className="p-2 rounded bg-indigo-950/60 border border-indigo-800 text-xs text-indigo-300 font-bold">
                      Question Token Embeddings (Q)
                    </div>
                  </div>

                  {/* Fusion Branch */}
                  <div className="p-4 rounded-xl bg-slate-900 border border-purple-800/60 space-y-2">
                    <div className="text-xs font-mono text-purple-400 font-bold">FUSION & PREDICTION</div>
                    <div className="p-3 rounded bg-purple-950/80 border border-purple-700 text-xs text-purple-200 font-bold">
                      Bidirectional Cross-Attention Matrix
                    </div>
                    <div className="text-xs text-slate-500">↓ Dynamic Context Pooling</div>
                    <div className="p-2 rounded bg-emerald-950 border border-emerald-700 text-xs text-emerald-300 font-bold">
                      MLP Classifier (Predicted Answer)
                    </div>
                  </div>

                </div>

                {/* Explanation text */}
                <div className="p-4 rounded-xl bg-slate-900/60 text-xs text-slate-300 space-y-2">
                  <div className="font-bold text-slate-200">Giải thích cơ chế Cross-Attention:</div>
                  <p>
                    Ma trận Cross-Attention cho phép các vector nhúng từ ngữ trong câu hỏi (Question Tokens) trực tiếp truy vấn (Query) các vùng đặc trưng không gian trên bức ảnh (Visual Key/Value Tokens). Kết quả sinh ra ma trận trọng số Heatmap chỉ định chính xác vùng ảnh cần tập trung trước khi qua bộ phân lớp đa lớp.
                  </p>
                </div>

              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2 rounded-xl bg-slate-800 text-slate-200 font-medium text-xs hover:bg-slate-700"
                >
                  Đóng sơ đồ
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
};
