import { Cpu } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-white/5 py-12 px-4 md:px-8 mt-auto select-none">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#3DDC84]/10 border border-[#3DDC84]/20 rounded-lg text-[#3DDC84] glow-green">
            <Cpu size={18} />
          </div>
          <span className="font-sans font-bold text-sm tracking-widest text-white uppercase">
            Android Architecture Platform
          </span>
        </div>

        {/* Info */}
        <div className="text-center md:text-right space-y-2">
          <p className="text-xs text-gray-500 font-mono">
            Designed for Computer Science Students & University Lectures.
          </p>
          <p className="text-xs text-gray-600 font-mono">
            &copy; {new Date().getFullYear()} Android Interactive. Built with React & Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
