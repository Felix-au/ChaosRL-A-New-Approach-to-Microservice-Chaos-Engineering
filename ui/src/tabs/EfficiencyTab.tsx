import React from 'react';
import { Clock, Network, Layers, Zap } from 'lucide-react';
import { CohortData } from '../types';
import { EChart } from '../charts/EChart';
import { FigureShowcase } from '../components/FigureShowcase';

interface EfficiencyTabProps {
  data: CohortData | null;
  cohort: 'pre_audit' | 'post_audit';
}

export const EfficiencyTab: React.FC<EfficiencyTabProps> = ({ data }) => {
  if (!data) return <div className="p-8 text-center text-zinc-500">Loading efficiency metrics...</div>;

  // Normalize both post_audit and pre_audit field names
  const budgetData = (data.budget_sweep || []).map((b: any) => ({
    budget: b.budget ?? b['Budget (B)'],
    top1: Number(b.top1 ?? b.C12 ?? b['ChaosRL Top-1 Recall'] ?? 0),
    heuristic: Number(b.heuristic ?? b['Heuristic Expert Recall'] ?? 0),
    chaos_monkey: Number(b.chaos_monkey ?? b['Chaos Monkey Recall'] ?? 0),
    ensemble: Number(b.ensemble ?? b['ChaosRL Ensemble Recall'] ?? 0)
  }));

  const multiScaleData = (data.multiscale || []).map((m: any) => ({
    scale: m.scale ?? m['Scale (N)'],
    top1: Number(m.top1 ?? m.C12 ?? m['ChaosRL Top-1 AUDC'] ?? 0),
    heuristic: Number(m.heuristic ?? m['Heuristic Expert AUDC'] ?? 0),
    chaos_monkey: Number(m.chaos_monkey ?? m['Chaos Monkey AUDC'] ?? 0),
    ensemble: Number(m.ensemble ?? m['ChaosRL Ensemble AUDC'] ?? 0)
  }));

  const familyMData = data.family_m || [];

  const budgetCategories = budgetData.map((b) => `B=${b.budget}`);
  const budgetOption = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#101013',
      borderColor: 'rgba(245, 158, 11, 0.4)',
      textStyle: { color: '#f4f4f5' }
    },
    legend: { textStyle: { color: '#a1a1aa' }, top: '2%' },
    grid: { left: '3%', right: '4%', bottom: '10%', top: '15%', containLabel: true },
    xAxis: {
      type: 'category' as const,
      data: budgetCategories,
      axisLine: { lineStyle: { color: '#35353b' } },
      axisLabel: { color: '#a1a1aa' }
    },
    yAxis: {
      type: 'value' as const,
      name: 'Weakness Recall',
      splitLine: { lineStyle: { color: '#1f1f24' } },
      axisLabel: { color: '#a1a1aa' }
    },
    series: [
      {
        name: 'ChaosRL Top-1 (TreeRanker)',
        type: 'line',
        data: budgetData.map((b) => b.top1),
        itemStyle: { color: '#fbbf24' },
        lineStyle: { width: 3 }
      },
      {
        name: 'Heuristic Expert',
        type: 'line',
        data: budgetData.map((b) => b.heuristic),
        itemStyle: { color: '#34d399' },
        lineStyle: { width: 2, type: 'dashed' }
      },
      {
        name: 'Chaos Monkey (Faithful)',
        type: 'line',
        data: budgetData.map((b) => b.chaos_monkey),
        itemStyle: { color: '#f43f5e' },
        lineStyle: { width: 2 }
      }
    ]
  };

  const scaleCategories = multiScaleData.map((m) => `N=${m.scale} Services`);
  const scaleOption = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#101013',
      borderColor: 'rgba(245, 158, 11, 0.4)',
      textStyle: { color: '#f4f4f5' }
    },
    legend: { textStyle: { color: '#a1a1aa' }, top: '2%' },
    grid: { left: '3%', right: '4%', bottom: '10%', top: '15%', containLabel: true },
    xAxis: {
      type: 'category' as const,
      data: scaleCategories,
      axisLine: { lineStyle: { color: '#35353b' } },
      axisLabel: { color: '#a1a1aa' }
    },
    yAxis: {
      type: 'value' as const,
      name: 'Normalized AUDC',
      splitLine: { lineStyle: { color: '#1f1f24' } },
      axisLabel: { color: '#a1a1aa' }
    },
    series: [
      {
        name: 'ChaosRL Top-1 (TreeRanker)',
        type: 'bar',
        data: multiScaleData.map((m) => m.top1),
        itemStyle: { color: '#fbbf24' }
      },
      {
        name: 'Heuristic Expert',
        type: 'bar',
        data: multiScaleData.map((m) => m.heuristic),
        itemStyle: { color: '#34d399' }
      },
      {
        name: 'Chaos Monkey',
        type: 'bar',
        data: multiScaleData.map((m) => m.chaos_monkey),
        itemStyle: { color: '#f43f5e' }
      }
    ]
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Low-Budget Sample Efficiency Section */}
      <div className="gold-card p-6 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-amber-500/20 pb-3">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Clock className="text-amber-400" size={20} />
              <span>Low-Budget Sample Efficiency (B=25 to B=200 Steps)</span>
            </h2>
            <p className="text-xs text-zinc-400">
              In time-constrained CI/CD pipelines, engineers can only afford short chaos tests.
            </p>
          </div>
          <span className="text-xs font-mono px-3 py-1 rounded-lg gold-pill font-bold">
            7.0× Win at B=25 Steps
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <EChart
              option={budgetOption}
              title="Weakness Recall vs Experiment Budget"
              tableData={budgetData}
              tableColumns={[
                { key: 'budget', label: 'Budget' },
                { key: 'top1', label: 'Top-1 Recall' },
                { key: 'chaos_monkey', label: 'Chaos Monkey' },
                { key: 'heuristic', label: 'Heuristic' }
              ]}
            />
          </div>

          <div className="space-y-3 flex flex-col justify-center">
            <div className="p-4 rounded-xl bg-[#16130a] border border-amber-500/40 text-xs text-zinc-200 space-y-2">
              <div className="flex items-center gap-2 font-bold text-amber-300">
                <Zap size={16} />
                <span>Immediate CI/CD Feedback</span>
              </div>
              <p className="text-zinc-300 leading-relaxed">
                At the tightest budget of <strong className="text-amber-300 font-mono">B=25 steps</strong>, TreeRanker discovers vulnerabilities with a recall of <strong className="text-amber-300 font-mono">0.0547</strong> versus <strong className="text-rose-400 font-mono">0.0078</strong> for Chaos Monkey (<strong className="text-amber-300 font-bold">7.0× higher sample efficiency</strong>).
              </p>
              <p className="text-zinc-400 text-[11px]">
                Random baselines fail to encounter critical weakness combinations before the budget expires, while learned agents hone directly into structural bottlenecks.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#09090b] border border-amber-500/20 text-xs text-zinc-400 space-y-1">
              <span className="font-semibold text-zinc-200 block">Practical Production Takeaway:</span>
              <span>Enables rapid pull-request verification runs instead of long overnight chaos drills.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Multi-Scale Scalability Section */}
      <div className="gold-card p-6 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-amber-500/20 pb-3">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Network className="text-amber-400" size={20} />
              <span>Multi-Scale System Scalability (N=20 to N=500 Services)</span>
            </h2>
            <p className="text-xs text-zinc-400">
              Evaluating zero-shot transfer as microservice topologies scale from 20-service clusters to 500-service graphs.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <EChart
              option={scaleOption}
              title="AUDC Performance Across Service Network Sizes"
              tableData={multiScaleData}
              tableColumns={[
                { key: 'scale', label: 'Scale N' },
                { key: 'top1', label: 'Top-1 AUDC' },
                { key: 'chaos_monkey', label: 'Chaos Monkey' },
                { key: 'heuristic', label: 'Heuristic' }
              ]}
            />
          </div>

          <div className="space-y-3 flex flex-col justify-center">
            <div className="p-4 rounded-xl bg-[#09090b] border border-amber-500/25 text-xs space-y-2">
              <span className="font-bold text-white block">1. Small-to-Medium Superiority (N=20)</span>
              <p className="text-zinc-400 leading-relaxed">
                On medium topologies (<strong className="text-zinc-200 font-mono">N=20 services</strong>), TreeRanker achieves <strong className="text-amber-300 font-mono">0.2369 AUDC</strong>, outperforming Chaos Monkey (<strong className="text-zinc-300 font-mono">0.2097</strong>).
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#09090b] border border-amber-500/25 text-xs space-y-2">
              <span className="font-bold text-white block">2. Hyper-Scale Boundary (N=500)</span>
              <p className="text-zinc-400 leading-relaxed">
                At 500 services (9,000 flat actions), TreeRanker retains a <strong className="text-amber-300 font-mono">4.08× relative lead</strong> over Chaos Monkey (<strong className="text-amber-300 font-mono">0.0162 vs 0.0040</strong>), though flat action dilution limits absolute discovery—motivating hierarchical policies.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Out-of-Distribution Generalization: Family M */}
      {familyMData.length > 0 && (
        <div className="gold-card p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-500/20 pb-3">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Layers className="text-amber-400" size={18} />
                <span>Zero-Shot Topology Generalization: Family M (Service Mesh)</span>
              </h2>
              <p className="text-xs text-zinc-400">
                Evaluating frozen models zero-shot on cyclic mesh topologies without retraining.
              </p>
            </div>
            <span className="text-xs font-mono px-2.5 py-1 rounded-lg gold-pill shrink-0">
              Mesh Topology Transfer
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-amber-500/20 bg-[#09090b]">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-[#121216] text-amber-200 border-b border-amber-500/25 font-semibold">
                  <th className="py-2.5 px-4">Method</th>
                  <th className="py-2.5 px-4">Normalized AUDC</th>
                  <th className="py-2.5 px-4">Weakness Recall</th>
                  <th className="py-2.5 px-4">Collateral Damage</th>
                  <th className="py-2.5 px-4">Simple Found</th>
                  <th className="py-2.5 px-4">Compound Found</th>
                </tr>
              </thead>
              <tbody>
                {familyMData.map((row: any, idx: number) => (
                  <tr key={idx} className="border-b border-zinc-800/60 hover:bg-amber-500/[0.04] font-mono">
                    <td className="py-2.5 px-4 font-sans font-semibold text-zinc-200">{row.method ?? row.Method}</td>
                    <td className="py-2.5 px-4 font-bold text-amber-400">{Number(row.audc ?? row['Family M AUDC'] ?? row['Normalized AUDC'] ?? 0).toFixed(4)}</td>
                    <td className="py-2.5 px-4 text-zinc-300">{Number(row.recall ?? row['Weakness Recall'] ?? 0).toFixed(4)}</td>
                    <td className="py-2.5 px-4 text-zinc-300">{Number(row.damage ?? row['Cumulative Damage'] ?? 0).toFixed(1)}</td>
                    <td className="py-2.5 px-4 text-zinc-400">{Number(row.simple_found ?? row['Mean Simple Found'] ?? 0).toFixed(2)}</td>
                    <td className="py-2.5 px-4 text-zinc-400">{Number(row.compound_found ?? row['Mean Compound Found'] ?? 0).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Scaling & Budget Sweep Figures */}
      <FigureShowcase
        title="Publication Figures: Scaling & Budget Sweeps"
        subtitle="Multi-scale generalization across N=20..500 and recall efficiency across budgets B=25..200."
        columns={2}
        figures={[
          {
            src: '/figures/extended_multiscale_scaling_v2.png',
            title: 'Multi-Scale Generalization (N=20 to N=500)',
            caption: 'Normalized AUDC across four system scales evaluated over n=20 systems per scale with TreeRanker-C12 ratio callouts.',
            badge: 'Multi-Scale',
            darkBg: true
          },
          {
            src: '/figures/stage9_budget_sweep_curves_v2.png',
            title: 'Budget Efficiency Sweep Curves',
            caption: 'Weakness recall progression as experiment budget scales from B=25 to B=200.',
            badge: 'Budget Sweep',
            darkBg: true
          }
        ]}
      />
    </div>
  );
};
