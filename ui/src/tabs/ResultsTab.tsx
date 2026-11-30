import React, { useState } from 'react';
import { ColumnDef } from '@tanstack/react-table';
import { Award, Sparkles, TrendingUp, ChevronDown, ChevronUp } from 'lucide-react';
import { CohortData, DiscoveryCurvesData, Scale100Row } from '../types';
import { InsightEngine } from '../insight/engine';
import { METRICS } from '../insight/metrics';
import { DataTable } from '../tables/DataTable';
import { DiscoveryCurvesChart } from '../charts/DiscoveryCurvesChart';
import { FigureShowcase } from '../components/FigureShowcase';

interface ResultsTabProps {
  data: CohortData | null;
  curves: DiscoveryCurvesData | null;
  cohort: 'pre_audit' | 'post_audit';
}

export const ResultsTab: React.FC<ResultsTabProps> = ({ data, curves, cohort }) => {
  const [showDisclosure, setShowDisclosure] = useState(false);

  if (!data) return <div className="p-8 text-center text-zinc-500">Loading evaluation results...</div>;

  const rows: Scale100Row[] = data.scale100 || [];
  const headlineWins = InsightEngine.getHeadlineWins(data);
  const insights = InsightEngine.analyzeScale100(rows, cohort);

  const columns: ColumnDef<Scale100Row, any>[] = [
    {
      accessorKey: 'method',
      header: 'Evaluated Method',
      cell: ({ row }) => {
        const name = row.original.method;
        const isTop1 = name.toLowerCase().includes('top-1') || name.toLowerCase().includes('treeranker');
        const isExpert = name.toLowerCase().includes('heuristic');
        const isChaosMonkey = name.toLowerCase().includes('chaos monkey') && !name.toLowerCase().includes('chaos monkey-2');

        return (
          <div className="flex items-center gap-2">
            <span className={`font-semibold ${isTop1 ? 'text-amber-300 font-bold' : isExpert ? 'text-emerald-300' : 'text-zinc-200'}`}>
              {name}
            </span>
            {isTop1 && (
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-400/40 flex items-center gap-1">
                <Award size={11} /> Top-1
              </span>
            )}
            {isChaosMonkey && (
              <span className="px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-300 border border-rose-500/30 text-[10px] font-mono">
                Baseline
              </span>
            )}
          </div>
        );
      }
    },
    {
      accessorKey: 'audc',
      header: 'Normalized AUDC (Sample Eff.)',
      cell: ({ row }) => {
        const val = row.original.audc;
        const ci = row.original.audc_ci;
        const isWinner = val >= 0.076 && val < 0.2;
        return (
          <div>
            <span className={`font-bold ${isWinner ? 'text-amber-400 font-mono text-sm' : 'text-zinc-200'}`}>
              {METRICS.audc.format(val)}
            </span>
            {ci && <span className="block text-[10px] text-zinc-500 font-mono">{ci}</span>}
          </div>
        );
      }
    },
    {
      accessorKey: 'recall',
      header: 'Weakness Recall',
      cell: ({ row }) => {
        const val = row.original.recall;
        const ci = row.original.recall_ci;
        return (
          <div>
            <span className="text-zinc-200 font-mono font-medium">{METRICS.recall.format(val)}</span>
            {ci && <span className="block text-[10px] text-zinc-500 font-mono">{ci}</span>}
          </div>
        );
      }
    },
    {
      accessorKey: 'damage',
      header: 'Collateral Damage (SLO)',
      cell: ({ row }) => {
        const val = row.original.damage;
        const ci = row.original.damage_ci;
        const isHigh = val > 10000;
        return (
          <div>
            <span className={`font-mono ${isHigh ? 'text-rose-400 font-bold' : 'text-zinc-300'}`}>
              {METRICS.damage.format(val)}
            </span>
            {ci && <span className="block text-[10px] text-zinc-500 font-mono">{ci}</span>}
          </div>
        );
      }
    },
    {
      accessorKey: 'simple_found',
      header: 'Simple Weaknesses',
      cell: ({ row }) => (
        <span className="text-zinc-300 font-mono">{METRICS.simple_found.format(row.original.simple_found ?? 0)}</span>
      )
    },
    {
      accessorKey: 'compound_found',
      header: 'Compound Cascades',
      cell: ({ row }) => (
        <span className="text-zinc-300 font-mono">{METRICS.compound_found.format(row.original.compound_found ?? 0)}</span>
      )
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Headline Wins Banner */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Sparkles className="text-amber-400" size={18} />
            <span>Key Research Findings & Headline Wins</span>
          </h2>
          <span className="text-xs text-amber-300 font-mono font-semibold">
            {cohort === 'post_audit' ? 'Audited Run (n=30 systems, 3x Power)' : 'Original Run (n=10 systems)'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {headlineWins.map((win, idx) => (
            <div
              key={idx}
              className="gold-card gold-card-hover p-4 flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 bg-amber-500/15 px-2 py-0.5 rounded border border-amber-500/30 inline-block">
                  {win.badge}
                </span>
                <div className="text-xl font-extrabold text-white font-mono mt-1">{win.stat}</div>
                <div className="text-xs font-semibold text-zinc-200">{win.title}</div>
              </div>
              <div className="text-[11px] text-zinc-400 font-mono mt-2 pt-2 border-t border-amber-500/15">{win.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Discovery Curves Explorer */}
      <div className="space-y-3">
        <DiscoveryCurvesChart curvesData={curves} cohort={cohort} />
      </div>

      {/* Main Benchmark Data Table with Insight Blocks */}
      <div className="space-y-3">
        <DataTable
          data={rows}
          columns={columns}
          insights={insights}
          title={`Scale-100 Microservice Main Comparison (${cohort === 'post_audit' ? 'Audited Run, Combined n=30' : 'Pre-Audit Run, n=10'})`}
          searchPlaceholder="Search method or baseline..."
        />
      </div>

      {/* Statistical Hypothesis Tests Section */}
      {data.statistical_tests && data.statistical_tests.length > 0 && (
        <div className="gold-card p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-500/20 pb-3">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <TrendingUp className="text-amber-400" size={18} />
                <span>Rigorous Statistical Hypothesis Tests (Wilcoxon Signed-Rank with Holm-Bonferroni)</span>
              </h3>
              <p className="text-xs text-zinc-400">
                Evaluating null hypothesis: Does ChaosRL Top-1 yield identical discovery efficiency to Netflix Chaos Monkey?
              </p>
            </div>
            <span className="text-xs font-mono px-2.5 py-1 rounded-lg gold-pill shrink-0">
              Target α = 0.05
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-amber-500/20 bg-[#09090b]">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-[#121216] text-amber-200 border-b border-amber-500/25">
                  <th className="py-2.5 px-3">Comparison Hypothesis</th>
                  <th className="py-2.5 px-3">Mean AUDC Diff (Δ)</th>
                  <th className="py-2.5 px-3">Wilcoxon W</th>
                  <th className="py-2.5 px-3">Adjusted p-value</th>
                  <th className="py-2.5 px-3">Cohen's d</th>
                  <th className="py-2.5 px-3">Statistical Power</th>
                  <th className="py-2.5 px-3">Significance Verdict</th>
                </tr>
              </thead>
              <tbody>
                {data.statistical_tests.map((st: any, idx: number) => {
                  const compLabel = st.comparison ?? st['Hypothesis / Comparison'] ?? '';
                  const isTopWin = compLabel.includes('ChaosRL Top-1 vs Chaos Monkey') || compLabel.includes('Ensemble vs Chaos Monkey');
                  const meanDiff = st.mean_diff ?? st['Mean Paired AUDC Diff'] ?? 0;
                  const statW = st.stat_w ?? st['Wilcoxon W'] ?? 'N/A';
                  const pVal = st.p_adj ?? st.p_adjusted ?? st.p_value ?? st['Adjusted p-value'] ?? 1.0;
                  const isSig = Number(pVal) < 0.05;

                  return (
                    <tr
                      key={idx}
                      className={`border-b border-zinc-800/60 hover:bg-amber-500/[0.04] font-mono ${
                        isTopWin && isSig ? 'bg-amber-500/[0.07] text-amber-100' : 'text-zinc-300'
                      }`}
                    >
                      <td className="py-2.5 px-3 font-sans font-semibold">{compLabel}</td>
                      <td className="py-2.5 px-3">
                        {Number(meanDiff) > 0 ? `+${Number(meanDiff).toFixed(4)}` : Number(meanDiff).toFixed(4)}
                      </td>
                      <td className="py-2.5 px-3">{statW}</td>
                      <td className={`py-2.5 px-3 font-bold ${isSig ? 'text-amber-400' : 'text-zinc-400'}`}>
                        {Number(pVal) < 0.001 ? '< 0.001' : Number(pVal).toFixed(4)}
                      </td>
                      <td className="py-2.5 px-3">{st.cohen_d != null ? Number(st.cohen_d).toFixed(3) : '—'}</td>
                      <td className="py-2.5 px-3">{st.power != null ? `${(Number(st.power) * 100).toFixed(1)}%` : '—'}</td>
                      <td className="py-2.5 px-3 font-sans">
                        {isSig ? (
                          <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-400/40">
                            Statistically Significant (p &lt; 0.05)
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 text-[10px]">
                            Not Significant
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Publication Figures Showcase */}
      <FigureShowcase
        title="Publication Figures: Discovery Trajectories & Statistical Power"
        subtitle="High-resolution visualizations generated from the locked evaluation & independent audit rerun."
        columns={2}
        figures={[
          {
            src: '/figures/extended_scale100_comparison_v2.png',
            title: 'Extended Scale-100 Discovery Curves (n=30)',
            caption: 'Mean discovery curves with ±0.5σ bands and end-of-horizon values across B=100 injection steps on the audited n=30 cohort.',
            badge: 'Audited n=30',
            darkBg: true
          },
          {
            src: '/figures/extended_statistical_power_v2.png',
            title: 'Statistical Power Analysis (n=10 vs n=30)',
            caption: 'Tripling sample size from n=10 to n=30 elevates statistical power past the 96% threshold for the observed effect size.',
            badge: 'Power Curve',
            darkBg: true
          }
        ]}
      />

      {/* Collapsible Disclosure Box */}
      <div className="rounded-xl border border-amber-500/20 bg-[#0c0c0f] overflow-hidden">
        <button
          onClick={() => setShowDisclosure(!showDisclosure)}
          className="w-full px-5 py-3 flex items-center justify-between text-xs text-zinc-400 hover:text-amber-300 transition-colors"
        >
          <span className="font-semibold">About these results, evaluation parameters & methodology disclosures</span>
          {showDisclosure ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        {showDisclosure && (
          <div className="px-5 pb-5 text-xs text-zinc-400 space-y-2 border-t border-amber-500/15 pt-3 leading-relaxed">
            <p>
              • All experiments were evaluated across realistic microservice topologies with N=100 service nodes under step budget B=100.
            </p>
            <p>
              • The <strong className="text-zinc-200">Audited Run</strong> aggregates the original 10 systems with 20 additional evaluation systems (seeds 200,000–200,029) executed by the independent verification harness, bringing the cohort to n=30 systems.
            </p>
            <p>
              • Normalized AUDC is defined as the mean cumulative discovery fraction across the B=100 step budget.
            </p>
            <p>
              • 95% Confidence Intervals are computed via non-parametric bootstrap with 2,000 resamples.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
