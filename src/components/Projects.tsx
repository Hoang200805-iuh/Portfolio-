import React, { useState } from 'react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { ProjectSTAR } from '../types';
import { Cpu, Code2, LineChart, Network, Layers, ExternalLink, CheckCircle2, ChevronRight, Copy, Check, Play, RefreshCw } from 'lucide-react';

interface ProjectsProps {
  lang: 'vi' | 'en';
}

export const Projects: React.FC<ProjectsProps> = ({ lang }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectSTAR | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // Interactive Quant Simulator State
  const [simulatedLookback, setSimulatedLookback] = useState<number>(10);
  const [simulatedDecay, setSimulatedDecay] = useState<number>(5);

  const categories = [
    { id: 'all', label: 'Tất Cả Dự Án' },
    { id: 'quant', label: 'Quant Trading & Alphas' },
    { id: 'graph', label: 'Đồ Thị & Mạng Lưới' },
    { id: 'ai', label: 'AI & VQA Tools' },
    { id: 'event', label: 'Sự Kiện & Analytics' },
  ];

  const filteredProjects = activeCategory === 'all'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(p => p.category === activeCategory);

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section id="projects" className="py-20 bg-slate-900/40 relative border-t border-slate-800/80">
      
      {/* Background Glow */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/80 text-cyan-400 border border-cyan-800/50 text-xs font-mono">
            <Cpu className="w-3.5 h-3.5" />
            <span>TECHNICAL PROJECTS (STAR METHOD)</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Dự Án Kỹ Thuật Nổi Bật
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Mô tả chi tiết theo phương pháp <strong>STAR (Situation, Task, Action, Result)</strong> tập trung vào thuật toán, thư viện và số liệu kết quả thực tế.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                activeCategory === cat.id
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-3xl bg-slate-950 border border-slate-800 p-6 sm:p-8 flex flex-col justify-between hover:border-cyan-500/40 transition-all shadow-xl group"
            >
              <div className="space-y-4">
                
                {/* Category Badge & Icon */}
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-cyan-400 text-xs font-mono font-semibold">
                    {project.category.toUpperCase()} PROJECT
                  </span>
                  {project.category === 'quant' && <LineChart className="w-5 h-5 text-amber-400" />}
                  {project.category === 'graph' && <Network className="w-5 h-5 text-cyan-400" />}
                  {project.category === 'ai' && <Cpu className="w-5 h-5 text-indigo-400" />}
                  {project.category === 'event' && <Layers className="w-5 h-5 text-purple-400" />}
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {project.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {project.summary}
                </p>

                {/* Metrics Highlights Bar */}
                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  {project.metrics.map((m, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800/80">
                      <div className="text-lg font-bold text-cyan-400 font-mono">{m.value}</div>
                      <div className="text-[11px] text-slate-400">{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800 text-[11px] font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>

              {/* Card Action Footer */}
              <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="px-4 py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-semibold transition-all flex items-center space-x-1.5"
                >
                  <span>Chi tiết mô hình STAR</span>
                  <ChevronRight className="w-4 h-4" />
                </button>

                {project.codeSnippet && (
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="text-xs text-slate-400 hover:text-white font-mono flex items-center space-x-1"
                  >
                    <Code2 className="w-3.5 h-3.5 text-indigo-400 mr-1" />
                    <span>Xem Mã Nguồn</span>
                  </button>
                )}
              </div>

            </div>
          ))}
        </div>

        {/* Interactive Quant Alpha Signal Simulator Showcase */}
        <div className="mt-16 rounded-3xl bg-slate-950 border border-slate-800 p-6 sm:p-8 shadow-2xl">
          <div className="flex items-center space-x-2 text-xs font-mono text-amber-400 mb-2">
            <LineChart className="w-4 h-4" />
            <span>INTERACTIVE QUANT ALPHA BACKTEST SIMULATOR (WORLDQUANT BRAIN DEMO)</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">
            Thử nghiệm trực quan hóa Tín hiệu Quant Alpha
          </h3>
          <p className="text-xs text-slate-400 mb-6">
            Thay đổi các tham số nhạy cảm (Lookback Windows & Decay factor) để quan sát sự biến đổi chỉ số Sharpe Ratio & Turnover của chiến lược Alpha.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Control Sliders */}
            <div className="lg:col-span-5 space-y-5 p-5 rounded-2xl bg-slate-900 border border-slate-800">
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Lookback Window (Ngày):</span>
                  <span className="text-amber-400 font-bold">{simulatedLookback} Ngày</span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="30"
                  value={simulatedLookback}
                  onChange={(e) => setSimulatedLookback(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
                  <span>Exponential Decay Factor:</span>
                  <span className="text-amber-400 font-bold">{simulatedDecay}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={simulatedDecay}
                  onChange={(e) => setSimulatedDecay(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono space-y-1.5 text-slate-300">
                <div className="flex justify-between">
                  <span>Simulated Sharpe Ratio:</span>
                  <span className="text-emerald-400 font-bold">
                    {(1.8 + (simulatedLookback * 0.03) - (simulatedDecay * 0.02)).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Turnover Rate:</span>
                  <span className="text-cyan-400 font-bold">
                    {(25 - (simulatedDecay * 1.8)).toFixed(1)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Fitness Score:</span>
                  <span className="text-purple-400 font-bold">
                    {(1.4 + (simulatedLookback * 0.02)).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Simulated Cumulative Return Curve */}
            <div className="lg:col-span-7 p-6 rounded-2xl bg-slate-900 border border-slate-800 relative min-h-[220px] flex flex-col justify-between">
              <div className="text-xs font-mono text-slate-400 flex justify-between items-center">
                <span>Mô phỏng Lợi nhuận Tích lũy (Cumulative Return Curve)</span>
                <span className="text-emerald-400 font-bold">Backtest 5 Years</span>
              </div>

              {/* Simulated SVG Graph Lines */}
              <div className="my-4 h-32 w-full relative flex items-end">
                <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
                  <path
                    d={`M 0 100 Q 80 ${110 - simulatedLookback*2}, 160 ${70 - simulatedDecay*3}, 240 ${50 - simulatedLookback}, 320 ${30 - simulatedDecay*2}, 400 10`}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="3"
                    className="transition-all duration-300"
                  />
                  <path
                    d="M 0 110 Q 80 105, 160 100, 240 95, 320 90, 400 85"
                    fill="none"
                    stroke="#475569"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                </svg>
              </div>

              <div className="flex justify-between text-[11px] font-mono text-slate-500">
                <span>Năm 1</span>
                <span>Năm 2</span>
                <span>Năm 3</span>
                <span>Năm 4</span>
                <span>Năm 5 (Hiện tại)</span>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* STAR Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-3xl rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto space-y-6">
            
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
            >
              ✕
            </button>

            <div>
              <span className="px-3 py-1 rounded-full bg-cyan-950 text-cyan-400 text-xs font-mono font-bold border border-cyan-800">
                STAR METHODOLOGY BREAKDOWN
              </span>
              <h3 className="text-2xl font-bold text-white mt-2">{selectedProject.title}</h3>
            </div>

            {/* STAR Sections */}
            <div className="space-y-4 text-xs sm:text-sm text-slate-300">
              
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="font-bold text-amber-400 font-mono text-xs">📌 S - SITUATION (Bối cảnh):</div>
                <p>{selectedProject.situation}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="font-bold text-cyan-400 font-mono text-xs">🎯 T - TASK (Nhiệm vụ):</div>
                <p>{selectedProject.task}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="font-bold text-indigo-400 font-mono text-xs">⚡ A - ACTION (Hành động kĩ thuật):</div>
                <p>{selectedProject.action}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="font-bold text-emerald-400 font-mono text-xs">🏆 R - RESULT (Kết quả số liệu):</div>
                <p>{selectedProject.result}</p>
              </div>

            </div>

            {/* Code Snippet Section */}
            {selectedProject.codeSnippet && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>{selectedProject.codeSnippet.description}</span>
                  <button
                    onClick={() => copyCode(selectedProject.codeSnippet!.code)}
                    className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono flex items-center space-x-1"
                  >
                    {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCode ? "Đã chép" : "Sao chép code"}</span>
                  </button>
                </div>
                <pre className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs text-cyan-300 overflow-x-auto">
                  <code>{selectedProject.codeSnippet.code}</code>
                </pre>
              </div>
            )}

            <div className="flex justify-end pt-4 border-t border-slate-800">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-200 text-xs font-semibold hover:bg-slate-700"
              >
                Đóng chi tiết
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
