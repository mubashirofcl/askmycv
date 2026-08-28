import {
  Plus,
  Home,
  MessageSquare,
  FlaskConical,
  Info,
  Sparkles,
  Code2,
  Briefcase,
  Database,
  GraduationCap,
  ShieldCheck,
  Mail,
  X,
} from "lucide-react";

const suggestedQuestions = [
  {
    label: "What are your technical skills?",
    icon: Code2,
  },
  {
    label: "Tell me about your projects",
    icon: Briefcase,
  },
  {
    label: "What technologies do you use?",
    icon: Database,
  },
  {
    label: "What is your experience?",
    icon: GraduationCap,
  },
  {
    label: "Tell me about NEXTZEN",
    icon: Sparkles,
  },
];

function Sidebar({
  onNewChat,
  onSelectQuestion,
  activeTab,
  setActiveTab,
  onClose,
  profile,
}) {
  const currentProfile = profile || {};

  return (
    <aside className="flex h-full w-full flex-col justify-between bg-white px-3 py-3 border-r border-slate-200/80 shadow-lg lg:shadow-none">
      <div className="flex items-center justify-between pb-2 mb-1 border-b border-slate-100 lg:hidden">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-theme-gradient text-white font-bold text-[10px] shadow-xs">
            {currentProfile.initials || "CV"}
          </div>
          <div>
            <h3 className="text-[11px] font-bold text-slate-900 leading-tight">
              {currentProfile.name}
            </h3>
            <p className="text-[9px] text-slate-500 font-medium">
              {currentProfile.role}
            </p>
          </div>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="flex h-6 w-6 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-900 active:scale-95 transition"
            title="Close Drawer"
            aria-label="Close Drawer"
          >
            <X size={13} />
          </button>
        )}
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-3.5 space-y-2.5 shadow-2xs">
        <div className="space-y-2">
          <button
            onClick={onNewChat}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-theme-gradient bg-theme-gradient-hover px-3 py-2 text-[11px] font-bold text-white shadow-md shadow-blue-950/25 transition active:scale-95 cursor-pointer"
          >
            <Plus size={13} />
            <span>New Chat</span>
          </button>

          <nav className="space-y-0.5">
            <button
              onClick={() => {
                setActiveTab("home");
                onClose?.();
              }}
              className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition ${
                activeTab === "home"
                  ? "bg-blue-50 text-blue-700 border border-blue-200/80 font-bold"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <Home size={14} />
              <span>Home</span>
            </button>

            <button
              onClick={() => {
                setActiveTab("chat");
                onClose?.();
              }}
              className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition ${
                activeTab === "chat"
                  ? "bg-blue-50 text-blue-700 border border-blue-200/80 font-bold"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <MessageSquare size={14} />
              <span>Chat</span>
            </button>

            <button
              onClick={() => {
                setActiveTab("evaluation");
                onClose?.();
              }}
              className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition ${
                activeTab === "evaluation"
                  ? "bg-purple-50 text-purple-700 border border-purple-200/80 font-bold"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <FlaskConical size={14} />
              <span>Evaluation</span>
            </button>

            <button
              onClick={() => {
                setActiveTab("about");
                onClose?.();
              }}
              className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition ${
                activeTab === "about"
                  ? "bg-blue-50 text-blue-700 border border-blue-200/80 font-bold"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <Info size={14} />
              <span>About</span>
            </button>
          </nav>
        </div>
      </div>

      <div className="my-2 flex-1 overflow-y-auto space-y-2.5 pr-0.5">
        <div>
          <h3 className="px-1 mb-1.5 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
            Suggested Questions
          </h3>

          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-3.5 space-y-2.5 shadow-2xs">
            <div className="space-y-1">
              {suggestedQuestions.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    onClick={() => onSelectQuestion(item.label)}
                    className="flex w-full items-center gap-2 rounded-lg border border-slate-200/80 bg-white p-2 text-left text-[11px] font-medium text-slate-700 shadow-2xs transition hover:border-blue-300 hover:bg-blue-50/40 hover:text-blue-700 active:scale-98"
                  >
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-blue-100 text-blue-700">
                      <Icon size={12} />
                    </div>
                    <span className="line-clamp-2 leading-snug">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-blue-200/80 bg-gradient-to-br from-blue-50/80 via-indigo-50/60 to-blue-50/40 p-3 shadow-2xs">
          <div className="flex items-center justify-between gap-2">
            <div className="space-y-0.5">
              <h4 className="text-[11px] font-bold text-blue-700">
                AI-Powered Answers
              </h4>
              <p className="text-[10px] leading-snug text-slate-600 font-medium">
                Get accurate answers based only on verified information from my
                CV.
              </p>
            </div>
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-white border border-blue-200/80 text-blue-700 shadow-2xs">
              <ShieldCheck size={15} />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-100 pt-2 space-y-1">
        <p className="text-[10px] font-medium text-slate-400">
          © 2026 AskMyCV. All rights reserved.
        </p>
        <div className="flex items-center gap-2.5 text-slate-400">
          {currentProfile.linkedinUrl && (
            <a
              href={currentProfile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-600 transition"
              title="LinkedIn"
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          )}
          {currentProfile.githubUrl && (
            <a
              href={currentProfile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-600 transition"
              title="GitHub"
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
            </a>
          )}
          {currentProfile.email && (
            <a
              href={`mailto:${currentProfile.email}`}
              className="hover:text-blue-600 transition"
              title="Email"
            >
              <Mail size={13} />
            </a>
          )}
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
