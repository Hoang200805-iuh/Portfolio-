import React from 'react';
import { ArrowUp, Mail, Github, Linkedin, BookOpen, GraduationCap } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand Info */}
          <div className="space-y-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-600 to-indigo-600 flex items-center justify-center font-bold text-white text-sm">
                MH
              </div>
              <span className="font-bold text-slate-100 text-base">Nguyễn Minh Hoàng</span>
            </div>
            <p className="text-xs text-slate-400">
              Senior Data Science Student @ Industrial University of Ho Chi Minh City (IUH)
            </p>
          </div>

          {/* Contact Direct */}
          <div className="text-xs text-slate-400 text-center">
            <div>Email: <a href="mailto:nguyenminhhoangnt2008@gmail.com" className="text-cyan-400 hover:underline">nguyenminhhoangnt2008@gmail.com</a></div>
            <div>Tác giả bài báo khoa học VQA | Google Student Ambassador</div>
          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="p-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-all flex items-center space-x-2 text-xs font-mono"
          >
            <span>Về đầu trang</span>
            <ArrowUp className="w-4 h-4" />
          </button>

        </div>

        <div className="mt-8 pt-6 border-t border-slate-900 text-center text-xs text-slate-400 font-mono">
          © {new Date().getFullYear()} Nguyễn Minh Hoàng. Portfolio thiết kế chuẩn phong cách Academic & Technical Professional.
        </div>

      </div>
    </footer>
  );
};
