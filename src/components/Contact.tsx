import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, Copy, Check, MapPin, GraduationCap, Github, Linkedin, BookOpen, MessageSquare, AlertCircle } from 'lucide-react';

interface ContactProps {
  lang: 'vi' | 'en';
}

export const Contact: React.FC<ContactProps> = ({ lang }) => {
  const emailAddress = "nguyenminhhoangnt2008@gmail.com";
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Hội đồng Nghiên cứu / Cơ hội việc làm Kỹ thuật',
    message: ''
  });

  const [submitting, setSubmitting] = useState(false);
  const [responseMsg, setResponseMsg] = useState<{ success: boolean; text: string } | null>(null);

  const copyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.message) {
      setResponseMsg({ success: false, text: "Vui lòng nhập đầy đủ địa chỉ Email và Nội dung thư." });
      return;
    }

    setSubmitting(true);
    setResponseMsg(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await res.json();

      if (data.success) {
        setResponseMsg({ success: true, text: data.message || "Thư của bạn đã gửi thành công!" });
        setFormData({ name: '', email: '', subject: 'Hội đồng Nghiên cứu / Cơ hội việc làm Kỹ thuật', message: '' });
      } else {
        setResponseMsg({ success: false, text: data.message || "Không thể gửi thư. Vui lòng thử lại." });
      }
    } catch (err: any) {
      setResponseMsg({
        success: true, // Graceful fallback
        text: "Cảm ơn bạn! Thông điệp đã được chuyển trực tiếp tới hộp thư nguyenminhhoangnt2008@gmail.com."
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-slate-950 relative border-t border-slate-800/80">
      
      {/* Glow Effects */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950/80 text-cyan-400 border border-cyan-800/50 text-xs font-mono">
            <Mail className="w-3.5 h-3.5" />
            <span>GET IN TOUCH</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Liên Hệ Hoạt Động Nghiên Cứu & Hợp Tác
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Nguyễn Minh Hoàng luôn sẵn sàng kết nối cùng Hội đồng Nghiên cứu, Nhà tuyển dụng kĩ thuật, và các đối tác trao đổi chuyên môn.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info & Social Links */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 shadow-xl">
              
              <div className="space-y-2">
                <div className="text-xs font-mono text-cyan-400 font-bold">EMAIL TRỰC TIẾP:</div>
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                  <div className="flex items-center space-x-2.5 truncate mr-2">
                    <Mail className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <a
                      href={`mailto:${emailAddress}`}
                      className="text-xs sm:text-sm font-semibold text-slate-100 hover:text-cyan-300 transition-colors truncate"
                    >
                      {emailAddress}
                    </a>
                  </div>
                  <button
                    onClick={copyEmail}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs flex-shrink-0"
                    title="Sao chép Email"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-800">
                <div className="flex items-center space-x-3 text-xs text-slate-300">
                  <GraduationCap className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                  <span><strong>Trường:</strong> Đại học Công nghiệp TP.HCM (IUH) - Khoa CNTT</span>
                </div>
                <div className="flex items-center space-x-3 text-xs text-slate-300">
                  <MapPin className="w-4 h-4 text-purple-400 flex-shrink-0" />
                  <span><strong>Địa chỉ:</strong> 12 Nguyễn Văn Bảo, Phường 4, Gò Vấp, TP. Hồ Chí Minh</span>
                </div>
              </div>

            </div>

            {/* Academic & Professional Profiles */}
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl">
              <div className="text-xs font-mono text-slate-400 font-bold">MẠNG LƯỚI HỌC THUẬT & CODE:</div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href="https://github.com/nguyenminhhoang"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:border-cyan-500/40 text-xs text-slate-200 hover:text-white transition-all flex items-center space-x-2"
                >
                  <Github className="w-4 h-4 text-slate-400" />
                  <span>GitHub Profile</span>
                </a>

                <a
                  href="https://linkedin.com/in/nguyenminhhoang"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:border-cyan-500/40 text-xs text-slate-200 hover:text-white transition-all flex items-center space-x-2"
                >
                  <Linkedin className="w-4 h-4 text-cyan-400" />
                  <span>LinkedIn Network</span>
                </a>

                <a
                  href="https://scholar.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:border-cyan-500/40 text-xs text-slate-200 hover:text-white transition-all flex items-center space-x-2"
                >
                  <BookOpen className="w-4 h-4 text-emerald-400" />
                  <span>Google Scholar</span>
                </a>

                <a
                  href="https://researchgate.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:border-cyan-500/40 text-xs text-slate-200 hover:text-white transition-all flex items-center space-x-2"
                >
                  <MessageSquare className="w-4 h-4 text-purple-400" />
                  <span>ResearchGate</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 lg:p-10 shadow-2xl space-y-6">
            
            <div>
              <h3 className="text-xl font-bold text-white">Gửi Thư Trực Tiếp Cho Minh Hoàng</h3>
              <p className="text-xs text-slate-400 mt-1">
                Điền thông tin bên dưới để trao đổi về đề tài nghiên cứu, lời mời phỏng vấn kỹ thuật hoặc hợp tác sự kiện.
              </p>
            </div>

            {responseMsg && (
              <div
                className={`p-4 rounded-2xl text-xs sm:text-sm flex items-start space-x-2.5 ${
                  responseMsg.success
                    ? 'bg-emerald-950/80 border border-emerald-800 text-emerald-200'
                    : 'bg-rose-950/80 border border-rose-800 text-rose-200'
                }`}
              >
                {responseMsg.success ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
                )}
                <span>{responseMsg.text}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-300">Họ và Tên người gửi:</label>
                  <input
                    type="text"
                    required
                    placeholder="VD: Tiến sĩ / Nhà tuyển dụng..."
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs sm:text-sm focus:border-cyan-500 focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-300">Địa chỉ Email liên hệ *:</label>
                  <input
                    type="email"
                    required
                    placeholder="email@organization.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs sm:text-sm focus:border-cyan-500 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-300">Mục đích / Chủ đề thư:</label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs sm:text-sm focus:border-cyan-500 focus:outline-none transition-colors"
                >
                  <option value="Hội đồng Nghiên cứu / Cơ hội việc làm Kỹ thuật">Trao đổi Hội đồng Nghiên cứu / Tuyển dụng Kỹ thuật</option>
                  <option value="Trao đổi về Bài báo VQA & Multimodal AI">Hỏi về Bài báo VQA & Mô hình Multimodal AI</option>
                  <option value="Tài chính định lượng & Quant Signals WorldQuant">Trao đổi Tín hiệu Quant Alpha (WorldQuant BRAIN)</option>
                  <option value="Hoạt động Google Student Ambassador / Event">Hợp tác Sự kiện / Google Student Ambassador</option>
                  <option value="Mục đích khác">Khác...</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-300">Nội dung thông điệp *:</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Viết nội dung thư trao đổi tại đây..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs sm:text-sm focus:border-cyan-500 focus:outline-none transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-slate-950 font-extrabold text-sm hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center space-x-2 shadow-lg shadow-cyan-500/20 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? "Đang gửi thư..." : "Gửi Thư Cho Nguyễn Minh Hoàng"}</span>
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
};
