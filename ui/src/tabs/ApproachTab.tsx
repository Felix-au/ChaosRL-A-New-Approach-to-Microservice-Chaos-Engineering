import React from 'react';
import { Server, Activity, Sliders, Layers } from 'lucide-react';
import { CohortData } from '../types';
import { FigureShowcase } from '../components/FigureShowcase';

interface ApproachTabProps {
  data: CohortData | null;
}

export const ApproachTab: React.FC<ApproachTabProps> = () => {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Overview Banner */}
      <div className="gold-card p-6 space-y-3">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Server className="text-amber-400" size={22} />
          <span>The ChaosRL Simulator & Gymnasium Environment</span>
        </h2>
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-4xl">
          To train reinforcement learning agents without bringing down production clusters, we engineered a
          <strong className="text-amber-300"> vectorized discrete-time microservice simulator</strong> (up to 22,913 exp/min at N=20 and 7,914 exp/min at N=100) adhering to the standard Gymnasium interface.
          Every queue dynamic, retry storm, timeout backoff, and cascading degradation curve is mathematically calibrated on 250 real RCAEval fault-injection traces.
        </p>
      </div>

      {/* Multi-Fault Action Space vs Chaos Monkey 1-Fault Limitation */}
      <div className="gold-card p-6 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-amber-500/20 pb-3">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Sliders className="text-amber-400" size={18} />
              <span>Multi-Dimensional Action Space vs. Chaos Monkey Limitation</span>
            </h3>
            <p className="text-xs text-zinc-400">Chaos Monkey only terminates instances. Real production outages span 6 fault classes × 3 intensities.</p>
          </div>
          <span className="text-xs font-mono px-2.5 py-1 rounded-lg gold-pill shrink-0">
            |A| = 1,800 discrete actions (N=100)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl border border-rose-500/35 bg-[#120d10] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-zinc-100">1. Container Kill</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">Chaos Monkey Only</span>
            </div>
            <p className="text-xs text-zinc-400">
              Immediately terminates healthy container replicas, triggering Kubernetes pod restarts and rescheduling delays.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-amber-500/35 bg-[#15120b] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-200">2. Latency Injection</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">ChaosRL</span>
            </div>
            <p className="text-xs text-zinc-400">
              Injects +50ms to +600ms delay into upstream service RPC handlers, exposing missing timeouts and thread starvation.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-amber-500/35 bg-[#15120b] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-200">3. Packet Loss</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">ChaosRL</span>
            </div>
            <p className="text-xs text-zinc-400">
              Drops 10% to 70% of ingress packets, triggering aggressive retry storms and multiplier effects across dependent tiers.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-amber-500/35 bg-[#15120b] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-200">4. CPU / Node / Dep. Error</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">ChaosRL</span>
            </div>
            <p className="text-xs text-zinc-400">
              Simulates CPU starvation, co-located host failure, and forced HTTP 500 dependency cascades.
            </p>
          </div>
        </div>
      </div>

      {/* Trace Calibration & Physics Accuracy */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="gold-card p-6 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Activity className="text-amber-400" size={18} />
            <span>Empirical Calibration Traces (RCAEval)</span>
          </h3>
          <p className="text-xs text-zinc-300 leading-relaxed">
            Calibrated on 250 real fault-injection cases from <strong className="text-white">Online Boutique</strong> (125 fit cases) and <strong className="text-white">Sock Shop</strong> (125 held-out validation cases; Wasserstein distance 35.94).
          </p>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between p-3 rounded-lg bg-[#09090b] border border-amber-500/20">
              <span className="text-zinc-300 font-medium">Latency Injection Distribution</span>
              <span className="font-mono text-amber-300">Log-Normal(μ=5.836, σ=0.412)</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-[#09090b] border border-amber-500/20">
              <span className="text-zinc-300 font-medium">CPU Stress Utilization Curve</span>
              <span className="font-mono text-amber-300">Beta(α=5.12, β=1.24)</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-[#09090b] border border-amber-500/20">
              <span className="text-zinc-300 font-medium">Packet Loss Distribution</span>
              <span className="font-mono text-amber-300">Exponential(scale=0.248)</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-[#09090b] border border-amber-500/20">
              <span className="text-zinc-300 font-medium">Simulator Throughput (Scale 100)</span>
              <span className="font-mono text-amber-300">7,914 exp / min (CPU)</span>
            </div>
          </div>
        </div>

        <div className="gold-card p-6 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Layers className="text-amber-400" size={18} />
            <span>Agent Observation Space (Zero-Leak Black-Box)</span>
          </h3>
          <p className="text-xs text-zinc-300 leading-relaxed">
            At each decision step, agents receive a leak-free observation tensor encoding graph topology, telemetry, and global context.
          </p>

          <div className="space-y-2.5 text-xs">
            <div className="p-3 rounded-lg bg-[#09090b] border border-amber-500/20 space-y-1">
              <div className="flex items-center justify-between font-semibold text-zinc-100">
                <span>1. Static Topological Features</span>
                <span className="font-mono text-amber-300">Dim: [N, 5]</span>
              </div>
              <p className="text-zinc-400">In-degree, out-degree, layer depth, replica count, and host co-location ratio.</p>
            </div>

            <div className="p-3 rounded-lg bg-[#09090b] border border-amber-500/20 space-y-1">
              <div className="flex items-center justify-between font-semibold text-zinc-100">
                <span>2. Dynamic Telemetry & Probe History</span>
                <span className="font-mono text-amber-300">Dim: [N, 11]</span>
              </div>
              <p className="text-zinc-400">Normalized latency ratio, error rate, CPU utilization, healthy replica fraction, active fault & probe flags.</p>
            </div>

            <div className="p-3 rounded-lg bg-[#09090b] border border-amber-500/20 space-y-1">
              <div className="flex items-center justify-between font-semibold text-zinc-100">
                <span>3. Global System Context</span>
                <span className="font-mono text-amber-300">Dim: [5]</span>
              </div>
              <p className="text-zinc-400">Remaining step budget, cumulative collateral damage, discovered fraction, step index, SLO margin.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Calibration & Reward Publication Figures */}
      <FigureShowcase
        title="Empirical Calibration & Reward Validation Figures"
        subtitle="Distribution matching against RCAEval traces and reward safety probe verification."
        columns={3}
        figures={[
          {
            src: '/figures/stage2_calibration_distributions_v2.png',
            title: 'Empirical Fault Distribution Fits',
            caption: 'Charcoal-gold ECDF fits across all 5 RCAEval fault modalities (Online Boutique fit vs. held-out Sock Shop).',
            darkBg: true
          },
          {
            src: '/figures/stage2_empirical_latency_v2.png',
            title: 'Empirical Latency Across Systems',
            caption: 'Log-scale comparison with exact amplification ratios (1.00× to 68.3×) across Online Boutique and Sock Shop.',
            darkBg: true
          },
          {
            src: '/figures/stage4_reward_comparison_v2.png',
            title: 'Reward Safety Probe Comparison',
            caption: 'Default regularized R2 penalizes reckless damage-maximizing policies (-3.82 vs -20.85 random).',
            darkBg: true
          }
        ]}
      />
    </div>
  );
};
