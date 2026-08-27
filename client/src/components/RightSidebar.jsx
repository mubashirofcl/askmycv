import {
  Sparkles,
  CheckCircle2,
  FileText,
  FolderGit2,
  ShieldCheck,
} from "lucide-react";

function RightSidebar({ profile }) {
  const currentProfile = profile || {};

  return (
    <aside className="flex flex-col justify-between h-full bg-white/90 backdrop-blur-xs p-3.5 border-l border-slate-200/80 overflow-y-auto space-y-3.5">
      <div className="space-y-3.5">
        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-3.5 space-y-2.5 shadow-2xs">
          <div className="flex items-center gap-2 text-blue-600 font-bold text-xs">
            <Sparkles size={15} />
            <h3 className="text-slate-900 font-bold text-xs tracking-tight">
              About AskMyCV
            </h3>
          </div>

          <p className="text-[11px] text-slate-600 leading-relaxed font-medium">
            Your AI-powered assistant that answers questions using professional
            CV data.
          </p>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white border border-slate-200/70 shadow-2xs">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                <CheckCircle2 size={13} />
              </div>
              <div>
                <p className="text-[11px] font-bold text-slate-900 leading-tight">
                  Accurate Answers
                </p>
                <p className="text-[10px] font-medium text-slate-400">
                  Based on verified information
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white border border-slate-200/70 shadow-2xs">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                <FileText size={13} />
              </div>
              <div>
                <p className="text-[11px] font-bold text-slate-900 leading-tight">
                  Source Based
                </p>
                <p className="text-[10px] font-medium text-slate-400">
                  Every answer has a source
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white border border-slate-200/70 shadow-2xs">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                <ShieldCheck size={13} />
              </div>
              <div>
                <p className="text-[11px] font-bold text-slate-900 leading-tight">
                  RAG Grounded
                </p>
                <p className="text-[10px] font-medium text-slate-400">
                  Grounded in CV vectors
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-2xs space-y-2">
          <div className="flex items-center gap-2 pb-1.5 border-b border-slate-100">
            <FolderGit2 size={15} className="text-blue-600" />
            <h3 className="text-xs font-bold text-slate-900 tracking-tight">
              My Quick Info
            </h3>
          </div>

          <div className="space-y-1 text-xs">
            <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50/80 border border-slate-100">
              <span className="text-[10px] font-medium text-slate-500">
                Name
              </span>
              <span className="font-bold text-[11px] text-slate-900">
                {currentProfile.name || "Loading..."}
              </span>
            </div>

            <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50/80 border border-slate-100">
              <span className="text-[10px] font-medium text-slate-500">
                Role
              </span>
              <span className="font-bold text-[11px] text-slate-900">
                {currentProfile.role || "Developer"}
              </span>
            </div>

            <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50/80 border border-slate-100">
              <span className="text-[10px] font-medium text-slate-500">
                Experience
              </span>
              <span className="font-bold text-[11px] text-slate-900">
                {currentProfile.experience || "Full Stack"}
              </span>
            </div>

            <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50/80 border border-slate-100">
              <span className="text-[10px] font-medium text-slate-500">
                Location
              </span>
              <span className="font-bold text-[11px] text-slate-900">
                {currentProfile.location || "India"}
              </span>
            </div>

            <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50/80 border border-slate-100">
              <span className="text-[10px] font-medium text-slate-500">
                Education
              </span>
              <span className="font-bold text-[11px] text-slate-900">
                {currentProfile.education || "Graduate"}
              </span>
            </div>

            {currentProfile.email && (
              <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50/80 border border-slate-100">
                <span className="text-[10px] font-medium text-slate-500">
                  Contact
                </span>
                <span
                  className="font-bold text-[11px] text-slate-900 truncate max-w-[160px]"
                  title={currentProfile.email}
                >
                  {currentProfile.email}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}

export default RightSidebar;
