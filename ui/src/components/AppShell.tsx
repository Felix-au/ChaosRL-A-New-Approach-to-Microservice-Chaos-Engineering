import React, { useState } from 'react';
import {
  Zap,
  Layers,
  BarChart3,
  TrendingUp,
  ShieldCheck,
  GitCompare,
  Lightbulb,
  Lock,
  BookOpen,
  X,
  Code
} from 'lucide-react';
import { TabId } from '../types';
import { useChaosData } from '../hooks/useChaosData';
import { OverviewTab } from '../tabs/OverviewTab';
import { ApproachTab } from '../tabs/ApproachTab';
import { MethodsTab } from '../tabs/MethodsTab';
import { ResultsTab } from '../tabs/ResultsTab';
import { EfficiencyTab } from '../tabs/EfficiencyTab';
import { SafetyTab } from '../tabs/SafetyTab';
import { OriginalVsAuditedTab } from '../tabs/OriginalVsAuditedTab';
import { InsightsTab } from '../tabs/InsightsTab';
import { RigorTab } from '../tabs/RigorTab';
import { DocsTab } from '../tabs/DocsTab';
import { InsightEngine } from '../insight/engine';

export const AppShell: React.FC = () => {
  const {
    loading,
    error,
    cohort,
    setCohort,
    activeData,
    preAuditData,
    postAuditData,
    curves,
    methods,
    architecture,
    rigor
  } = useChaosData();

  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [isDevInsightsOpen, setIsDevInsightsOpen] = useState(false);

  const tabs: Array<{ id: TabId; label: string; icon: React.ReactNode }> = [
    { id: 'overview', label: 'Overview', icon: <Zap size={15} /> },
    { id: 'approach', label: 'Approach', icon: <Layers size={15} /> },
    { id: 'methods', label: 'Methods', icon: <Code size={15} /> },
    { id: 'results', label: 'Results', icon: <BarChart3 size={15} /> },
    { id: 'efficiency', label: 'Efficiency & Scale', icon: <TrendingUp size={15} /> },
    { id: 'safety', label: 'Safety & Cost', icon: <ShieldCheck size={15} /> },
    { id: 'original_vs_audited', label: 'Original vs. Audited', icon: <GitCompare size={15} /> },
    { id: 'insights', label: 'Insights', icon: <Lightbulb size={15} /> },
    { id: 'rigor', label: 'Rigor', icon: <Lock size={15} /> },
    { id: 'docs', label: 'Docs', icon: <BookOpen size={15} /> }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-[#070709] flex flex-col items-center justify-center p-4 text-center space-y-4">
        <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/45 flex items-center justify-center animate-pulse shadow-gold-md">
          <Zap className="text-amber-400" size={24} />
        </div>
        <div className="text-zinc-100 font-bold text-sm">Initializing ChaosRL Presentation Engine...</div>
        <div className="text-xs text-zinc-500 font-mono">Loading telemetry curves, cryptographic manifests & datasets</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#070709] flex flex-col items-center justify-center p-4 text-center space-y-4">
        <div className="text-rose-400 font-bold text-base">Error Loading Project Data</div>
        <div className="text-xs text-zinc-400 font-mono max-w-md">{error}</div>
        <div className="text-xs text-zinc-500">Please run <code>python ui/scripts/build_data.py</code> to regenerate datasets.</div>
      </div>
    );
  }

  const rawScale100 = activeData?.scale100 || [];
  const evaluatedInsights = InsightEngine.analyzeScale100(rawScale100, cohort);

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100 flex flex-col selection:bg-amber-500 selection:text-black">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-[#09090c]/92 border-b border-amber-500/25 backdrop-blur-md px-4 sm:px-8 py-3 shadow-lg shadow-black/50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Logo & Identity */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
            <div className="flex items-center gap-2.5 cursor-pointer group" onClick={() => setActiveTab('overview')}>
              <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/50 flex items-center justify-center text-amber-400 shadow-gold-sm group-hover:border-amber-400 transition-colors">
                <Zap size={18} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-base tracking-tight text-white">ChaosRL</span>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 bg-amber-500/15 text-amber-300 rounded border border-amber-500/35 font-bold">
                    v1.0
                  </span>
                </div>
                <div className="text-[10px] text-zinc-400 hidden sm:block">Autonomous Microservice Chaos Engineering</div>
              </div>
            </div>
          </div>

          {/* Result-Set Toggle */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            {/* Cohort Switcher */}
            <div className="flex items-center p-0.5 rounded-xl bg-[#101014] border border-amber-500/25 text-xs font-medium">
              <button
                onClick={() => setCohort('post_audit')}
                className={`px-3 py-1 rounded-lg transition-all flex items-center gap-1.5 ${
                  cohort === 'post_audit'
                    ? 'bg-amber-500 text-black font-bold shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
                title="Audited Run: Extended n=30 systems cohort (3x power, confirmed p=0.0037)"
              >
                <span>Audited Run (n=30)</span>
                <span
                  className={`text-[9px] px-1.5 py-0.2 rounded font-mono ${
                    cohort === 'post_audit'
                      ? 'bg-black/85 text-amber-300'
                      : 'bg-zinc-800 text-zinc-400'
                  }`}
                >
                  96% Power
                </span>
              </button>
              <button
                onClick={() => setCohort('pre_audit')}
                className={`px-3 py-1 rounded-lg transition-all ${
                  cohort === 'pre_audit'
                    ? 'bg-amber-500 text-black font-bold shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
                title="Original Run: Pre-audit n=10 systems cohort"
              >
                <span>Original Run (n=10)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tab Navigation Ribbon */}
        <div className="max-w-7xl mx-auto mt-3 overflow-x-auto scrollbar-none flex items-center gap-1.5 border-t border-amber-500/15 pt-2.5">
          {tabs.map((t) => {
            const isActive = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all border ${
                  isActive
                    ? 'bg-[#1a1710] text-amber-300 font-bold border-amber-500/50 shadow-gold-sm'
                    : 'text-zinc-400 border-transparent hover:text-zinc-100 hover:bg-white/[0.04]'
                }`}
              >
                <span className={isActive ? 'text-amber-400' : 'text-zinc-500'}>{t.icon}</span>
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Tab Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-8">
        {activeTab === 'overview' && (
          <OverviewTab
            data={activeData}
            stages={architecture?.stages || []}
            onNavigateTab={(tab) => setActiveTab(tab)}
          />
        )}
        {activeTab === 'approach' && <ApproachTab data={activeData} />}
        {activeTab === 'methods' && <MethodsTab methods={methods} />}
        {activeTab === 'results' && (
          <ResultsTab data={activeData} curves={curves} cohort={cohort} />
        )}
        {activeTab === 'efficiency' && <EfficiencyTab data={activeData} cohort={cohort} />}
        {activeTab === 'safety' && <SafetyTab data={activeData} cohort={cohort} />}
        {activeTab === 'original_vs_audited' && (
          <OriginalVsAuditedTab preAuditData={preAuditData} postAuditData={postAuditData} />
        )}
        {activeTab === 'insights' && <InsightsTab data={activeData} />}
        {activeTab === 'rigor' && <RigorTab rigor={rigor} />}
        {activeTab === 'docs' && <DocsTab />}
      </main>

      {/* Footer */}
      <footer className="border-t border-amber-500/20 bg-[#070709] px-4 sm:px-8 py-5 text-xs text-zinc-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-zinc-300 font-medium">ChaosRL Research Project</span>
            <span>•</span>
            <span className="font-mono text-zinc-400">Git: {rigor?.git_commit_sha || 'ef8d59a'}</span>
            <span>•</span>
            <span className="text-amber-400 flex items-center gap-1">
              <ShieldCheck size={12} /> 104 Passing Tests
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <button
              onClick={() => setIsDevInsightsOpen(true)}
              className="text-zinc-400 hover:text-amber-300 underline decoration-amber-500/40"
            >
              Insight Engine Debugger
            </button>
            <button
              onClick={() => setActiveTab('rigor')}
              className="text-zinc-400 hover:text-zinc-200"
            >
              Audit Verification Manifest
            </button>
          </div>
        </div>
      </footer>

      {/* Developer Insights Modal */}
      {isDevInsightsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-2xl rounded-2xl border border-amber-500/40 bg-[#101013] p-6 shadow-2xl space-y-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-3">
              <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
                <Code size={16} />
                <span>Pure Insight Engine Transparency View</span>
              </div>
              <button onClick={() => setIsDevInsightsOpen(false)} className="text-zinc-400 hover:text-zinc-200">
                <X size={16} />
              </button>
            </div>

            <p className="text-xs text-zinc-300">
              The Insight Engine analyzes active cohort rows dynamically at runtime and evaluates rules without hardcoded strings:
            </p>

            <div className="space-y-3">
              {evaluatedInsights.map((ins, i) => (
                <div key={i} className="p-3 rounded-xl bg-[#09090b] border border-amber-500/20 text-xs space-y-1">
                  <div className="flex justify-between font-mono text-[10px] text-amber-400">
                    <span>{ins.ruleId}</span>
                    <span>Ratio: {ins.metrics.ratio.toFixed(2)}x</span>
                  </div>
                  <div className="font-bold text-zinc-100">{ins.headline}</div>
                  <p className="text-zinc-400">{ins.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
