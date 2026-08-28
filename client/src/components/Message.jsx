import { useState, useEffect } from "react";
import { Bot, CheckCheck, Copy, Check } from "lucide-react";
import SourceCitation from "./SourceCitation";

function parseLineWithBold(text, keyPrefix) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong
          key={`${keyPrefix}-${i}`}
          className="font-semibold text-slate-900"
        >
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

function FormattedContent({ content, isTyping }) {
  if (!content && !isTyping) return null;

  const lines = (content || "").split("\n");
  const elements = [];
  let currentList = [];

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    const isLastLine = idx === lines.length - 1;

    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      currentList.push(
        <li
          key={`li-${idx}`}
          className="ml-4 list-disc marker:text-blue-600 pl-1 text-slate-700"
        >
          {parseLineWithBold(trimmed.substring(2), `li-${idx}`)}
          {isTyping && isLastLine && (
            <span className="inline-block w-1.5 h-3.5 ml-1 bg-blue-600 animate-pulse align-middle rounded-xs" />
          )}
        </li>,
      );
    } else {
      if (currentList.length > 0) {
        elements.push(
          <ul key={`ul-${idx}`} className="my-2 space-y-1.5 text-xs sm:text-sm">
            {currentList}
          </ul>,
        );
        currentList = [];
      }
      if (trimmed === "") {
        elements.push(<div key={`br-${idx}`} className="h-1.5" />);
      } else {
        elements.push(
          <p
            key={`p-${idx}`}
            className="text-xs sm:text-sm leading-relaxed text-slate-700"
          >
            {parseLineWithBold(trimmed, `p-${idx}`)}
            {isTyping && isLastLine && (
              <span className="inline-block w-1.5 h-3.5 ml-1 bg-blue-600 animate-pulse align-middle rounded-xs" />
            )}
          </p>,
        );
      }
    }
  });

  if (currentList.length > 0) {
    elements.push(
      <ul key={`ul-end`} className="my-2 space-y-1.5 text-xs sm:text-sm">
        {currentList}
      </ul>,
    );
  }

  return <div className="space-y-1.5">{elements}</div>;
}

function Message({ message, userInitials, onTyping }) {
  const isUser = message.role === "user";
  const [copied, setCopied] = useState(false);

  const fullContent = message.content || "";
  const [displayedLength, setDisplayedLength] = useState(() => {
    if (isUser || !fullContent || message.typed) {
      return fullContent.length;
    }
    return 0;
  });

  useEffect(() => {
    if (isUser || !fullContent) return;

    if (displayedLength < fullContent.length) {
      const remaining = fullContent.length - displayedLength;
      const step = Math.max(
        1,
        Math.min(remaining, Math.ceil(fullContent.length / 180)),
      );

      const timer = setTimeout(() => {
        setDisplayedLength((prev) => {
          const next = Math.min(prev + step, fullContent.length);
          if (next === fullContent.length) {
            message.typed = true;
          }
          return next;
        });
        if (onTyping) {
          onTyping();
        }
      }, 25);

      return () => clearTimeout(timer);
    }
  }, [displayedLength, fullContent, isUser, message, onTyping]);

  const isTyping = !isUser && displayedLength < fullContent.length;
  const displayedContent = isUser
    ? fullContent
    : fullContent.substring(0, displayedLength);

  const handleCopy = () => {
    if (fullContent) {
      navigator.clipboard.writeText(fullContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className={`flex gap-2.5 sm:gap-3 ${
        isUser ? "justify-end" : "justify-start"
      } animate-fade-in`}
    >
      {!isUser && (
        <div className="mt-0.5 flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl bg-theme-gradient text-white shadow-md shadow-blue-950/25">
          <Bot size={18} />
        </div>
      )}

      <div
        className={`max-w-[90%] sm:max-w-[84%] ${
          isUser
            ? "rounded-2xl rounded-tr-xs bg-theme-gradient text-white px-4 py-3 sm:px-5 sm:py-3.5 shadow-md shadow-blue-950/25"
            : "rounded-2xl rounded-tl-xs bg-white border border-slate-200/80 px-4 py-3.5 sm:px-5 sm:py-4 text-slate-800 shadow-2xs"
        }`}
      >
        {!isUser && (
          <div className="flex items-center justify-between gap-4 mb-2.5 pb-2 border-b border-slate-100">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-slate-900">AskMyCV</span>
              <span className="rounded-md bg-blue-50 px-1.5 py-0.5 text-[9px] font-bold text-blue-700 border border-blue-100">
                AI Answer
              </span>
            </div>

            <button
              onClick={handleCopy}
              className="flex items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-blue-600 transition"
              title="Copy Answer"
            >
              {copied ? (
                <>
                  <Check size={13} className="text-emerald-600" />
                  <span className="text-emerald-600 font-bold">Copied</span>
                </>
              ) : (
                <>
                  <Copy size={13} />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        )}

        {isUser ? (
          <p className="whitespace-pre-wrap text-xs sm:text-sm leading-relaxed font-medium text-white break-words">
            {fullContent}
          </p>
        ) : (
          <FormattedContent content={displayedContent} isTyping={isTyping} />
        )}

        {isUser && (
          <div className="flex items-center justify-end gap-1 mt-1 text-[10px] text-white/80 font-medium">
            <CheckCheck size={13} className="text-white/90" />
          </div>
        )}

        {!isUser && !isTyping && <SourceCitation sources={message.sources} />}
      </div>

      {isUser && (
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white font-bold text-xs shadow-xs">
          {userInitials || "U"}
        </div>
      )}
    </div>
  );
}

export default Message;
