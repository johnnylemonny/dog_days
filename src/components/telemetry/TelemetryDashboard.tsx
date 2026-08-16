import React, { useState } from 'react';
import { EnvironmentalAnalysis, BreedProfile } from '../../types';
import { CanineMonologueCard } from './CanineMonologueCard';
import { ArousalRadar } from './ArousalRadar';
import { ScentRadarCard } from './ScentRadarCard';
import { AcousticCard } from './AcousticCard';
import { HazardSafetyCard } from './HazardSafetyCard';
import { EnrichmentPlan } from './EnrichmentPlan';
import {
  Sparkles,
  FileText,
  Activity,
  Layers,
} from 'lucide-react';

interface TelemetryDashboardProps {
  analysis: EnvironmentalAnalysis;
  breed: BreedProfile;
  selectedVectorId: string | null;
  onSelectVector: (id: string | null) => void;
  onReanalyzeWithGemini: () => void;
  onOpenExportReport: () => void;
  isAnalyzing: boolean;
  soundEnabled: boolean;
}

export const TelemetryDashboard: React.FC<TelemetryDashboardProps> = ({
  analysis,
  breed,
  selectedVectorId,
  onSelectVector,
  onReanalyzeWithGemini,
  onOpenExportReport,
  isAnalyzing,
  soundEnabled,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'monologue' | 'senses' | 'safety'>(
    'all'
  );

  return (
    <div className="space-y-4 w-full max-w-full overflow-x-hidden min-w-0">
      {/* Action Header Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 rounded-2xl border transition-colors dark:border-slate-800 border-slate-200 dark:bg-slate-900/90 bg-white p-2 sm:p-2.5 shadow-sm dark:shadow-xl backdrop-blur-md w-full min-w-0">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-1 w-full sm:w-auto">
          <button
            onClick={() => setActiveTab('all')}
            className={`flex-1 sm:flex-none px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer text-center ${
              activeTab === 'all'
                ? 'bg-amber-400 text-slate-950 shadow-xs'
                : 'dark:text-slate-400 text-slate-600 hover:text-slate-900 dark:hover:text-white dark:hover:bg-slate-800 bg-slate-100 dark:bg-transparent'
            }`}
          >
            <span className="flex items-center justify-center gap-1.5">
              <Layers className="h-3.5 w-3.5" /> All Insights
            </span>
          </button>

          <button
            onClick={() => setActiveTab('monologue')}
            className={`flex-1 sm:flex-none px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer text-center ${
              activeTab === 'monologue'
                ? 'bg-amber-400 text-slate-950 shadow-xs'
                : 'dark:text-slate-400 text-slate-600 hover:text-slate-900 dark:hover:text-white dark:hover:bg-slate-800 bg-slate-100 dark:bg-transparent'
            }`}
          >
            <span className="flex items-center justify-center gap-1.5">
              <Activity className="h-3.5 w-3.5" /> Dog Thoughts
            </span>
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2 w-full sm:w-auto">
          {/* Export Report */}
          <button
            onClick={onOpenExportReport}
            className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl border dark:border-slate-700 border-slate-300 dark:bg-slate-950/80 bg-slate-50 dark:text-slate-200 text-slate-700 text-xs font-bold hover:border-amber-500/50 hover:text-amber-600 dark:hover:text-amber-300 transition-all cursor-pointer shadow-xs whitespace-nowrap"
            title="Export Senses & Safety Report"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Export Report</span>
          </button>

          {/* Re-analyze with Gemini */}
          <button
            onClick={onReanalyzeWithGemini}
            disabled={isAnalyzing}
            className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 text-xs font-black transition-all cursor-pointer shadow-md shadow-amber-500/20 disabled:opacity-50 whitespace-nowrap"
            title="Run Live Multimodal Scene Analysis via Gemini"
          >
            <Sparkles className={`h-3.5 w-3.5 ${isAnalyzing ? 'animate-spin' : ''}`} />
            <span>{isAnalyzing ? 'Analyzing...' : 'Gemini AI Analyze'}</span>
          </button>
        </div>
      </div>

      {/* Tab Contents */}
      {(activeTab === 'all' || activeTab === 'monologue') && (
        <>
          <ArousalRadar
            canineInterestIndex={analysis.canineInterestIndex}
            arousalLevel={analysis.arousalLevel}
            arousalCategory={analysis.arousalCategory}
            estimatedHeartRateBpm={analysis.estimatedHeartRateBpm}
          />

          <CanineMonologueCard
            monologue={analysis.monologue}
            breed={breed}
            soundEnabled={soundEnabled}
          />
        </>
      )}

      {(activeTab === 'all' || activeTab === 'senses') && (
        <>
          <ScentRadarCard
            scentVectors={analysis.scentVectors}
            selectedVectorId={selectedVectorId}
            onSelectVector={onSelectVector}
          />

          <AcousticCard
            acousticVectors={analysis.acousticVectors}
            selectedVectorId={selectedVectorId}
            onSelectVector={onSelectVector}
            soundEnabled={soundEnabled}
          />
        </>
      )}

      {(activeTab === 'all' || activeTab === 'safety') && (
        <>
          <HazardSafetyCard hazards={analysis.hazards} />
          <EnrichmentPlan protocols={analysis.enrichmentPlan} />
        </>
      )}
    </div>
  );
};
