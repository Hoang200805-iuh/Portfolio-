import React, { useState } from 'react';
import { ABOUT_DATA } from '../data/portfolioData';
import { User, GraduationCap, Compass, Target, CheckCircle2, ChevronRight, Award, Brain, Sparkles } from 'lucide-react';

interface AboutProps {
  lang: 'vi' | 'en';
}

export const About: React.FC<AboutProps> = ({ lang }) => {
  const [activeTab, setActiveTab] = useState<'narrative' | 'academic' | 'vision'>('narrative');

  return (
    <section id="about" className="py-20 bg-slate-900/60 relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/80 text-cyan-400 border border-cyan-800/50 text-xs font-mono">
            <User className="w-3.5 h-3.5" />
            <span>PROFILE & NARRATIVE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Giới Thiệu Bản Thân
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Tổng quan hành trình từ sinh viên Khoa học Dữ liệu tại Đại học Công nghiệp TP.HCM (IUH) đến tác giả bài báo khoa học VQA và Trưởng nhóm nghiên cứu.
          </p>
        </div>

        {/* Core Identity Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {ABOUT_DATA.highlights.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-cyan-500/40 transition-all shadow-xl group space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
                {idx === 0 ? <Brain className="w-5 h-5" /> : idx === 1 ? <Target className="w-5 h-5" /> : <Award className="w-5 h-5" />}
              </div>
              <h3 className="text-lg font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Narrative Tabs Container */}
        <div className="rounded-3xl bg-slate-950 border border-slate-800 p-6 sm:p-8 shadow-2xl">
          
          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-2 pb-6 border-b border-slate-800">
            <button
              onClick={() => setActiveTab('narrative')}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'narrative'
                  ? 'bg-cyan-500 text-slate-950 font-semibold shadow-md shadow-cyan-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Hành Trình & Câu Chuyện</span>
            </button>

            <button
              onClick={() => setActiveTab('academic')}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'academic'
                  ? 'bg-cyan-500 text-slate-950 font-semibold shadow-md shadow-cyan-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Nền Tảng Học Thuật (IUH)</span>
            </button>

            <button
              onClick={() => setActiveTab('vision')}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'vision'
                  ? 'bg-cyan-500 text-slate-950 font-semibold shadow-md shadow-cyan-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>Triết Lý & Định Hướng Tương Lai</span>
            </button>
          </div>

          {/* Tab Content Display */}
          <div className="pt-6">
            {activeTab === 'narrative' && (
              <div className="space-y-4 animate-fade-in text-slate-300 leading-relaxed text-sm sm:text-base">
                <p dangerouslySetInnerHTML={{ __html: ABOUT_DATA.bioStory.replace(/\*\*(.*?)\*\*/g, '<strong class="text-cyan-300 font-semibold">$1</strong>') }} />
                <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 mt-4 space-y-2">
                  <h4 className="text-sm font-bold text-white flex items-center">
                    <Sparkles className="w-4 h-4 text-cyan-400 mr-2" />
                    Điểm nhấn nổi bật trong quá trình học tập & nghiên cứu:
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                    <li className="flex items-start">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2 flex-shrink-0 mt-0.5" />
                      <span><strong>Nghiên cứu VQA:</strong> Tự làm chủ quy trình huấn luyện mô hình Multimodal Fusion với PyTorch, xử lý dữ liệu vệt chú ý (Attention Maps).</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2 flex-shrink-0 mt-0.5" />
                      <span><strong>Tín hiệu Quant:</strong> Thử nghiệm trực tiếp 50+ biểu thức Alpha toán học trên nền tảng WorldQuant BRAIN, kiểm định khắt khe chỉ số Sharpe & Turnover.</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2 flex-shrink-0 mt-0.5" />
                      <span><strong>Đại sứ Google Student Ambassador:</strong> Xây dựng mạng lưới kết nối tri thức sinh viên IUH với các công nghệ Google Cloud & AI.</span>
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'academic' && (
              <div className="space-y-4 animate-fade-in text-slate-300 leading-relaxed text-sm sm:text-base">
                <p>
                  Là <strong>Sinh viên năm cuối (Senior Student)</strong> chuyên ngành <strong>Khoa học Dữ liệu (Data Science)</strong> tại Đại học Công nghiệp TP.HCM (IUH), chương trình đào tạo chính quy đã trang bị cho tôi nền tảng tư duy toán học và xác suất thống kê chuyên sâu:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="font-bold text-cyan-400 text-sm mb-1">Toán Ứng Dụng & Thống Kê</div>
                    <p className="text-xs text-slate-400">Đại số tuyến tính ma trận, Giải tích đa biến, Xác suất thống kê máy tính, Phân tích chuỗi thời gian, Lý thuyết Đồ thị.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="font-bold text-indigo-400 text-sm mb-1">Học Máy & Học Sâu</div>
                    <p className="text-xs text-slate-400">Machine Learning nâng cao, Deep Learning for Computer Vision & NLP, Kiến trúc Transformers, Optimization Algorithms.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="font-bold text-purple-400 text-sm mb-1">Khai Phá & Xử Lý Dữ Liệu</div>
                    <p className="text-xs text-slate-400">Data Mining (Weka), Big Data Fundamentals, SQL/NoSQL databases, Python Data Science Stack (Pandas, NumPy, Scikit-learn).</p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="font-bold text-emerald-400 text-sm mb-1">Phương Pháp Nghiên Cứu</div>
                    <p className="text-xs text-slate-400">Soạn thảo báo cáo khoa học bằng LaTeX, Thiết kế thí nghiệm kiểm chứng (Ablation Studies), Trình bày kết quả nghiên cứu.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'vision' && (
              <div className="space-y-4 animate-fade-in text-slate-300 leading-relaxed text-sm sm:text-base">
                <blockquote className="p-4 border-l-4 border-cyan-500 bg-slate-900/80 rounded-r-xl italic text-slate-200">
                  "{ABOUT_DATA.researchPhilosophy}"
                </blockquote>
                <p>
                  {ABOUT_DATA.futureVision}
                </p>
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <div className="p-3.5 rounded-xl bg-cyan-950/40 border border-cyan-800/40 flex-1">
                    <div className="text-xs font-mono text-cyan-400 font-bold mb-1">MỤC TIÊU HỌC THUẬT</div>
                    <p className="text-xs text-slate-300">Tiếp tục công bố các công trình nghiên cứu VQA/Multimodal AI trên các tạp chí và hội nghị khoa học uy tín, theo đuổi chương trình sau đại học.</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-indigo-950/40 border border-indigo-800/40 flex-1">
                    <div className="text-xs font-mono text-indigo-400 font-bold mb-1">MỤC TIÊU NGHỀ NGHIỆP</div>
                    <p className="text-xs text-slate-300">Đóng góp năng lực định lượng & AI vào các trung tâm nghiên cứu AI lớn, quỹ đầu tư định lượng (Quant Funds) hoặc tập đoàn công nghệ.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
