import React, { useState } from 'react';
import {
  getStoredApiKey,
  setStoredApiKey,
  getStoredModel,
  setStoredModel,
  AVAILABLE_MODELS,
} from '../../lib/gemini/keyVault';
import { testGeminiApiKey } from '../../lib/gemini/client';
import { Key, ExternalLink, Check, AlertCircle, X, Shield } from 'lucide-react';

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onKeyUpdated: () => void;
}

export const ApiKeyModal: React.FC<ApiKeyModalProps> = ({
  isOpen,
  onClose,
  onKeyUpdated,
}) => {
  const [apiKey, setApiKey] = useState(getStoredApiKey());
  const [selectedModel, setSelectedModel] = useState(getStoredModel());
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);

  if (!isOpen) return null;

  const handleSave = () => {
    setStoredApiKey(apiKey);
    setStoredModel(selectedModel);
    onKeyUpdated();
    onClose();
  };

  const handleTestKey = async () => {
    if (!apiKey.trim()) {
      setTestResult({ success: false, message: 'Please enter a Gemini API Key first.' });
      return;
    }
    setIsTesting(true);
    setTestResult(null);
    const res = await testGeminiApiKey(apiKey.trim(), selectedModel);
    setIsTesting(false);
    setTestResult(res);
  };

  const handleClearKey = () => {
    setApiKey('');
    setStoredApiKey('');
    setTestResult(null);
    onKeyUpdated();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-950 p-6 shadow-2xl ring-1 ring-white/10 space-y-5">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 text-slate-950 shadow-lg shadow-amber-400/20 font-bold">
            <Key className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-black text-white">
              Google AI Studio & Gemini Settings
            </h2>
            <p className="text-xs text-slate-400">
              Configure your Google AI Gemini API Key & Model for real-time canine telemetry
            </p>
          </div>
        </div>

        {/* Gemini Model Selector */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-300 flex items-center justify-between">
            <span>Selected Google Gemini Model</span>
            <span className="text-[10px] font-mono text-emerald-400">Free Tier Friendly</span>
          </label>
          <div className="space-y-1.5">
            {AVAILABLE_MODELS.map((model) => {
              const isSelected = selectedModel === model.id;

              return (
                <div
                  key={model.id}
                  onClick={() => setSelectedModel(model.id)}
                  className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'border-amber-400 bg-amber-950/40 ring-1 ring-amber-400/30'
                      : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-200">
                        {model.name}
                      </span>
                      <span className="text-[9.5px] font-mono px-1.5 py-0.2 rounded bg-slate-800 text-sky-300">
                        {model.tag}
                      </span>
                    </div>
                    <p className="text-[10.5px] text-slate-400 mt-0.5">
                      {model.description}
                    </p>
                  </div>
                  {isSelected && <Check className="h-4 w-4 text-amber-400 shrink-0 ml-2" />}
                </div>
              );
            })}
          </div>
        </div>

        {/* API Key Input */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-300">
            <span>Gemini API Key (BYOK)</span>
            <a
              href="https://aistudio.google.com/app/apikey"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400 hover:text-sky-300 flex items-center gap-1 font-normal hover:underline"
            >
              Get Free Key at Google AI Studio <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          <div className="relative">
            <input
              type="password"
              placeholder="AIzaSy..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="w-full rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 outline-none font-mono"
            />
          </div>

          <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
            <Shield className="h-3.5 w-3.5 text-emerald-400" />
            <span>
              Your key is saved exclusively in your browser's <code className="text-slate-300">localStorage</code>. It is never sent to any third-party server.
            </span>
          </div>
        </div>

        {/* Test Result Message */}
        {testResult && (
          <div
            className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
              testResult.success
                ? 'border-emerald-500/40 bg-emerald-950/40 text-emerald-300'
                : 'border-rose-500/40 bg-rose-950/40 text-rose-300'
            }`}
          >
            {testResult.success ? (
              <Check className="h-4 w-4 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            )}
            <p className="leading-snug">{testResult.message}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-between gap-3 border-t border-slate-800 pt-4">
          <button
            onClick={handleClearKey}
            className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-rose-400 hover:bg-slate-900 transition-colors cursor-pointer"
          >
            Clear Stored Key
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleTestKey}
              disabled={isTesting || !apiKey.trim()}
              className="px-3.5 py-2 rounded-xl border border-slate-800 bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-slate-200 transition-colors disabled:opacity-50 cursor-pointer"
            >
              {isTesting ? 'Pinging Google AI...' : 'Test Connection'}
            </button>

            <button
              onClick={handleSave}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 text-xs font-bold transition-all shadow-lg shadow-amber-500/20 cursor-pointer"
            >
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
