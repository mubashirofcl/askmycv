import { useState } from "react";
import { FileText, Sparkles, ChevronDown, ChevronUp } from "lucide-react";

function getBadgeStyle(type) {
  switch (type?.toLowerCase()) {
    case "project":
      return "bg-blue-50 text-blue-700 border-blue-200/80";
    case "experience":
      return "bg-emerald-50 text-emerald-700 border-emerald-200/80";
    case "skills":
      return "bg-amber-50 text-amber-700 border-amber-200/80";
    case "education":
    case "certifications":
      return "bg-sky-50 text-sky-700 border-sky-200/80";
    default:
      return "bg-slate-100 text-slate-700 border-slate-200/80";
  }
}

function SourceCitation({ sources = [] }) {
  const [expandedIndex, setExpandedIndex] = useState(null);

  if (!sources || !sources.length) {
    return null;
  }

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="mt-3.5 border-t border-slate-100 pt-3">
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-1.5">
          <Sparkles size={13} className="text-blue-700" />
          <p className="text-xs font-bold text-slate-900">
            Retrieved CV Sources ({sources.length})
          </p>
        </div>
        <span className="text-[10px] text-slate-400 font-medium hidden xs:inline">
          Click source to view text snippet
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {sources.map((source, index) => {
          const isExpanded = expandedIndex === index;
          const displayTitle =
            source.project && source.type === "project"
              ? source.project
              : source.section || source.project || "CV Knowledge Base";

          const badgeStyle = getBadgeStyle(source.type);

          return (
            <div
              key={index}
              className={`rounded-xl border transition-all duration-200 shadow-2xs ${
                isExpanded
                  ? "border-blue-300 bg-blue-50/30 ring-2 ring-blue-500/10 sm:col-span-2"
                  : "border-slate-200/80 bg-slate-50/80 hover:bg-slate-100/90 hover:border-blue-200"
              }`}
            >
              <button
                type="button"
                onClick={() => toggleExpand(index)}
                className="w-full flex items-center justify-between gap-2.5 p-2.5 text-left cursor-pointer"
                title="Click to view retrieved chunk snippet"
              >
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-100 text-blue-700 shrink-0">
                    <FileText size={14} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-slate-900 truncate leading-tight">
                      {displayTitle}
                    </p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span
                        className={`inline-block rounded-md px-1.5 py-0.2 text-[10px] font-semibold border capitalize ${badgeStyle}`}
                      >
                        {source.type || "Context Chunk"}
                      </span>
                      {source.score && (
                        <span className="text-[10px] text-slate-500 font-medium">
                          {Math.round(source.score * 100)}% match
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="text-slate-400 hover:text-blue-600 transition p-1 shrink-0">
                  {isExpanded ? (
                    <ChevronUp size={15} />
                  ) : (
                    <ChevronDown size={15} />
                  )}
                </div>
              </button>

              {isExpanded && (
                <div className="px-3 pb-3 pt-1 border-t border-blue-100">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-bold tracking-wider text-blue-900 uppercase">
                      Retrieved Text Snippet:
                    </span>
                    {source.section && (
                      <span className="text-[10px] text-slate-500 italic">
                        {source.section}
                      </span>
                    )}
                  </div>
                  <div className="rounded-lg bg-white p-2.5 text-xs text-slate-700 border border-blue-100 font-mono leading-relaxed whitespace-pre-wrap max-h-52 overflow-y-auto shadow-inner">
                    {source.content ||
                      "No detailed snippet available for this vector chunk."}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SourceCitation;
