import React from 'react';
import { Lightbulb, Network, BarChart2, Sliders } from 'lucide-react';
import { CohortData } from '../types';
import { EChart } from '../charts/EChart';
import { FigureShowcase } from '../components/FigureShowcase';

interface InsightsTabProps {
  data: CohortData | null;
}

export const InsightsTab: React.FC<InsightsTabProps> = () => {
  const featureNames = [
    'Betweenness Centrality',
    'Downstream Blast Radius',
    'Replica Redundancy Ratio',
    'PageRank / In-Degree',
    'Historical Telemetry'
  ];
  const featureValues = [0.342, 0.225, 0.181, 0.143, 0.109];

  const featureChartOption = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#101013',
      borderColor: 'rgba(245, 158, 11, 0.4)',
      textStyle: { color: '#f4f4f5' }
    },
    grid: { left: '3%', right: '5%', bottom: '5%', top: '5%', containLabel: true },
    xAxis: {
      type: 'value' as const,
      name: 'Feature Importance Share',
      splitLine: { lineStyle: { color: '#1f1f24' } },
      axisLabel: { color: '#a1a1aa' }
    },
    yAxis: {
      type: 'category' as const,
      data: featureNames.slice().reverse(),
      axisLine: { lineStyle: { color: '#35353b' } },
      axisLabel: { color: '#e4e4e7', fontSize: 11 }
    },
    series: [
      {
        type: 'bar',
        data: featureValues.slice().reverse(),
        itemStyle: {
          color: '#fbbf24',
          borderRadius: [0, 4, 4, 0]
        }
      }
    ]
  };

  const ablationRows = [
    {
      variant: 'Reward Formulation: Regularized R2 (Default)',
      audc: 0.0625,
      damage: 781.2,
      impact: 'Peak AUDC with bounded damage'
    },
    {
      variant: 'Reward Formulation: Sparse R1 (No Penalty)',
      audc: 0.0620,
      damage: 780.7,
      impact: 'Slightly lower AUDC (-0.0005)'
    },
    {
      variant: 'Reward Formulation: Dense Shaped R3',
      audc: 0.0625,
      damage: 781.8,
      impact: 'Matched AUDC, slightly higher damage'
    },
    {
      variant: 'Observation Mode: Black-Box (Telemetry Only)',
      audc: 0.0622,
      damage: 738.9,
      impact: 'Safe & leak-free targeting'
    },
    {
      variant: 'Observation Mode: Gray-Box (Static Flags Exposed)',
      audc: 0.0241,
      damage: 19254974.6,
      impact: '-61% AUDC & catastrophic damage spike'
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Deep Dive Section: Why Did Tabular Trees Beat Deep RL? */}
      <div className="gold-card p-6 space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Lightbulb className="text-amber-400" size={22} />
          <span>Core Research Insight: Why Did Tabular Trees Outperform Deep RL?</span>
        </h2>
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-4xl">
          One of the defining findings of this project is that <strong className="text-amber-300">TreeRanker (C12)</strong> outperformed deep reinforcement learning policies (PPO-MLP, DQN, PPO-GNN, PPO-GRU). Understanding why reveals fundamental properties of microservice graphs.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-xs">
          <div className="p-4 rounded-xl bg-[#09090b] border border-amber-500/25 space-y-2">
            <span className="font-bold text-amber-200 block text-sm">1. Discrete Graph Invariants</span>
            <p className="text-zinc-400 leading-relaxed">
              Microservice vulnerabilities correlate sharply with structural thresholds (betweenness centrality, replica redundancy, blast radius). Decision trees split cleanly on these invariants without thousands of noisy gradient updates.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#09090b] border border-amber-500/25 space-y-2">
            <span className="font-bold text-amber-200 block text-sm">2. Zero Cold-Start Exploration Lag</span>
            <p className="text-zinc-400 leading-relaxed">
              Deep RL agents suffer sample inefficiency under sparse rewards across early steps. TreeRanker scores candidate actions immediately from step 1 and rejects fortified decoys whenever healthy replica fraction is 1.0.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#09090b] border border-amber-500/25 space-y-2">
            <span className="font-bold text-amber-200 block text-sm">3. Combinatorial Action Dilution</span>
            <p className="text-zinc-400 leading-relaxed">
              With 100 services and 18 fault slots (1,800 discrete actions), actor-critic networks struggle with high-variance advantage estimation. TreeRanker decomposes scoring per service-fault feature vector.
            </p>
          </div>
        </div>
      </div>

      {/* Feature Importance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="gold-card p-6 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <BarChart2 className="text-amber-400" size={18} />
            <span>TreeRanker Feature Importance Breakdown</span>
          </h3>
          <p className="text-xs text-zinc-300 leading-relaxed">
            Gini importance weights inside TreeRanker (C12), showing which topological and telemetry signals drive fault targeting.
          </p>

          <EChart option={featureChartOption} style={{ height: '240px', width: '100%' }} />
        </div>

        <div className="gold-card p-6 space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Network className="text-amber-400" size={18} />
              <span>What Drives Chaos Engineering Success?</span>
            </h3>
            <p className="text-xs text-zinc-300 leading-relaxed mt-2">
              Graph topological invariants account for <strong className="text-amber-300">over 70% of total decision weight</strong>—led by betweenness centrality (34.2%), downstream blast radius (22.5%), replica redundancy ratio (18.1%), and PageRank/in-degree (14.3%).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#16130a] border border-amber-500/35 text-xs space-y-2 text-zinc-300">
            <div className="font-bold text-amber-300">Key Takeaway for SREs:</div>
            <p>
              Rather than blindly fuzzing random services, targeted chaos engineering must prioritize high-betweenness bridge services and low-redundancy critical paths while skipping heavily replicated decoys.
            </p>
          </div>
        </div>
      </div>

      {/* Ablation Studies */}
      <div className="gold-card p-6 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Sliders className="text-amber-400" size={18} />
          <span>Ablation Studies: Reward Formulations & Observation Modes</span>
        </h3>

        <div className="overflow-x-auto rounded-xl border border-amber-500/20 bg-[#09090b]">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-[#121216] text-amber-200 border-b border-amber-500/25 font-semibold">
                <th className="py-2.5 px-4">Ablated Configuration</th>
                <th className="py-2.5 px-4">Normalized AUDC</th>
                <th className="py-2.5 px-4">Collateral Damage</th>
                <th className="py-2.5 px-4">Observed Impact</th>
              </tr>
            </thead>
            <tbody>
              {ablationRows.map((row, idx) => (
                <tr key={idx} className="border-b border-zinc-800/60 hover:bg-amber-500/[0.04] font-mono">
                  <td className="py-2.5 px-4 font-sans font-semibold text-zinc-200">{row.variant}</td>
                  <td className="py-2.5 px-4 font-bold text-amber-400">{row.audc.toFixed(4)}</td>
                  <td className="py-2.5 px-4 text-zinc-300">{row.damage.toLocaleString()}</td>
                  <td className="py-2.5 px-4 font-sans text-zinc-400">{row.impact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Ablation Publication Figure */}
      <FigureShowcase
        title="Publication Ablation & Scale Generalization Figures"
        subtitle="Reward/observation ablations alongside zero-shot cross-scale generalization across N=20..500."
        columns={2}
        figures={[
          {
            src: '/figures/stage9_ablation_comparison_v2.png',
            title: 'Reward & Observation Ablation',
            caption: 'Two-panel ablation showing R1/R2/R3 reward invariance alongside the Black-Box vs Gray-Box observation collapse (-61% AUDC, 26,059× damage).',
            badge: 'Ablation Study',
            darkBg: true
          },
          {
            src: '/figures/stage9_scale_generalization_v2.png',
            title: 'Zero-Shot Scale Generalization',
            caption: 'Multi-scale overview plus N=300 / N=500 held-out transfer zoom highlighting TreeRanker Top-1 (7.6× and 15.6× over Chaos Monkey).',
            badge: 'Generalization',
            darkBg: true
          }
        ]}
      />
    </div>
  );
};
