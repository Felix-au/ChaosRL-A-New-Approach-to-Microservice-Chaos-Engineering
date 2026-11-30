import React, { useState } from 'react';
import { Cpu, Filter, Award, ShieldCheck, X } from 'lucide-react';
import { MethodMetadata } from '../types';
import { FigureShowcase } from '../components/FigureShowcase';

interface MethodsTabProps {
  methods: MethodMetadata[];
}

export const MethodsTab: React.FC<MethodsTabProps> = ({ methods }) => {
  const [selectedFamily, setSelectedFamily] = useState<string>('all');
  const [activeMethod, setActiveMethod] = useState<MethodMetadata | null>(null);

  const families = ['all', 'Top-5 Frozen', 'Tabular / Tree', 'Deep RL', 'Contextual Bandit', 'Ensemble', 'Baseline'];

  const filteredMethods = methods.filter((m) => {
    if (selectedFamily === 'all') return true;
    if (selectedFamily === 'Top-5 Frozen') return m.is_top5;
    return m.family.toLowerCase().includes(selectedFamily.toLowerCase());
  });

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Intro Banner */}
      <div className="gold-card p-6 space-y-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Cpu className="text-amber-400" size={22} />
              <span>The ChaosRL Model Pool & Top-5 Candidate Freeze</span>
            </h2>
            <p className="text-xs sm:text-sm text-zinc-300 mt-1 max-w-3xl">
              To test which algorithmic paradigm excels at microservice chaos engineering, we evaluated 12 candidate algorithms across distinct paradigms alongside baselines and meta-ensembles. Top-5 diverse models were cryptographically frozen into immutable SHA-256 manifests.
            </p>
          </div>
          <span className="text-xs font-mono px-3 py-1.5 rounded-lg gold-pill shrink-0">
            15 Evaluated Models
          </span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-zinc-400 flex items-center gap-1.5 mr-2">
          <Filter size={14} className="text-amber-400" /> Filter Paradigm:
        </span>
        {families.map((f) => (
          <button
            key={f}
            onClick={() => setSelectedFamily(f)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all border ${
              selectedFamily === f
                ? 'bg-amber-500 text-black font-bold border-amber-400 shadow-md shadow-amber-500/20'
                : 'bg-[#101013] text-zinc-400 border-amber-500/20 hover:text-zinc-100 hover:border-amber-500/40'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Methods Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredMethods.map((m) => {
          const isWinner = m.id === 'C12';
          return (
            <div
              key={m.id}
              onClick={() => setActiveMethod(m)}
              className={`p-5 rounded-2xl border cursor-pointer transition-all hover:scale-[1.01] flex flex-col justify-between ${
                isWinner
                  ? 'bg-gradient-to-br from-[#1f190b] to-[#101013] border-amber-400/70 shadow-gold-md'
                  : m.is_top5
                  ? 'bg-[#121216] border-amber-500/35 hover:border-amber-400/60 shadow-gold-sm'
                  : 'bg-[#0d0d10] border-amber-500/15 hover:border-amber-500/40'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#070709] text-amber-300 border border-amber-500/25">
                    {m.id}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {isWinner && (
                      <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-400/50 flex items-center gap-1">
                        <Award size={11} /> Top-1 Champion
                      </span>
                    )}
                    {m.is_top5 && !isWinner && (
                      <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-200 text-[10px] font-bold border border-amber-500/30">
                        Top-5 Frozen
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-white">{m.name}</h3>
                  <span className="text-xs text-amber-400 font-medium">{m.family}</span>
                </div>

                <p className="text-xs text-zinc-400 line-clamp-3 leading-relaxed">{m.description}</p>
              </div>

              <div className="pt-4 mt-4 border-t border-amber-500/15 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
                <span>{m.parameters > 0 ? `${m.parameters.toLocaleString()} params` : 'Handcrafted'}</span>
                <span>{m.training_time_s > 0 ? `${m.training_time_s}s train` : '0s (Rule-based)'}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Training & Selection Figures */}
      <FigureShowcase
        title="Candidate Complexity, Validation & Top-5 Selection Figures"
        subtitle="Parameter budgets (<50k CPU cap), multi-seed validation AUDC, and diversity-constrained selection."
        columns={3}
        figures={[
          {
            src: '/figures/stage6_candidate_parameter_counts_v2.png',
            title: 'Candidate Architecture Parameter Budgets',
            caption: 'All neural candidates stay strictly under the 50k soft CPU cap and 1M limit.',
            darkBg: true
          },
          {
            src: '/figures/stage7_training_curves_v2.png',
            title: 'Candidate Validation Performance (3 Seeds)',
            caption: 'Sorted validation AUDC across 3 training seeds with non-negative error whiskers and exact mean ± SD labels.',
            darkBg: true
          },
          {
            src: '/figures/stage8_top5_diversity_selection_v2.png',
            title: 'Top-5 Diversity-Constrained Freeze',
            caption: 'Top 5 models across 5 distinct algorithmic families locked via SHA-256.',
            darkBg: true
          }
        ]}
      />

      {/* Method Details Modal */}
      {activeMethod && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-xl rounded-2xl border border-amber-500/45 bg-[#101013] p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-3">
              <div>
                <span className="text-xs font-mono text-amber-400 uppercase font-bold">{activeMethod.family}</span>
                <h3 className="text-lg font-bold text-white">{activeMethod.name}</h3>
              </div>
              <button onClick={() => setActiveMethod(null)} className="p-1 text-zinc-400 hover:text-white">
                <X size={18} />
              </button>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed">{activeMethod.description}</p>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[#09090b] border border-amber-500/20">
                <span className="text-zinc-500 block text-[10px] uppercase font-bold">Parameters</span>
                <span className="font-mono text-zinc-100 font-bold">{activeMethod.parameters.toLocaleString()}</span>
              </div>
              <div className="p-3 rounded-xl bg-[#09090b] border border-amber-500/20">
                <span className="text-zinc-500 block text-[10px] uppercase font-bold">Training Duration</span>
                <span className="font-mono text-zinc-100 font-bold">{activeMethod.training_time_s} seconds</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-bold text-zinc-200">Hyperparameters & Configuration:</span>
              <pre className="p-3 rounded-xl bg-[#09090b] border border-amber-500/20 text-xs font-mono text-amber-300 overflow-x-auto">
                {JSON.stringify(activeMethod.hyperparams, null, 2)}
              </pre>
            </div>

            <div className="space-y-1">
              <span className="text-[11px] font-bold text-zinc-300 flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-amber-400" />
                <span>Cryptographic SHA-256 Checkpoint Signature:</span>
              </span>
              <div className="p-2.5 rounded-lg bg-[#09090b] border border-amber-500/20 text-[11px] font-mono text-zinc-400 break-all select-all">
                {activeMethod.frozen_hash}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
