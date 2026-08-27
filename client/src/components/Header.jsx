import { Bot, Menu, FileText } from "lucide-react";

function Header({ onToggleSidebar, onOpenResume }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full items-center justify-between px-2.5 sm:px-6">
        <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
          <button
            onClick={onToggleSidebar}
            className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 active:scale-95 transition lg:hidden shrink-0"
            title="Toggle Menu"
            aria-label="Toggle Menu"
          >
            <Menu size={16} className="sm:hidden" />
            <Menu size={18} className="hidden sm:block" />
          </button>

          <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-xl bg-theme-gradient text-white shadow-md shadow-blue-950/25 shrink-0">
            <Bot size={15} className="sm:hidden" />
            <Bot size={18} className="hidden sm:block" />
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <h1 className="text-sm sm:text-base md:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap">
              AskMy<span className="text-blue-600 font-extrabold">CV</span>
            </h1>

            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] sm:text-xs font-semibold text-emerald-700 border border-emerald-200/80 whitespace-nowrap">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>RAG Active</span>
            </span>

            <span className="hidden md:inline-block h-4 w-px bg-slate-200 mx-1" />

            <p className="hidden md:inline-block text-xs font-semibold text-slate-600 whitespace-nowrap">
              Interactive Portfolio AI
            </p>
          </div>
        </div>

        <div className="shrink-0 ml-1">
          <button
            onClick={onOpenResume}
            className="flex items-center gap-1 sm:gap-1.5 rounded-xl bg-theme-gradient bg-theme-gradient-hover px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-xs font-semibold text-white shadow-md shadow-blue-950/25 transition active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
            title="View Candidate Resume PDF"
          >
            <FileText size={14} className="sm:hidden" />
            <FileText size={15} className="hidden sm:block" />
            <span className="hidden xs:inline sm:hidden">Resume</span>
            <span className="hidden sm:inline">View Resume</span>
            <span className="xs:hidden">CV</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
