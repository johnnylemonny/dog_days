import React, { useState } from 'react';
import { EnvironmentalAnalysis, BreedProfile } from '../../types';
import { CanineMonologueCard } from './CanineMonologueCard';
import { ArousalRadar } from './ArousalRadar';
import { ScentRadarCard } from './ScentRadarCard';
import { AcousticCard } from './AcousticCard';
import { HazardSafetyCard } from './HazardSafetyCard';
import { EnrichmentPlan } from './EnrichmentPlan';
import {
  FileDown,
  Sparkles,
  RefreshCw,
  Layers,
  Brain,
  Wind,
  Radio,
  AlertTriangle,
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

type TelemetryTab = 'all' | 'monologue' | 'scents' | 'acoustics' | 'hazards' | 'enrichment';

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
  const [activeTab, setActiveTab] = useState<TelemetryTab>('all');

  return (
    <div className="space-y-4">
      {/* Top Action Bar */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full scrollbar-none">
          {(
            [
              { id: 'all', label: 'All Telemetry', icon: Layers },
              { id: 'monologue', label: 'Mind Stream', icon: Brain },
              { id: 'scents', label: 'Scents', icon: Wind },
              { id: 'acoustics', label: 'Acoustics', icon: Radio },
              { id: 'hazards', label: 'Hazards', icon: AlertTriangle },
              { id: 'enrichment', label: 'Enrichment', icon: Sparkles },
            ] as { id: TelemetryTab; label: string; icon: React.ElementType }[]
          ).map((tab) => {
            const Icon = tab.icon;
            const isCurrent = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isCurrent
                    ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-500/20 font-bold'
                    : 'border border-slate-800 bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={onOpenExportReport}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-800 bg-slate-900/80 hover:bg-slate-800 text-slate-300 text-xs font-semibold transition-colors cursor-pointer"
            title="Export full canine sensory audit report"
          >
            <FileDown className="h-3.5 w-3.5 text-sky-400" />
            <span className="hidden sm:inline">Export Report</span>
          </button>

          <button
            onClick={onReanalyzeWithGemini}
            disabled={isAnalyzing}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 text-xs font-bold transition-all shadow-lg shadow-amber-500/20 cursor-pointer disabled:opacity-50"
            title="Re-run Google Gemini Multimodal analysis on this scene"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${isAnalyzing ? 'animate-spin' : ''}`}
            />
            <span>{isAnalyzing ? 'Analyzing...' : 'Gemini AI Telemetry'}</span>
          </button>
        </div>
      </div>

      {/* Persistent Arousal Radar Overview */}
      <ArousalRadar
        arousalLevel={analysis.arousalLevel}
        interestIndex={analysis.canineInterestIndex}
        category={analysis.arousalCategory}
        heartRateBpm={analysis.estimatedHeartRateBpm}
      />

      {/* Tabbed Content Views */}
      <div className="space-y-4">
        {(activeTab === 'all' || activeTab === 'monologue') && (
          <CanineMonologueCard
            monologue={analysis.monologue}
            breedName={breed.name}
          />
        )}

        {(activeTab === 'all' || activeTab === 'scents') && (
          <ScentRadarCard
            scentVectors={analysis.scentVectors}
            selectedVectorId={selectedVectorId}
            onSelectVector={onSelectVector}
          />
        )}

        {(activeTab === 'all' || activeTab === 'acoustics') && (
          <AcousticCard
            acousticVectors={analysis.acousticVectors}
            selectedVectorId={selectedVectorId}
            onSelectVector={onSelectVector}
            soundEnabled={soundEnabled}
          />
        )}

        {(activeTab === 'all' || activeTab === 'hazards') && (
          <HazardSafetyCard
            hazards={analysis.hazards}
            selectedVectorId={selectedVectorId}
            onSelectVector={onSelectVector}
          />
        )}

        {(activeTab === 'all' || activeTab === 'enrichment') && (
          <EnrichmentPlan protocols={analysis.enrichmentPlan} />
        )}
      </div>
    </div>
  );
};
