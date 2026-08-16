import React, { useState } from 'react';
import { EnvironmentalAnalysis, BreedProfile } from '../../types';
import { generateMarkdownReport, downloadFile } from '../../lib/utils';
import { Copy, Check, Printer, X, FileText, Download } from 'lucide-react';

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl border transition-colors dark:border-slate-800 border-slate-200 dark:bg-slate-950 bg-white p-4 sm:p-6 shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg dark:text-slate-400 text-slate-500 hover:text-slate-900 dark:hover:text-white dark:hover:bg-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Close Report Dialog"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 border-b dark:border-slate-800 border-slate-200 pb-4 shrink-0">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 text-slate-950 font-bold shadow-lg shadow-amber-400/20">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-black dark:text-white text-slate-900">
              CanisVision™ Sensory & Telemetry Audit Report
            </h2>
            <p className="text-xs dark:text-slate-400 text-slate-600">
              Exportable biological telemetry for veterinary behaviorists, trainers, and dog owners
            </p>
          </div>
        </div>

        {/* Report Preview Body */}
        <div className="my-4 flex-1 overflow-y-auto rounded-xl border dark:border-slate-800 border-slate-200 dark:bg-slate-900/80 bg-slate-50 p-4 font-mono text-xs dark:text-slate-300 text-slate-800 leading-relaxed scrollbar-thin dark:scrollbar-thumb-slate-800 scrollbar-thumb-slate-300 whitespace-pre-wrap select-text">
          {reportText}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between gap-3 border-t dark:border-slate-800 border-slate-200 pt-4 shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold dark:text-slate-400 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            Close
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border dark:border-slate-800 border-slate-300 dark:bg-slate-900 bg-slate-100 hover:bg-slate-200 dark:hover:bg-slate-800 dark:text-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer shadow-xs"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" /> Copied!
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-slate-400" /> Copy Markdown
                </>
              )}
            </button>

            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border dark:border-slate-800 border-slate-300 dark:bg-slate-900 bg-slate-100 hover:bg-slate-200 dark:hover:bg-slate-800 dark:text-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer hidden sm:flex shadow-xs"
            >
              <Printer className="h-3.5 w-3.5 text-slate-400" /> Print Report
            </button>

            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-all cursor-pointer shadow-xs"
            >
              <Download className="h-3.5 w-3.5" /> Download .md
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
