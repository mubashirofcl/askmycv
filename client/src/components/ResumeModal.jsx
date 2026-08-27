import { X, FileText, Download, ExternalLink, Eye } from "lucide-react";

function ResumeModal({ isOpen, onClose, profile }) {
  if (!isOpen) return null;

  const currentProfile = profile || {};
  const candidateName = currentProfile.name || "Candidate";
  const downloadFileName =
    currentProfile.resumeFileName ||
    `${candidateName.replace(/\s+/g, "_")}_Resume.pdf`;

  const rawPdfUrl = "/resume.pdf";
  const pdfEmbedUrl = "/resume.pdf#toolbar=0&navpanes=0";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-md p-2 sm:p-6 overflow-hidden animate-fade-in">
      <div className="relative w-full max-w-5xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden h-[92vh] sm:h-[90vh] flex flex-col">
        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-3 sm:px-5 py-2.5 sm:py-3 shrink-0">
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-theme-gradient text-white shadow-md shadow-blue-950/25 shrink-0">
              <FileText size={18} />
            </div>
            <div className="min-w-0">
              <h2 className="text-xs sm:text-sm font-bold text-slate-900 leading-tight truncate">
                {candidateName} - Resume
              </h2>
              <p className="text-[10px] sm:text-xs text-slate-500 font-medium truncate">
                {currentProfile.role || "Full Stack Developer"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href={rawPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 sm:gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 hover:text-blue-600 transition"
              title="Open PDF in New Tab"
            >
              <ExternalLink size={13} />
              <span>Open</span>
            </a>

            <a
              href={rawPdfUrl}
              download={downloadFileName}
              className="flex items-center gap-1 sm:gap-1.5 rounded-xl bg-theme-gradient bg-theme-gradient-hover px-3 py-1.5 text-xs font-bold text-white shadow-md shadow-blue-950/25 transition active:scale-95 cursor-pointer"
              title="Download Resume PDF"
            >
              <Download size={13} />
              <span className="hidden xs:inline">Download</span>
            </a>

            <button
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition active:scale-95 ml-0.5 cursor-pointer"
              title="Close Preview"
              aria-label="Close Preview"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="bg-blue-50 border-b border-blue-100 px-3 py-2 flex items-center justify-between text-xs text-blue-900 sm:hidden shrink-0">
          <span className="font-semibold text-[11px] truncate">
            Viewing candidate resume document
          </span>
          <a
            href={rawPdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-[11px] font-bold text-blue-700 underline shrink-0 ml-2"
          >
            <Eye size={12} />
            <span>Full Screen</span>
          </a>
        </div>

        <div className="flex-1 w-full h-full bg-slate-800 overflow-hidden relative">
          <object
            data={pdfEmbedUrl}
            type="application/pdf"
            className="w-full h-full border-none"
          >
            <div className="flex flex-col items-center justify-center h-full p-6 text-center text-white bg-slate-900 space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-theme-gradient text-white shadow-lg">
                <FileText size={24} />
              </div>
              <div className="space-y-1 max-w-sm">
                <h3 className="text-base font-bold">
                  {candidateName}&apos;s Resume PDF
                </h3>
                <p className="text-xs text-slate-300">
                  Tap below to open or download the full document on your mobile
                  browser.
                </p>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href={rawPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl bg-theme-gradient bg-theme-gradient-hover px-4 py-2.5 text-xs font-bold text-white shadow-md active:scale-95"
                >
                  <ExternalLink size={14} />
                  <span>Open PDF Viewer</span>
                </a>
                <a
                  href={rawPdfUrl}
                  download={downloadFileName}
                  className="flex items-center gap-2 rounded-xl bg-slate-800 border border-slate-700 px-4 py-2.5 text-xs font-bold text-white shadow-md active:scale-95"
                >
                  <Download size={14} />
                  <span>Download</span>
                </a>
              </div>
            </div>
          </object>
        </div>
      </div>
    </div>
  );
}

export default ResumeModal;
