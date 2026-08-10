import React from 'react';
import { LEADERSHIP_DATA } from '../data/portfolioData';
import { Users, Award, Calendar, CheckCircle2, Star, Sparkles, Megaphone } from 'lucide-react';

interface LeadershipProps {
  lang: 'vi' | 'en';
}

export const Leadership: React.FC<LeadershipProps> = ({ lang }) => {
  return (
    <section id="leadership" className="py-20 bg-slate-950 relative border-t border-slate-800/80">
      
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-950/80 text-purple-400 border border-purple-800/50 text-xs font-mono">
            <Users className="w-3.5 h-3.5" />
            <span>LEADERSHIP & COMMUNITY IMPACT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Lãnh Đạo & Hoạt Động Cộng Đồng
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Thể hiện năng lực quản trị dự án, tổ chức sự kiện quy mô lớn và kết nối hệ sinh thái công nghệ sinh viên.
          </p>
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {LEADERSHIP_DATA.map((role) => (
            <div
              key={role.id}
              className="rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 flex flex-col justify-between hover:border-purple-500/40 transition-all shadow-xl group"
            >
              <div className="space-y-4">
                
                {/* Role Header */}
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <span className="px-2.5 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800/60 text-[11px] font-mono">
                      {role.period}
                    </span>
                    <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors mt-2">
                      {role.role}
                    </h3>
                    <p className="text-xs font-mono text-cyan-400">
                      📍 {role.organization}
                    </p>
                  </div>

                  <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-400 flex-shrink-0">
                    {role.id.includes('gsa') ? <Award className="w-6 h-6" /> : <Users className="w-6 h-6" />}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-1">
                  {role.description}
                </p>

                {/* Impact Highlights Bullet points */}
                <div className="space-y-2 pt-2">
                  <div className="text-xs font-mono text-slate-400 font-bold">CÁC KẾT QUẢ ĐÃ ĐẠT ĐƯỢC:</div>
                  {role.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

              </div>

              {/* Impact Metric Footer */}
              <div className="mt-6 pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-purple-300 font-bold">
                  📊 {role.metrics}
                </div>

                <div className="flex flex-wrap gap-1">
                  {role.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded bg-slate-800 text-slate-400 text-[10px] font-mono"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Community Event Spotlight: Project Multiverse */}
        <div className="mt-16 rounded-3xl bg-gradient-to-r from-purple-950/60 via-slate-900 to-indigo-950/60 border border-purple-800/40 p-6 sm:p-8 lg:p-10 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-900/80 text-purple-300 border border-purple-700/50 text-xs font-mono">
                <Megaphone className="w-3.5 h-3.5" />
                <span>EVENT COORDINATOR SPOTLIGHT</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Sự Kiện Công Nghệ "Project Multiverse"
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Với vai trò Trưởng ban Điều phối, Nguyễn Minh Hoàng đã xây dựng kịch bản chương trình, quản lý luồng trải nghiệm công nghệ và trực tiếp điều phối đội ngũ 20+ nhân sự ban tổ chức, tạo nên không gian giao lưu tri thức sôi nổi cho hơn 300+ sinh viên.
              </p>

              <div className="grid grid-cols-3 gap-3 pt-2 max-w-lg">
                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
                  <div className="text-2xl font-extrabold text-purple-400 font-mono">300+</div>
                  <div className="text-[11px] text-slate-400">Tham dự</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
                  <div className="text-2xl font-extrabold text-cyan-400 font-mono">20+</div>
                  <div className="text-[11px] text-slate-400">Nhân sự BTC</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-center">
                  <div className="text-2xl font-extrabold text-emerald-400 font-mono">96%</div>
                  <div className="text-[11px] text-slate-400">Hài lòng</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 p-6 rounded-2xl bg-slate-900/90 border border-purple-800/40 space-y-3">
              <div className="text-xs font-mono text-purple-300 font-bold flex items-center">
                <Sparkles className="w-4 h-4 mr-1.5 text-yellow-300" />
                Kỹ năng lãnh đạo chứng minh:
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-center">✓ Lên kế hoạch & Quản trị rủi ro</li>
                <li className="flex items-center">✓ Điều phối luồng trải nghiệm người dùng</li>
                <li className="flex items-center">✓ Giải quyết sự cố thời gian thực</li>
                <li className="flex items-center">✓ Đo lường chỉ số hài lòng (Post-event)</li>
              </ul>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
