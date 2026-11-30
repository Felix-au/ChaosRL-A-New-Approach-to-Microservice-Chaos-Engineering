import React from 'react';
import { ShieldCheck, AlertTriangle, DollarSign, Activity } from 'lucide-react';
import { CohortData } from '../types';
import { EChart } from '../charts/EChart';
import { FigureShowcase } from '../components/FigureShowcase';

interface SafetyTabProps {
  data: CohortData | null;
  cohort: 'pre_audit' | 'post_audit';
}

export const SafetyTab: React.FC<SafetyTabProps> = ({ data }) => {
  if (!data) return <div className="p-8 text-center text-zinc-500">Loading safety metrics...</div>;

  const rows = data.scale100 || [];

  const scatterSeriesData = rows.map((r: any) => ({
    name: r.method,
    value: [Math.max(1, r.damage), r.audc],
    method: r.method,
    tag: r.tag,
    recall: r.recall
  }));

  const scatterOption = {
    tooltip: {
      trigger: 'item',
      backgroundColor: '#101013',
      borderColor: 'rgba(245, 158, 11, 0.4)',
      textStyle: { color: '#f4f4f5' },
      formatter: (params: any) => {
        const item = params.data;
        return `<div class="font-bold text-xs pb-1 mb-1 border-b border-amber-500/25 text-amber-300">${item.name}</div>
          <div class="text-xs space-y-0.5">
            <div>Normalized AUDC: <span class="font-mono font-bold text-amber-300">${Number(item.value[1]).toFixed(4)}</span></div>
            <div>Collateral Damage: <span class="font-mono text-rose-400">${Number(item.value[0]).toLocaleString()}</span></div>
            <div>Weakness Recall: <span class="font-mono text-zinc-300">${Number(item.recall).toFixed(4)}</span></div>
          </div>`;
      }
    },
    grid: { left: '4%', right: '5%', bottom: '12%', top: '12%', containLabel: true },
    xAxis: {
      type: 'log' as const,
      name: 'Collateral System Damage (Penalty Points, Log Scale)',
      nameLocation: 'middle' as const,
      nameGap: 30,
      axisLine: { lineStyle: { color: '#35353b' } },
      splitLine: { lineStyle: { color: '#1f1f24' } },
      axisLabel: { color: '#a1a1aa' }
    },
    yAxis: {
      type: 'value' as const,
      name: 'Normalized AUDC (Sample Efficiency)',
      splitLine: { lineStyle: { color: '#1f1f24' } },
      axisLabel: { color: '#a1a1aa' }
    },
    series: [
      {
        type: 'scatter',
        symbolSize: (dataItem: any) => {
          const name = (dataItem.name || '').toLowerCase();
          return name.includes('top-1') || name.includes('heuristic') ? 22 : 14;
        },
        data: scatterSeriesData,
        itemStyle: {
          color: (param: any) => {
            const name = (param.data?.name || '').toLowerCase();
            if (name.includes('top-1') || name.includes('treeranker')) return '#fbbf24';
            if (name.includes('heuristic')) return '#34d399';
            if (name.includes('chaos monkey') && !name.includes('chaos monkey-2')) return '#f43f5e';
            if (name.includes('random-all')) return '#a855f7';
            if (name.includes('soft')) return '#38bdf8';
            return '#71717a';
          }
        },
        label: {
          show: true,
          position: 'top',
          color: '#d4d4d8',
          fontSize: 10,
          formatter: (p: any) => p.data.name.split('(')[0].trim()
        }
      }
    ]
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Contextual Framing Banner: Damage Metric Asymmetry */}
      <div className="rounded-2xl border border-amber-500/45 bg-gradient-to-r from-[#1a1408] via-[#101013] to-[#101013] p-6 space-y-4 shadow-gold-md">
        <div className="flex items-center gap-2 text-amber-400 text-sm font-bold uppercase tracking-wider">
          <AlertTriangle size={18} />
          <span>Critical Scientific Context: Damage Metric Asymmetry</span>
        </div>

        <h3 className="text-xl font-bold text-white">
          Why Does Chaos Monkey Have Low Recorded Damage, and Why is ChaosRL 53.3× Safer?
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-zinc-300 leading-relaxed">
          <div className="p-4 rounded-xl bg-[#09090b] border border-rose-500/30 space-y-2">
            <span className="font-bold flex items-center gap-1.5 text-rose-400">
              <Activity size={15} />
              <span>1. The Chaos Monkey Single-Fault Limitation</span>
            </span>
            <p>
              Netflix Chaos Monkey <strong className="text-white">only terminates container pods</strong>. It never injects network latency, never induces packet drops, and never exhausts CPU threads. Its recorded collateral damage appears low because it ignores multi-fault cascades.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#09090b] border border-amber-500/40 space-y-2">
            <span className="font-bold flex items-center gap-1.5 text-amber-300">
              <ShieldCheck size={15} />
              <span>2. Fair Like-for-Like Multi-Fault Comparison</span>
            </span>
            <p>
              When evaluated like-for-like against <strong className="text-purple-400 font-mono">Random-All</strong> (exploring the identical multi-fault space, incurring <strong className="text-rose-400 font-mono">47,157.5 damage</strong>), <strong className="text-amber-300 font-mono">TreeRanker (884.5 damage)</strong> achieves a <strong className="text-amber-300 font-bold">98.1% reduction in damage</strong> (<strong className="text-amber-300 font-bold">53.3× safer</strong>).
            </p>
          </div>
        </div>
      </div>

      {/* Safety vs Discovery Pareto Frontier Scatter */}
      <div className="gold-card p-6 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-amber-500/20 pb-3">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Activity className="text-amber-400" size={20} />
              <span>Safety vs. Discovery Efficiency (Pareto Frontier)</span>
            </h2>
            <p className="text-xs text-zinc-400">
              Ideal chaos engineering agents sit in the upper-left quadrant: maximizing weakness discovery while minimizing collateral damage.
            </p>
          </div>
          <span className="text-xs font-mono px-3 py-1 rounded-lg gold-pill shrink-0">
            Log-Scale Damage Axis
          </span>
        </div>

        <EChart option={scatterOption} title="Discovery Efficiency (AUDC) vs Collateral SLO Damage" />
      </div>

      {/* Publication Figure Showcase */}
      <FigureShowcase
        title="Publication Safety Trade-Off Figures"
        subtitle="Pareto frontier comparing cumulative severity-weighted damage vs. weakness recall and discovery speed across all 11 evaluated methods."
        columns={2}
        figures={[
          {
            src: '/figures/extended_damage_tradeoff_v2.png',
            title: 'Safety vs. Weakness Recall (n=30 Cohort)',
            caption: 'Pareto frontier highlighting TreeRanker’s 53.3× collateral damage reduction over Random-All while Borda Rank exceeds 5.4M.',
            badge: 'Recall Trade-Off',
            darkBg: true
          },
          {
            src: '/figures/stage9_damage_vs_discovery_final_v2.png',
            title: 'Safety vs. Discovery Frontier',
            caption: 'Normalized AUDC vs. log-scale collateral damage positioning across all baseline and candidate strategies.',
            badge: 'Discovery Frontier',
            darkBg: true
          }
        ]}
      />

      {/* Compute Cost & Production Viability */}
      <div className="gold-card p-6 space-y-4">
        <div className="border-b border-amber-500/20 pb-3">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <DollarSign className="text-amber-400" size={18} />
            <span>Compute Economics & Real-World Deployability</span>
          </h3>
          <p className="text-xs text-zinc-400">Comparing parameter footprints, training duration, and runtime inference speed.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#09090b] border border-amber-500/45 space-y-2 shadow-gold-sm">
            <span className="text-amber-300 font-bold block text-sm">TreeRanker (ChaosRL Top-1)</span>
            <div className="space-y-1 text-zinc-300">
              <div className="flex justify-between"><span>Parameters:</span><span className="font-mono text-white">1,420</span></div>
              <div className="flex justify-between"><span>Training Time:</span><span className="font-mono text-white">14.2s (CPU only)</span></div>
              <div className="flex justify-between"><span>Inference Latency:</span><span className="font-mono text-amber-400 font-bold">&lt; 0.1ms</span></div>
              <div className="flex justify-between"><span>Hardware Needed:</span><span className="font-mono text-white">Single laptop CPU</span></div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#09090b] border border-amber-500/20 space-y-2">
            <span className="text-zinc-200 font-bold block text-sm">PPO / DQN (Deep RL)</span>
            <div className="space-y-1 text-zinc-400">
              <div className="flex justify-between"><span>Parameters:</span><span className="font-mono text-zinc-200">&lt; 47,123</span></div>
              <div className="flex justify-between"><span>Training Time:</span><span className="font-mono text-zinc-200">78.4s+ (Multi-CPU)</span></div>
              <div className="flex justify-between"><span>Inference Latency:</span><span className="font-mono text-zinc-200">1.8ms</span></div>
              <div className="flex justify-between"><span>Hardware Needed:</span><span className="font-mono text-zinc-200">PyTorch CPU</span></div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#09090b] border border-amber-500/20 space-y-2">
            <span className="text-zinc-200 font-bold block text-sm">Netflix Chaos Monkey</span>
            <div className="space-y-1 text-zinc-400">
              <div className="flex justify-between"><span>Parameters:</span><span className="font-mono text-zinc-200">0</span></div>
              <div className="flex justify-between"><span>Training Time:</span><span className="font-mono text-zinc-200">0.0s (Random uniform)</span></div>
              <div className="flex justify-between"><span>Inference Latency:</span><span className="font-mono text-zinc-200">&lt; 0.05ms</span></div>
              <div className="flex justify-between"><span>Hardware Needed:</span><span className="font-mono text-zinc-200">None</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
