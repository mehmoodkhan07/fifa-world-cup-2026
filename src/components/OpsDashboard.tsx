/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Shield, Server, Cpu, Database, Network, Activity, CheckSquare, Square, RefreshCcw, Wifi, AlertTriangle } from 'lucide-react';
import { SystemMetric } from '../types';

export default function OpsDashboard() {
  const [metrics, setMetrics] = useState<SystemMetric>({
    timestamp: new Date().toLocaleTimeString(),
    cpuUsage: 34.5,
    memoryUsage: 58.2,
    activeUsers: 842500,
    requestRate: 14250,
    cdnCacheHitRatio: 96.4,
    errorRate5xx: 0.02
  });

  const [simulatingSpeed, setSimulatingSpeed] = useState<'nominal' | 'peak' | 'critical'>('nominal');
  const [logsList, setLogsList] = useState<string[]>([
    '[SYSTEM] Pod HPA cluster initialized successfully across US-East-1',
    '[ROUTING] Cloudflare GeoDNS point of presence mapped for 34 global edges',
    '[CACHE] Warming NJS Redis instances. Active cache lines: 149,204',
    '[MONGO] Citus/Postgres read replicas synced within <1.2ms boundaries'
  ]);

  // Pre-match interactive runbook checklist
  const [runbookTasks, setRunbookTasks] = useState([
    { id: 1, text: 'Enable Cloudflare Layer-7 DDoS Shielding', completed: true, category: 'Security' },
    { id: 2, text: 'Pre-warm edge caches with 4K video segment headers', completed: true, category: 'CDN' },
    { id: 3, text: 'Confirm Widevine/PlayReady DRM licensing server tokens online', completed: false, category: 'Streaming' },
    { id: 4, text: 'Enable Kubernetes HPA (Horizontal Pod Autoscaler) target CPU > 65%', completed: false, category: 'Infrastructure' },
    { id: 5, text: 'Verify live sports data feed WebSocket pub/sub connection', completed: false, category: 'Data API' },
    { id: 6, text: 'Force failover DNS ping triggers to secondary backup servers', completed: false, category: 'Failover' }
  ]);

  // Fake fluctuating latency list for edge servers
  const [latencies, setLatencies] = useState([
    { region: 'US East (Virginia)', type: 'AWS us-east-1', lat: 12 },
    { region: 'EU West (Frankfurt)', type: 'AWS eu-central-1', lat: 34 },
    { region: 'APAC (Singapore)', type: 'AWS ap-southeast-1', lat: 67 },
    { region: 'LATAM (São Paulo)', type: 'AWS sa-east-1', lat: 41 },
    { region: 'North America (Vancouver)', type: 'AWS ca-central-1', lat: 18 },
    { region: 'Mexico City (Querétaro)', type: 'AWS mx-east-1', lat: 22 }
  ]);

  // Fluctuating real-time metrics simulator mapping to sports traffic demand peaks!
  useEffect(() => {
    const timer = setInterval(() => {
      setMetrics(prev => {
        // Base coefficients depending on traffic speed state selection
        let baseUsers = 840000;
        let baseRps = 14000;
        let baseCpu = 34;
        let baseErr = 0.02;

        if (simulatingSpeed === 'peak') {
          baseUsers = 4850000; // 4.8 Million concurrent fans!
          baseRps = 84500;
          baseCpu = 71;
          baseErr = 0.05;
        } else if (simulatingSpeed === 'critical') {
          baseUsers = 12450000; // 12 Million concurrent fans at final penalty shootouts!
          baseRps = 241000;
          baseCpu = 92;
          baseErr = 0.35;
        }

        const fluctuation = Math.random() * 0.1 - 0.05;
        const cpuFluc = Math.random() * 4 - 2;
        const usersFluc = Math.floor(Math.random() * 8000) - 4000;
        const rpsFluc = Math.floor(Math.random() * 120) - 60;

        return {
          timestamp: new Date().toLocaleTimeString(),
          cpuUsage: Math.max(10, Math.min(100, Number((baseCpu + cpuFluc).toFixed(1)))),
          memoryUsage: Math.max(20, Math.min(100, Number((58.2 + fluctuation).toFixed(1)))),
          activeUsers: Math.max(10000, baseUsers + usersFluc),
          requestRate: Math.max(500, baseRps + rpsFluc),
          cdnCacheHitRatio: Number((96.4 + (Math.random() * 0.4 - 0.2)).toFixed(1)),
          errorRate5xx: Number(Math.max(0, baseErr + (Math.random() * 0.04 - 0.02)).toFixed(3))
        };
      });

      // Fluctuate Latency
      setLatencies(prev => prev.map(l => ({
        ...l,
        lat: Math.max(5, l.lat + Math.floor(Math.random() * 6) - 3)
      })));

      // Add fresh container logging feed lines
      const logTemplates = [
        `[HEALTH] Scrape loop: Prometheus collected 24 metrics in 12ms`,
        `[CDN] Cache HIT on 4K segment /hls/stream_120.ts from Frankfurt edge`,
        `[AUTOSCALE] Scaling HPA replicas: Active container pods count: ${simulatingSpeed === 'critical' ? '124 (Limit reached)' : '32'}`,
        `[WEBSOCKET] Broadcasted score telemetry packet to ${metrics.activeUsers.toLocaleString()} sockets`,
        `[SECURITY] Blocked rate-limited query from foreign proxy. Status code 429`,
        `[ROUTING] Dynamic route geo-fallback verified. Latency is healthy`
      ];

      setLogsList(prev => [
        ...prev.slice(-5), // Keep last few logs
        logTemplates[Math.floor(Math.random() * logTemplates.length)]
      ]);

    }, 2000);

    return () => clearInterval(timer);
  }, [simulatingSpeed, metrics.activeUsers]);

  const toggleTask = (taskId: number) => {
    setRunbookTasks(prev => prev.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t));
  };

  const completedTasks = runbookTasks.filter(t => t.completed).length;
  const readinessPercentage = Math.round((completedTasks / runbookTasks.length) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 text-white text-left">
      
      {/* Title Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-5 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-xs font-mono font-bold rounded border border-emerald-500/20 mb-2 uppercase">
            <Activity className="w-3.5 h-3.5 animate-pulse" /> Prometheus / Grafana Live Telemetry
          </div>
          <h2 id="ops-dashboard-title" className="text-2xl md:text-3xl font-bold tracking-tight">
            Developer Infrastructure Operations Node
          </h2>
          <p className="text-slate-400 text-xs mt-1">
            Simulate high-concurrency match kickoff loads, monitor global ping latencies across AWS nodes, and execute the pre-match runbook.
          </p>
        </div>

        {/* Load Sim Tool selector */}
        <div className="bg-slate-900 border border-slate-800 p-2 rounded-xl flex gap-1 items-center">
          <span className="text-[10px] font-mono text-slate-400 px-2 uppercase font-bold">Inject Load Rate:</span>
          <button
            onClick={() => setSimulatingSpeed('nominal')}
            className={`px-2.5 py-1 font-mono text-xs font-bold rounded cursor-pointer transition ${
              simulatingSpeed === 'nominal' ? 'bg-slate-850 text-emerald-400 border border-emerald-500/20' : 'text-slate-500 hover:text-slate-400'
            }`}
          >
            Nominal (Group)
          </button>
          <button
            onClick={() => setSimulatingSpeed('peak')}
            className={`px-2.5 py-1 font-mono text-xs font-bold rounded cursor-pointer transition ${
              simulatingSpeed === 'peak' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' : 'text-slate-500 hover:text-slate-400'
            }`}
          >
            Peak (Kickoff)
          </button>
          <button
            onClick={() => setSimulatingSpeed('critical')}
            className={`px-2.5 py-1 font-mono text-xs font-bold rounded cursor-pointer transition ${
              simulatingSpeed === 'critical' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30' : 'text-slate-500 hover:text-slate-400'
            }`}
          >
            Penalty Final
          </button>
        </div>
      </div>

      {/* Grid: 4 Core Live Promethean metric dials */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {/* Dial 1 */}
        <div className="bg-slate-900/60 border border-slate-800/80 p-4 rounded-xl flex items-center justify-between shadow-sm">
          <div className="space-y-1">
            <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest">Active Concurrent Fans</span>
            <span className="block text-xl font-bold font-mono text-white">
              {metrics.activeUsers.toLocaleString()}
            </span>
            <span className="block text-[9px] text-slate-400">Scaling globally via GeoDNS</span>
          </div>
          <div className="p-3 bg-indigo-505/10 bg-sky-500/10 text-sky-400 rounded-lg">
            <Server className="w-5 h-5" />
          </div>
        </div>

        {/* Dial 2 */}
        <div className="bg-slate-900/60 border border-slate-800/80 p-4 rounded-xl flex items-center justify-between shadow-sm">
          <div className="space-y-1">
            <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest">Throughput Rate (RPS)</span>
            <span className="block text-xl font-bold font-mono text-[#f59e0b]">
              {metrics.requestRate.toLocaleString()} req/s
            </span>
            <span className="block text-[9px] text-slate-450">95th Percentile payload <span className="text-emerald-400">14ms</span></span>
          </div>
          <div className="p-3 bg-amber-500/10 text-amber-400 rounded-lg">
            <Network className="w-5 h-5" />
          </div>
        </div>

        {/* Dial 3 */}
        <div className="bg-slate-900/60 border border-slate-800/80 p-4 rounded-xl flex items-center justify-between shadow-sm">
          <div className="space-y-1">
            <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest">CDN Edge Cache HIT Ratio</span>
            <span className="block text-xl font-bold font-mono text-emerald-400">
              {metrics.cdnCacheHitRatio}%
            </span>
            <span className="block text-[9px] text-slate-400">Cloudflare 300+ PoPs online</span>
          </div>
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-lg">
            <Cpu className="w-5 h-5" />
          </div>
        </div>

        {/* Dial 4 */}
        <div className="bg-slate-900/60 border border-slate-800/80 p-4 rounded-xl flex items-center justify-between shadow-sm">
          <div className="space-y-1">
            <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest">Error Rate (HTTP 5xx)</span>
            <span className={`block text-xl font-bold font-mono ${metrics.errorRate5xx > 0.1 ? 'text-rose-500' : 'text-slate-300'}`}>
              {metrics.errorRate5xx}%
            </span>
            <span className="block text-[9px] text-slate-450">Circuit breakers: <span className="text-emerald-400">Operational</span></span>
          </div>
          <div className="p-3 bg-slate-800 text-slate-400 rounded-lg">
            <Shield className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Main split: Left side Runbook & logs (8 cols), Right latency and dial (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Interactive Pre-match Runbook and Logging (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Section 1: Pre-match Runbook checklist with a dynamic readiness visual bar! */}
          <div className="bg-slate-900/60 border border-slate-800/80 p-5 rounded-xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
              <div>
                <h3 className="text-sm font-mono font-bold tracking-widest text-[#f59e0b] uppercase">
                  Pre-Match Deployment Readiness Checklist
                </h3>
                <p className="text-xs text-slate-400 mt-1">Verify global CDN edges, auth microservices, and security buffers before kickoff peak demands.</p>
              </div>

              <div className="text-right">
                <span className="block text-xs font-mono font-bold text-slate-400 uppercase">Operational Readiness</span>
                <span className={`block text-xl font-mono font-extrabold ${readinessPercentage > 80 ? 'text-emerald-400' : readinessPercentage > 50 ? 'text-amber-400' : 'text-slate-400'}`}>
                  {readinessPercentage}% Ready
                </span>
              </div>
            </div>

            {/* Simulated progress slider bar */}
            <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden mb-5 border border-slate-850">
              <div 
                className="bg-gradient-to-r from-emerald-500 to-emerald-400 h-full transition-all duration-300"
                style={{ width: `${readinessPercentage}%` }}
              />
            </div>

            {/* Task Grid lists */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {runbookTasks.map(task => (
                <div
                  key={task.id}
                  onClick={() => toggleTask(task.id)}
                  className={`p-3.5 rounded-lg border flex items-start gap-3 transition duration-200 cursor-pointer select-none ${
                    task.completed 
                      ? 'bg-emerald-950/20 border-emerald-500/35 text-slate-100' 
                      : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:border-slate-705'
                  }`}
                >
                  <button className="shrink-0 mt-0.5 text-emerald-400 cursor-pointer">
                    {task.completed ? <CheckSquare className="w-4 h-4 text-emerald-400" /> : <Square className="w-4 h-4 text-slate-600" />}
                  </button>
                  <div className="text-xs">
                    <span className="block font-sans font-medium">{task.text}</span>
                    <span className={`inline-block text-[8px] font-mono uppercase font-black px-1.5 py-0.5 rounded mt-1.5 ${
                      task.completed ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-900 border border-slate-800 text-slate-500'
                    }`}>
                      {task.category}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Real-time container boot scripts and Prometheus scrape logs */}
          <div className="bg-black/90 p-5 rounded-xl border border-slate-850 font-mono text-xs">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-[#f59e0b] font-bold tracking-widest text-[11px] uppercase">
                  Docker Container Stream Log feed
                </span>
              </div>
              <span className="text-[10px] text-slate-500 uppercase font-semibold">Automatic scrape @ 2s</span>
            </div>

            <div className="space-y-2 overflow-y-auto max-h-[140px] text-left">
              {logsList.map((log, idx) => (
                <div key={idx} className="flex gap-2">
                  <span className="text-slate-500 shrink-0 select-none">[{idx + 1}]</span>
                  <p className="text-slate-350 break-all leading-normal">{log}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Mini global ping latency checker (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="bg-slate-900/60 border border-slate-800/80 p-5 rounded-xl">
            <h3 className="text-xs font-mono font-bold tracking-widest text-[#f59e0b] uppercase pb-2.5 border-b border-slate-800 mb-4 flex items-center justify-between">
              <span>Edge DNS Geo-Latency checker</span>
              <Wifi className="w-3.5 h-3.5 text-emerald-400" />
            </h3>

            <div className="space-y-3 font-mono">
              {latencies.map((node, idx) => (
                <div key={idx} className="flex justify-between items-center bg-slate-950/60 border border-slate-850 p-2.5 rounded-lg">
                  <div>
                    <span className="block text-xs font-sans font-bold text-slate-200">{node.region}</span>
                    <span className="block text-[9px] text-slate-500">{node.type}</span>
                  </div>

                  <div className="text-right">
                    <span className={`block text-xs font-bold ${node.lat < 20 ? 'text-emerald-400' : node.lat < 45 ? 'text-amber-400' : 'text-slate-400'}`}>
                      {node.lat} ms
                    </span>
                    <span className="block text-[8px] text-slate-600 uppercase font-bold">RTT Ping</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Hardware footprint detail block */}
            <div className="mt-4 p-3 bg-rose-500/5 rounded-lg border border-rose-500/10 text-xs text-slate-400 flex items-start gap-2 leading-relaxed">
              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <p className="font-sans">
                At peak traffic, any node averaging <span className="text-amber-400 font-semibold">&gt; 120ms</span> triggers self-healing edge redirects to nearest available CDN region targets.
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
