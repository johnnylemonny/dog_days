import React, { useState } from 'react';
import { EnvironmentalAnalysis, BreedProfile } from '../../types';
import { generateMarkdownReport, downloadFile } from '../../lib/utils';
import { FileDown, Copy, Check, Printer, X, FileText } from 'lucide-react';

interface ExportReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  analysis: EnvironmentalAnalysis;
  breed: BreedProfile;
  sceneTitle: string;
}

export const ExportReportModal: React.FC<ExportReportModalProps> = ({
  isOpen,
  onClose,
  analysis,
  breed,
  sceneTitle,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const reportText = generateMarkdownReport(analysis, breed, sceneTitle);

  const handleCopy = () => {
    navigator.clipboard.writeText(reportText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const filename = `canisvision-report-${breed.id}-${Date.now()}.md`;
    downloadFile(reportText, filename, 'text/markdown');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl max-h-[85vh] flex flex-col rounded-2xl border border-slate-800 bg-slate-950 p-6 shadow-2xl ring-1 ring-white/10">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4 shrink-0">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 text-slate-950 font-bold shadow-lg shadow-amber-400/20">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-black text-white">
              CanisVision™ Sensory & Telemetry Audit Report
            </h2>
            <p className="text-xs text-slate-400">
              Exportable biological telemetry for veterinary behaviorists, trainers, and dog owners
            </p>
          </div>
        </div>

        {/* Report Preview Body */}
        <div className="my-4 flex-1 overflow-y-auto rounded-xl border border-slate-800 bg-slate-900/80 p-4 font-mono text-xs text-slate-300 leading-relaxed scrollbar-thin scrollbar-thumb-slate-800 whitespace-pre-wrap select-text">
          {reportText}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between gap-3 border-t border-slate-800 pt-4 shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors"
          >
            Close
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" /> Copied!
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-slate-400" /> Copy Markdown
                </>
              )}
            </button>

            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-semibold transition-colors cursor-pointer hidden sm:flex"
            >
              <Printer className="h-3.5 w-3.5 text-sky-400" /> Print Report
            </button>

            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 text-xs font-bold transition-all shadow-lg shadow-amber-500/20 cursor-pointer"
            >
              <FileDown className="h-3.5 w-3.5" /> Download .md
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
