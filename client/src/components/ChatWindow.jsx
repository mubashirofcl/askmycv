import { useEffect, useRef } from "react";
import {
  Send,
  Bot,
  Sparkles,
  ShieldCheck,
  X,
  Code2,
  Briefcase,
  Database,
} from "lucide-react";
import Message from "./Message";
import QuickPrompts from "./QuickPrompts";
import TypingIndicator from "./TypingIndicator";

const mobileQuickPills = [
  {
    label: "Technical Skills",
    question: "What are your main technical skills?",
    icon: Code2,
  },
  {
    label: "Projects",
    question: "Tell me about your projects.",
    icon: Briefcase,
  },
  {
    label: "Tech Stack",
    question: "What technologies have you worked with?",
    icon: Database,
  },
];

function ChatWindow({
  messages,
  question,
  setQuestion,
  onSubmit,
  onQuickPrompt,
  loading,
  profile,
}) {
  const currentProfile = profile || {};
  const candidateName = currentProfile.name || "Candidate";
  const userInitials = currentProfile.initials || "CV";

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  return (
    <div className="flex h-full flex-col bg-slate-50/50 w-full relative overflow-hidden">
      <div className="flex-1 overflow-y-auto p-2.5 sm:p-5 space-y-3 sm:space-y-4">
        <div className="w-full max-w-4xl mx-auto space-y-3 sm:space-y-4">
          <div className="flex gap-2 sm:gap-3">
            <div className="mt-0.5 flex h-7 w-7 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-theme-gradient text-white shadow-md shadow-blue-950/25">
              <Bot size={15} className="sm:hidden" />
              <Bot size={18} className="hidden sm:block" />
            </div>

            <div className="rounded-xl sm:rounded-2xl border border-slate-200/80 bg-white p-2.5 sm:p-4 text-slate-800 shadow-2xs max-w-xl">
              <div className="flex items-center justify-between gap-3 mb-1 pb-1 border-b border-slate-100">
                <span className="text-[11px] sm:text-xs font-bold text-slate-900">
                  AskMyCV Assistant
                </span>
                <span className="text-[9px] sm:text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-100">
                  Online
                </span>
              </div>
              <p className="text-[11px] sm:text-sm leading-relaxed text-slate-700 font-medium">
                Hello! I&apos;m {candidateName}&apos;s AI Portfolio Assistant.
                Ask me anything about technical skills, project architectures,
                work history, or education.
              </p>
            </div>
          </div>

          {messages.length === 0 && (
            <div className="my-2 sm:my-6 rounded-xl sm:rounded-2xl border border-blue-200/80 bg-gradient-to-b from-white via-blue-50/30 to-indigo-50/20 p-3 sm:p-6 text-center shadow-2xs max-w-2xl mx-auto">
              <div className="mx-auto mb-1.5 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg sm:rounded-xl bg-blue-100 text-blue-700 shadow-2xs">
                <Sparkles size={16} className="sm:hidden" />
                <Sparkles size={20} className="hidden sm:block" />
              </div>
              <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 mb-0.5 sm:mb-1">
                Ask about candidate experience
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-600 max-w-md mx-auto mb-3 leading-relaxed">
                Explore skills, full-stack projects, education, and credentials
                powered by RAG vector search.
              </p>
              <QuickPrompts onSelect={onQuickPrompt} />
            </div>
          )}

          {messages.map((message, index) => (
            <Message
              key={index}
              message={message}
              userInitials={userInitials}
              onTyping={scrollToBottom}
            />
          ))}

          {loading && (
            <div className="flex gap-2 sm:gap-3">
              <div className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-lg sm:rounded-xl bg-theme-gradient text-white shadow-md shadow-blue-950/25">
                <Sparkles size={14} className="sm:hidden" />
                <Sparkles size={16} className="hidden sm:block" />
              </div>

              <div className="rounded-xl sm:rounded-2xl border border-slate-200/80 bg-white px-3 py-2 sm:px-4 sm:py-3 shadow-2xs">
                <TypingIndicator />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="border-t border-slate-200/80 bg-white/95 backdrop-blur-md p-2 sm:p-3.5 shadow-lg">
        <div className="w-full max-w-4xl mx-auto space-y-1.5 sm:space-y-2">
          {messages.length > 0 && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar sm:hidden">
              {mobileQuickPills.map((pill) => {
                const Icon = pill.icon;
                return (
                  <button
                    key={pill.label}
                    onClick={() => onQuickPrompt(pill.question)}
                    className="flex items-center gap-1 shrink-0 rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-semibold text-slate-700 active:bg-blue-50 active:text-blue-700 transition"
                  >
                    <Icon size={10} className="text-blue-700" />
                    <span>{pill.label}</span>
                  </button>
                );
              })}
            </div>
          )}

          <form
            onSubmit={onSubmit}
            className="flex items-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-1 sm:p-1.5 pl-2.5 sm:pl-3.5 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 shadow-xs transition"
          >
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={`Ask anything about ${candidateName}'s CV...`}
              className="w-full bg-transparent text-xs sm:text-sm text-slate-900 outline-none placeholder:text-slate-400 py-1 font-medium"
            />

            {question && (
              <button
                type="button"
                onClick={() => setQuestion("")}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-full transition"
                title="Clear input"
              >
                <X size={14} />
              </button>
            )}

            <button
              type="submit"
              disabled={loading || !question.trim()}
              className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-theme-gradient bg-theme-gradient-hover text-white shadow-md shadow-blue-950/25 transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
              title="Send Message"
              aria-label="Send Message"
            >
              <Send size={14} className="sm:hidden" />
              <Send size={15} className="hidden sm:block" />
            </button>
          </form>

          <div className="flex items-center justify-between px-1 text-[9px] sm:text-[10px] font-medium text-slate-400">
            <div className="flex items-center gap-1 sm:gap-1.5">
              <ShieldCheck size={11} className="text-blue-700 sm:hidden" />
              <ShieldCheck
                size={12}
                className="text-blue-700 hidden sm:block"
              />
              <span>Grounded in verified candidate vector chunks</span>
            </div>
            <span className="hidden xs:inline text-slate-400">
              Press Enter to send
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatWindow;
