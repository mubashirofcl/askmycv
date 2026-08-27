import { Code2, Database, Briefcase, Sparkles } from "lucide-react";

const prompts = [
  {
    label: "Technical Skills",
    icon: Code2,
    question: "What are your main technical skills?",
  },
  {
    label: "Projects",
    icon: Briefcase,
    question: "Tell me about your projects.",
  },
  {
    label: "Tech Stack",
    icon: Database,
    question: "What technologies have you worked with?",
  },
  {
    label: "NEXTZEN App",
    icon: Sparkles,
    question: "Tell me about the NEXTZEN project.",
  },
];

function QuickPrompts({ onSelect }) {
  return (
    <div className="grid grid-cols-2 gap-2 w-full max-w-md mx-auto">
      {prompts.map((prompt) => {
        const Icon = prompt.icon;

        return (
          <button
            key={prompt.label}
            onClick={() => onSelect(prompt.question)}
            className="group flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white p-2.5 sm:px-3 sm:py-2.5 text-[11px] sm:text-xs font-semibold text-slate-700 shadow-2xs transition hover:border-blue-300 hover:bg-blue-50/60 hover:text-blue-700 active:scale-95 text-left"
          >
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-700 transition group-hover:bg-theme-gradient group-hover:text-white">
              <Icon size={13} />
            </div>
            <span className="leading-tight text-slate-800 group-hover:text-blue-700 transition">
              {prompt.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default QuickPrompts;
