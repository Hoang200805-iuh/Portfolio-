import React, { useState } from 'react';
import { SKILLS_DATA, CV_DOWNLOAD_INFO } from '../data/portfolioData';
import { FileText, Download, CheckCircle2, ChevronRight, X, ExternalLink, GraduationCap, Award, BookOpen, Code2 } from 'lucide-react';

interface SkillsProps {
  onOpenCVModal: () => void;
  lang: 'vi' | 'en';
}

export const Skills: React.FC<SkillsProps> = ({ onOpenCVModal, lang }) => {
  const [selectedCategory, setSelectedCategory] = useState<number>(0);

  return (
    <section id="skills" className="py-20 bg-slate-900/60 relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/80 text-cyan-400 border border-cyan-800/50 text-xs font-mono">
            <FileText className="w-3.5 h-3.5" />
            <span>TECHNICAL SKILLS & RESUME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Kỹ Năng Chuyên Môn & Hồ Sơ CV
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Phân loại năng lực theo nhóm kỹ năng kĩ thuật và tải hồ sơ năng lực chi tiết (Curriculum Vitae).
          </p>
        </div>

        {/* Download CV Call-To-Action Banner */}
        <div className="mb-16 rounded-3xl bg-gradient-to-r from-cyan-950/80 via-slate-900 to-indigo-950/80 border border-cyan-800/50 p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              <span className="px-2.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 text-xs font-mono">
                BẢN MỚI NHẤT ({CV_DOWNLOAD_INFO.lastUpdated})
              </span>
              <span className="text-xs text-slate-400 font-mono">PDF Format (Academic & Technical CV)</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Tải Hồ Sơ Curriculum Vitae Chi Tiết
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              {CV_DOWNLOAD_INFO.summary}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <button
              onClick={onOpenCVModal}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-slate-950 font-bold text-sm shadow-xl shadow-cyan-500/20 hover:scale-105 transition-all flex items-center justify-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Xem & Tải CV Đầy Đủ</span>
            </button>
          </div>
        </div>

        {/* Skill Category Selector Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Tabs List */}
          <div className="lg:col-span-4 space-y-2">
            {SKILLS_DATA.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedCategory(idx)}
                className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between ${
                  selectedCategory === idx
                    ? 'bg-slate-950 border-cyan-500 shadow-lg shadow-cyan-500/10'
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`}
              >
                <div>
                  <div className={`text-sm font-bold ${selectedCategory === idx ? 'text-cyan-300' : 'text-slate-200'}`}>
                    {cat.categoryName}
                  </div>
                  <div className="text-xs text-slate-400 font-mono mt-0.5">
                    {cat.categoryEn}
                  </div>
                </div>
                <ChevronRight className={`w-4 h-4 ${selectedCategory === idx ? 'text-cyan-400' : 'text-slate-600'}`} />
              </button>
            ))}
          </div>

          {/* Right Skills Grid Display */}
          <div className="lg:col-span-8 rounded-3xl bg-slate-950 border border-slate-800 p-6 sm:p-8 space-y-6">
            
            <div>
              <h3 className="text-xl font-bold text-white">
                {SKILLS_DATA[selectedCategory].categoryName}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {SKILLS_DATA[selectedCategory].description}
              </p>
            </div>

            <div className="space-y-5 pt-2">
              {SKILLS_DATA[selectedCategory].skills.map((skill, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between items-center text-xs sm:text-sm">
                    <span className="font-semibold text-slate-200">{skill.name}</span>
                    <span className="text-xs font-mono text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800/60">
                      {skill.highlight}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full h-2.5 rounded-full bg-slate-900 border border-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

// CV Preview Modal Component
interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CVModal: React.FC<CVModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownloadPDF = () => {
    // Generate text/file blob for CV
    const cvContent = `CURRICULUM VITAE - NGUYỄN MINH HOÀNG
Data Science & AI Senior Student | IUH
Email: nguyenminhhoangnt2008@gmail.com

---------------------------------------------------
1. HỌC VẤN (EDUCATION)
- Đại học Công nghiệp TP.HCM (IUH) - Sinh viên năm cuối
- Chuyên ngành: Khoa học Dữ liệu (Data Science)

2. BÀI BÁO KHOA HỌC (PUBLICATIONS)
- Multimodal Cross-Attention Fusion Neural Network for Visual Question Answering (VQA) in Complex Image Contexts
- Status: Accepted Scientific Paper (2025)

3. VAI TRÒ VÀ THÀNH TÍCH (ROLES & ACHIEVEMENTS)
- Google Student Ambassador (GSA) tại IUH
- Trưởng nhóm nghiên cứu IUH-Chickengang (Research Group Lead)
- Quant Signal Engineer: WorldQuant BRAIN (50+ Alphas, Sharpe > 2.15)
- Ban điều phối sự kiện công nghệ "Project Multiverse" (300+ Sinh viên)

4. KỸ NĂNG KỸ THUẬT (TECHNICAL SKILLS)
- Deep Learning & Computer Vision: PyTorch, Transformers, VQA, Attention
- Data Science: Python, Pandas, NumPy, Scikit-learn, EDA
- Quant Finance: WorldQuant BRAIN, Backtesting, Time Series, Risk Metrics
- Graph Analytics: NetworkX, Weka, Graph Theory, Louvain Clustering
`;

    const blob = new Blob([cvContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = "CV_Nguyen_Minh_Hoang_DataScience_AI.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-4xl rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto space-y-6">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 border-b border-slate-800 pb-4">
          <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-400">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Curriculum Vitae - Nguyễn Minh Hoàng</h3>
            <p className="text-xs font-mono text-cyan-400">Data Science & AI Senior Student @ IUH</p>
          </div>
        </div>

        {/* Interactive Document Preview Box */}
        <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-6 font-sans text-slate-300 text-xs sm:text-sm">
          
          <div className="flex justify-between items-start border-b border-slate-800/80 pb-4">
            <div>
              <h2 className="text-xl font-bold text-white">NGUYỄN MINH HOÀNG</h2>
              <p className="text-xs text-cyan-400 font-mono">nguyenminhhoangnt2008@gmail.com</p>
            </div>
            <div className="text-right text-xs text-slate-400">
              <div>IUH Senior Student</div>
              <div>Ho Chi Minh City, Vietnam</div>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-white text-sm font-mono text-cyan-400 border-b border-slate-800 pb-1">
              1. MỤC TIÊU NGHỀ NGHIỆP & NGHIÊN CỨU
            </h4>
            <p className="text-xs leading-relaxed text-slate-300">
              Sinh viên năm cuối chuyên ngành Khoa học Dữ liệu tại Đại học Công nghiệp TP.HCM (IUH) với thế mạnh nghiên cứu sinh về AI Đa thức (Multimodal VQA) và Mô phỏng tín hiệu Định lượng (Quant Alpha Signals). Mong muốn đóng góp tri thức toán học và kỹ năng lập trình PyTorch/Python vào các dự án nghiên cứu học thuật quốc tế hoặc cơ hội làm việc kĩ thuật thực tế.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-white text-sm font-mono text-cyan-400 border-b border-slate-800 pb-1">
              2. QUÁ TRÌNH HỌC VẤN (EDUCATION)
            </h4>
            <div className="text-xs space-y-1">
              <div className="flex justify-between font-bold text-slate-200">
                <span>Đại học Công nghiệp TP.HCM (IUH)</span>
                <span>2021 - 2025 (Dự kiến tốt nghiệp)</span>
              </div>
              <div className="text-slate-400">Sinh viên năm cuối - Chuyên ngành Khoa học Dữ liệu (Data Science)</div>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-white text-sm font-mono text-cyan-400 border-b border-slate-800 pb-1">
              3. BÀI BÁO KHOA HỌC & NGHIÊN CỨU
            </h4>
            <div className="text-xs space-y-1">
              <div className="font-bold text-slate-200">
                Multimodal Cross-Attention Fusion Neural Network for Visual Question Answering in Complex Image Contexts
              </div>
              <div className="text-emerald-400 font-mono">Accepted Scientific Paper (2025) - Tác giả chính / Nhóm IUH-Chickengang</div>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-white text-sm font-mono text-cyan-400 border-b border-slate-800 pb-1">
              4. VAI TRÒ LÃNH ĐẠO & CỘNG ĐỒNG
            </h4>
            <ul className="list-disc pl-4 space-y-1 text-xs text-slate-300">
              <li><strong>Google Student Ambassador (GSA):</strong> Đại diện sinh viên Google tại IUH, tổ chức 4+ workshop công nghệ.</li>
              <li><strong>Trưởng nhóm IUH-Chickengang:</strong> Quản lý 5 thành viên nghiên cứu sinh viên ứng dụng AI/VQA.</li>
              <li><strong>Event Coordinator:</strong> Điều phối sự kiện "Project Multiverse" thu hút 300+ sinh viên.</li>
            </ul>
          </div>

        </div>

        {/* Modal Actions */}
        <div className="flex justify-between items-center pt-4 border-t border-slate-800">
          <span className="text-xs font-mono text-slate-400">Bản cập nhật 02/2025</span>

          <div className="flex items-center space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-medium hover:bg-slate-700"
            >
              Đóng
            </button>
            <button
              onClick={handleDownloadPDF}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-slate-950 font-bold text-xs hover:scale-105 transition-all flex items-center space-x-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Tải CV File (.txt / PDF)</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
