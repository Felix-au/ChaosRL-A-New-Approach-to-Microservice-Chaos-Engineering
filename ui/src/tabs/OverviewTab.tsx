import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, AlertTriangle, ShieldCheck, Activity, Zap, CheckCircle2 } from 'lucide-react';
import { CohortData, ArchitectureStage } from '../types';
import { FigureShowcase } from '../components/FigureShowcase';

interface OverviewTabProps {
  data: CohortData | null;
  stages: ArchitectureStage[];
  onNavigateTab: (tab: any) => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({ stages }) => {
  const [cascadeStep, setCascadeStep] = useState<number>(0);
  const [isRunningCascade, setIsRunningCascade] = useState<boolean>(false);
  const [faultType, setFaultType] = useState<'pod_kill' | 'latency_injection' | 'packet_loss'>('latency_injection');

  const services = [
    { id: 'gateway', name: 'API Gateway', role: 'Entrypoint', tier: 1 },
    { id: 'auth', name: 'Auth Service', role: 'Security', tier: 2 },
    { id: 'orders', name: 'Order Service', role: 'Business Logic', tier: 2 },
    { id: 'payments', name: 'Payment Gateway', role: 'Critical Choke', tier: 3 },
    { id: 'inventory', name: 'Inventory DB', role: 'State Store', tier: 3 },
    { id: 'notifications', name: 'Notifier Queue', role: 'Async Queue', tier: 3 }
  ];

  useEffect(() => {
    let timer: any = null;
    if (isRunningCascade) {
      timer = setInterval(() => {
        setCascadeStep((prev) => {
          if (prev >= 4) {
            setIsRunningCascade(false);
            return 4;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isRunningCascade]);

  const startSimulation = () => {
    setCascadeStep(1);
    setIsRunningCascade(true);
  };

  const resetSimulation = () => {
    setIsRunningCascade(false);
    setCascadeStep(0);
  };

  const getNodeStatus = (serviceId: string) => {
    if (cascadeStep === 0) return 'healthy';
    if (serviceId === 'payments') return cascadeStep >= 1 ? 'fault_injected' : 'healthy';
    if (serviceId === 'orders') return cascadeStep >= 2 ? 'cascading_timeout' : 'healthy';
    if (serviceId === 'gateway') return cascadeStep >= 3 ? 'slo_breach' : 'healthy';
    if (serviceId === 'inventory' && cascadeStep >= 3) return 'degraded';
    return 'healthy';
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Pitch Section */}
      <div className="relative rounded-2xl border border-amber-500/35 bg-gradient-to-br from-[#141418] via-[#0e0e11] to-[#1a1408] p-8 overflow-hidden shadow-gold-md">
        <div className="absolute -top-12 -right-12 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-3xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs font-semibold">
            <Zap size={14} className="text-amber-400" />
            <span>Autonomous Chaos Engineering Research</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Replacing Random Chaos Monkey with <span className="text-amber-400">Intelligent Learned Policies</span>
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            Netflix Chaos Monkey terminates random instances with no memory and only a single fault dimension.
            <strong className="text-white font-semibold"> ChaosRL</strong> trains autonomous reinforcement learning and decision tree agents to explore multi-fault cascades, exposing critical microservice vulnerabilities <strong className="text-amber-300">2.38× faster</strong> while reducing collateral damage by <strong className="text-amber-300">98%</strong> compared to unconstrained exploration.
          </p>
        </div>
      </div>

      {/* Interactive Failure-Cascade Visualizer */}
      <div className="gold-card p-6 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-amber-500/20 pb-4">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Activity className="text-amber-400" size={20} />
              <span>Interactive Microservice Failure-Cascade Simulation</span>
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Observe how targeted fault injection on critical path bottlenecks triggers cascading upstream SLO violations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={faultType}
              onChange={(e) => setFaultType(e.target.value as any)}
              className="bg-[#09090b] border border-amber-500/30 text-xs text-zinc-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-amber-400"
            >
              <option value="latency_injection">Fault: Latency Spike (+450ms)</option>
              <option value="packet_loss">Fault: Packet Drop (25%)</option>
              <option value="pod_kill">Fault: Pod Kill (Chaos Monkey style)</option>
            </select>

            <button
              onClick={startSimulation}
              disabled={isRunningCascade || cascadeStep === 4}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                isRunningCascade || cascadeStep === 4
                  ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                  : 'bg-amber-500 hover:bg-amber-400 text-black shadow-md shadow-amber-500/20'
              }`}
            >
              <Play size={13} />
              <span>Inject & Cascade</span>
            </button>

            <button
              onClick={resetSimulation}
              className="p-1.5 text-zinc-400 hover:text-amber-300 hover:bg-white/[0.05] rounded-lg border border-amber-500/25 transition-colors"
              title="Reset Simulation"
            >
              <RotateCcw size={15} />
            </button>
          </div>
        </div>

        {/* Live Call-Graph Topology Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {services.map((svc) => {
            const status = getNodeStatus(svc.id);
            const isTarget = svc.id === 'payments';

            let statusBg = 'bg-[#09090b] border-zinc-800 text-zinc-300';
            let statusBadge = (
              <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                <CheckCircle2 size={11} /> Healthy (p99 &lt; 25ms)
              </span>
            );

            if (status === 'fault_injected') {
              statusBg = 'bg-rose-950/35 border-rose-500/80 text-rose-200 animate-pulse';
              statusBadge = (
                <span className="text-[10px] text-rose-400 font-bold flex items-center gap-1">
                  <AlertTriangle size={11} /> Fault Injected: {faultType}
                </span>
              );
            } else if (status === 'cascading_timeout') {
              statusBg = 'bg-amber-950/35 border-amber-500/80 text-amber-200';
              statusBadge = (
                <span className="text-[10px] text-amber-400 font-bold flex items-center gap-1">
                  <Activity size={11} /> Thread Pool Exhausted (Retry Storm)
                </span>
              );
            } else if (status === 'slo_breach') {
              statusBg = 'bg-red-950/55 border-red-500 text-red-100';
              statusBadge = (
                <span className="text-[10px] text-red-400 font-bold flex items-center gap-1">
                  <ShieldCheck size={11} /> Gateway SLO Breached (p99 &gt; 500ms)
                </span>
              );
            } else if (status === 'degraded') {
              statusBg = 'bg-[#17140d] border-amber-600/70 text-amber-300';
              statusBadge = (
                <span className="text-[10px] text-amber-400 flex items-center gap-1">
                  <Activity size={11} /> Connection Backlog Spike
                </span>
              );
            }

            return (
              <div
                key={svc.id}
                className={`p-4 rounded-xl border transition-all relative ${statusBg} ${
                  isTarget ? 'ring-1 ring-amber-400/60' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-white">{svc.name}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#141418] text-amber-300/90 border border-amber-500/20">
                    Tier {svc.tier}
                  </span>
                </div>
                <div className="text-[11px] text-zinc-400 mb-3">{svc.role}</div>
                <div className="pt-2 border-t border-zinc-800/80">{statusBadge}</div>
              </div>
            );
          })}
        </div>

        {/* Timeline Status Bar */}
        <div className="p-4 rounded-xl bg-[#09090b] border border-amber-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-zinc-300">Propagation Phase:</span>
            <span className="font-mono text-amber-400">
              {cascadeStep === 0 && 'Steady State (All SLOs Met)'}
              {cascadeStep === 1 && 'Step 1: Targeted Latency Injection at Payment Choke'}
              {cascadeStep === 2 && 'Step 2: Order Service Retry Storm & Thread Exhaustion'}
              {cascadeStep === 3 && 'Step 3: Gateway Queue Overflow & Gateway 504 Timeout'}
              {cascadeStep === 4 && 'Step 4: Weakness Triggered & Documented in Audit Log!'}
            </span>
          </div>
          <div className="flex gap-1.5">
            {[1, 2, 3, 4].map((step) => (
              <span
                key={step}
                className={`w-6 h-2 rounded-full transition-all ${
                  cascadeStep >= step ? 'bg-amber-400' : 'bg-zinc-800'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Research Execution Pipeline (Stage 1 to 7) */}
      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-white">End-to-End Scientific Architecture</h2>
          <p className="text-xs text-zinc-400">From empirical trace calibration to cryptographic freeze and independent audit.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stages.slice(0, 4).map((stage) => (
            <div
              key={stage.id}
              className="gold-card gold-card-hover p-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#09090b] text-amber-400 border border-amber-500/30">
                  {stage.number}
                </span>
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: stage.color }} />
              </div>
              <h3 className="text-sm font-bold text-white">{stage.name}</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">{stage.description}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
          {stages.slice(4).map((stage) => (
            <div
              key={stage.id}
              className="gold-card gold-card-hover p-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#09090b] text-amber-400 border border-amber-500/30">
                  {stage.number}
                </span>
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: stage.color }} />
              </div>
              <h3 className="text-sm font-bold text-white">{stage.name}</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">{stage.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* System Architecture & Cascading Mechanics (Stages 1–4) */}
      <FigureShowcase
        title="System Architecture & Cascading Mechanics (Stages 1–4)"
        subtitle="End-to-end architectural flow, empirical calibration pipeline, simulator retry-storm dynamics, and Gymnasium environment."
        figures={[
          {
            src: '/figures/stage1_architecture_flow_ai.jpg',
            title: 'Stage 1: Autonomous Experiment Loop Architecture',
            caption: 'Closed-loop architecture connecting topology generator, calibrated discrete-time simulator, Gymnasium ChaosEnv, and learned/baseline agents.',
            badge: 'Stage 1',
            darkBg: true
          },
          {
            src: '/figures/stage2_calibration_ai.jpg',
            title: 'Stage 2: Empirical Trace Calibration Pipeline',
            caption: 'Distribution fitting across 250 RCAEval traces (125 Online Boutique fit + 125 Sock Shop held-out; Wasserstein distance 35.94).',
            badge: 'Stage 2',
            darkBg: true
          },
          {
            src: '/figures/stage3_retry_storm_v2.png',
            title: 'Stage 3: Cascading Retry Storm & SLO Violation',
            caption: 'Calibrated SystemDynamics trace (seed 42, target S1) showing 1.54× retry amplification and gateway p99 breaching the 500ms SLO ceiling.',
            badge: 'Stage 3',
            darkBg: true
          },
          {
            src: '/figures/stage4_environment_ai.jpg',
            title: 'Stage 4: Gymnasium ChaosEnv & Reward Safety',
            caption: 'Cyclic agent-environment interaction with 18N masked actions, zero-leak black-box observations, and damage-regularized reward R2.',
            badge: 'Stage 4',
            darkBg: true
          }
        ]}
      />
    </div>
  );
};
