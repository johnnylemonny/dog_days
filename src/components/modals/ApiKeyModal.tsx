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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border transition-colors dark:border-slate-800 border-slate-200 dark:bg-slate-950 bg-white p-4 sm:p-6 shadow-2xl space-y-4 sm:space-y-5 scrollbar-thin">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg dark:text-slate-400 text-slate-500 hover:text-slate-900 dark:hover:text-white dark:hover:bg-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Close API Key Settings"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 border-b dark:border-slate-800 border-slate-200 pb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 text-slate-950 shadow-lg shadow-amber-400/20 font-bold">
            <Key className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-black dark:text-white text-slate-900">
              Google AI Studio & Gemini Settings
            </h2>
            <p className="text-xs dark:text-slate-400 text-slate-600">
              Configure your Google AI Gemini API Key & Model for real-time canine telemetry
            </p>
          </div>
        </div>

        {/* Gemini Model Selector */}
        <div className="space-y-2">
          <label className="text-xs font-bold dark:text-slate-300 text-slate-700 flex items-center justify-between">
            <span>Selected Google Gemini Model</span>
            <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-bold">Free Tier Friendly</span>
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
                      ? 'border-amber-500 dark:border-amber-400 bg-amber-50 dark:bg-amber-950/40 ring-1 ring-amber-400/30'
                      : 'dark:border-slate-800 border-slate-200 dark:bg-slate-900/60 bg-slate-50 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold dark:text-white text-slate-900">{model.name}</span>
                      <span className="text-[9px] font-mono dark:text-sky-300 text-sky-700 dark:bg-sky-950/80 bg-sky-50 px-1.5 py-0.5 rounded border dark:border-sky-800/40 border-sky-200 font-semibold">
                        {model.tag}
                      </span>
                    </div>
                    <p className="text-[10.5px] dark:text-slate-400 text-slate-600 mt-0.5">{model.description}</p>
                  </div>
                  {isSelected && <Check className="h-4 w-4 text-amber-500 shrink-0" />}
                </div>
              );
            })}
          </div>
        </div>

        {/* API Key Input */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <label className="font-bold dark:text-slate-300 text-slate-700">
              Gemini API Key (BYOK)
            </label>
            <a
              href="https://aistudio.google.com/app/apikey"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] text-sky-600 dark:text-sky-400 hover:underline flex items-center gap-1 font-semibold"
            >
              Get Free Key at Google AI Studio <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          <input
            type="password"
            placeholder="AIzaSy..."
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border dark:border-slate-800 border-slate-300 dark:bg-slate-900 bg-slate-50 font-mono text-xs dark:text-white text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all shadow-xs"
          />

          <div className="flex items-center gap-1.5 text-[10.5px] text-emerald-700 dark:text-emerald-400">
            <Shield className="h-3.5 w-3.5 shrink-0" />
            <span>
              Your key is saved exclusively in your browser's <code>localStorage</code>. It is never sent to any third-party server.
            </span>
          </div>
        </div>

        {/* Test Result Message */}
        {testResult && (
          <div
            className={`p-2.5 rounded-xl border text-xs flex items-center gap-2 animate-in fade-in ${
              testResult.success
                ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                : 'border-rose-500/50 bg-rose-500/10 text-rose-700 dark:text-rose-300'
            }`}
          >
            {testResult.success ? (
              <Check className="h-4 w-4 text-emerald-500 shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 text-rose-500 shrink-0" />
            )}
            <span>{testResult.message}</span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-between gap-2 border-t dark:border-slate-800 border-slate-200 pt-4">
          <button
            onClick={handleClearKey}
            className="text-xs dark:text-slate-400 text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
          >
            Clear Stored Key
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleTestKey}
              disabled={isTesting || !apiKey.trim()}
              className="px-3.5 py-2 rounded-xl border dark:border-slate-700 border-slate-300 dark:bg-slate-900 bg-slate-100 hover:bg-slate-200 dark:hover:bg-slate-800 dark:text-slate-200 text-slate-700 text-xs font-semibold transition-all cursor-pointer disabled:opacity-40"
            >
              {isTesting ? 'Testing...' : 'Test Connection'}
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-all cursor-pointer shadow-xs"
            >
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
