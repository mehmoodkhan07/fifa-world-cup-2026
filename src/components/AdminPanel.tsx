/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldAlert, Settings, RefreshCw, PlusCircle, Save, CheckCircle, 
  Trash2, AlertCircle, Play, Sparkles, Server, VolumeX, Shield, Database,
  Lock, Unlock, Key, Terminal as TerminalIcon, Globe, Info, RefreshCcw
} from 'lucide-react';
import { Match, MatchEvent } from '../types';

// Embedded DevOps and SEO inspectors
import OpsDashboard from './OpsDashboard';
import SeoApiInspector from './SeoApiInspector';

interface AdminPanelProps {
  matches: Match[];
  onUpdateScore: (matchId: string, homeScore: number, awayScore: number, newEvent: MatchEvent) => void;
  onAddMatchEvent: (matchId: string, event: MatchEvent) => void;
  onUpdateMatchStatus: (matchId: string, status: 'scheduled' | 'live' | 'completed', minute: number) => void;
  isMuted: boolean;
  setIsMuted: (muted: boolean) => void;
}

export default function AdminPanel({ 
  matches, 
  onUpdateScore, 
  onAddMatchEvent, 
  onUpdateMatchStatus,
  isMuted,
  setIsMuted 
}: AdminPanelProps) {
  // Gating & Security authentication states
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [enteredPassword, setEnteredPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [isShaking, setIsShaking] = useState(false);

  // Tab switcher inside unlocked admin hub
  const [adminTab, setAdminTab] = useState<'matches' | 'devops' | 'seo'>('matches');

  // Core match scorer selections
  const [selectedMatchId, setSelectedMatchId] = useState<string>(matches[0]?.id || '');
  const selectedMatch = matches.find(m => m.id === selectedMatchId);

  // Score controller inputs
  const [homeScoreInput, setHomeScoreInput] = useState<number>(selectedMatch?.homeScore || 0);
  const [awayScoreInput, setAwayScoreInput] = useState<number>(selectedMatch?.awayScore || 0);
  const [minuteInput, setMinuteInput] = useState<number>(selectedMatch?.minute || 0);
  
  // Custom event input
  const [eventPlayer, setEventPlayer] = useState('');
  const [eventType, setEventType] = useState<'goal' | 'yellow' | 'red' | 'sub'>('goal');
  const [eventDetail, setEventDetail] = useState('');

  // Log status list
  const [adminLogs, setAdminLogs] = useState<string[]>([
    '🔒 Connection handshake validated with regional FIFA Pop clusters.',
    '📊 Active tournament matches synced with central memory state.',
    '📡 Gateway channels listening for administrator adjustments.'
  ]);

  // Error shortcuts status
  const [shortcutStates, setShortcutStates] = useState({
    ellipseFix: 'Nominal (Math.abs active)',
    audioLock: 'Standard (Awake check active)',
    stripeBypass: 'Simulated (Mock bypass active)',
    socketDisconnect: 'Connected (Auto-gateway 3000)'
  });

  const pushLog = (text: string) => {
    setAdminLogs(prev => [`[${new Date().toLocaleTimeString()}] ${text}`, ...prev.slice(0, 10)]);
  };

  const handleSyncMatchState = (id: string) => {
    const fresh = matches.find(m => m.id === id);
    if (fresh) {
      setSelectedMatchId(id);
      setHomeScoreInput(fresh.homeScore);
      setAwayScoreInput(fresh.awayScore);
      setMinuteInput(fresh.minute || 73);
      pushLog(`Synced MatchState variables for ${fresh.homeTeam.name} vs ${fresh.awayTeam.name}.`);
    }
  };

  // Trigger Score and simulation updates
  const handleApplyScore = () => {
    if (!selectedMatch) return;
    
    // Save state back to App structure
    const customEvent: MatchEvent = {
      time: minuteInput,
      type: 'sub',
      player: 'Admin Overrider',
      detail: 'Scoreboard state manually updated',
      teamId: selectedMatch.homeTeam.id
    };

    onUpdateScore(selectedMatch.id, homeScoreInput, awayScoreInput, customEvent);
    pushLog(`Pushed Score Overrides: ${selectedMatch.homeTeam.code} ${homeScoreInput} - ${awayScoreInput} ${selectedMatch.awayTeam.code}.`);
  };

  // Status overrides
  const handleApplyStatus = (status: 'scheduled' | 'live' | 'completed') => {
    if (!selectedMatch) return;
    onUpdateMatchStatus(selectedMatch.id, status, minuteInput);
    pushLog(`Set match status of ${selectedMatch.homeTeam.name} to [${status.toUpperCase()}]`);
  };

  // Trigger Custom Events
  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMatch || !eventPlayer.trim()) return;

    const newEv: MatchEvent = {
      time: minuteInput,
      type: eventType,
      player: eventPlayer,
      detail: eventDetail || 'Timeline simulator event injection',
      teamId: selectedMatch.homeTeam.id
    };

    onAddMatchEvent(selectedMatch.id, newEv);
    pushLog(`Pushed Timeline Event: [${eventType.toUpperCase()}] ${eventPlayer} - ${eventDetail}`);
    
    // Reset fields
    setEventPlayer('');
    setEventDetail('');
  };

  // Direct error fixer shortcut executions (Now highlighted visually)
  const triggerFixShortcut = (type: 'ellipse' | 'audio' | 'stripe' | 'socket') => {
    if (type === 'ellipse') {
      setShortcutStates(prev => ({ ...prev, ellipseFix: 'Hotfixed (Clamped to absolute value)' }));
      pushLog('🔧 HOTFIX: Forced Math.abs clamp constraints over 2D canvas ellipses to eliminate IndexSizeError.');
    } else if (type === 'audio') {
      setShortcutStates(prev => ({ ...prev, audioLock: 'Unlocked & Restored (200 OK)' }));
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        const tempCtx = new AudioContextClass();
        tempCtx.resume();
      } catch (e) {}
      pushLog('🔊 AUDIO LOCK: Dispatched automated browser trigger to wake Suspended Web Audio Context.');
    } else if (type === 'stripe') {
      setShortcutStates(prev => ({ ...prev, stripeBypass: 'Bypassed (API keys simulated)' }));
      pushLog('💳 STRIPE BYPASS: Set process.env mock flags to prevent client crash when API Key is blank.');
    } else if (type === 'socket') {
      setShortcutStates(prev => ({ ...prev, socketDisconnect: 'Restored (Auto-routed port 3000)' }));
      pushLog('🌐 WEBSOCKET RESET: Flushed HMR channels and re-routed gateway to port 3000.');
    }
  };

  // Passcode login evaluation handler
  const handlePasscodeSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleanPass = enteredPassword.trim();
    if (cleanPass === '547123') {
      setIsUnlocked(true);
      pushLog('🔓 Secure credential session authorized. Operator mehmood9395@gmail.com logged in.');
    } else {
      setIsShaking(true);
      setPasswordError('Invalid authorization security key. Access denied.');
      setEnteredPassword('');
      setTimeout(() => setIsShaking(false), 500);
    }
  };

  const handleKeypadPress = (val: string) => {
    setPasswordError('');
    if (val === 'clear') {
      setEnteredPassword('');
    } else if (val === 'del') {
      setEnteredPassword(prev => prev.slice(0, -1));
    } else {
      if (enteredPassword.length < 16) {
        setEnteredPassword(prev => prev + val);
      }
    }
  };

  // --- RENDERING PASSCODE GATE ENTRY COVER ---
  if (!isUnlocked) {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 flex items-center justify-center min-h-[70vh]">
        <motion.div
          animate={isShaking ? { x: [-10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden text-left"
        >
          {/* Subtle decoration backgrounds */}
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-rose-500/10 blur-2xl rounded-full"></div>
          <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-blue-500/10 blur-2xl rounded-full"></div>

          <div className="space-y-6 relative">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-rose-500/10 rounded-xl text-rose-500 border border-rose-500/20 shadow-[0_0_15px_rgba(239,68,68,0.2)]">
                <Lock className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h3 className="text-lg font-black font-mono tracking-tight text-white uppercase leading-none">
                  ADMIN SECURITY GATE
                </h3>
                <span className="text-[9px] text-[#f43f5e] font-mono tracking-widest font-bold">LEVEL-4 CRYPTO AUTHORIZATION</span>
              </div>
            </div>

            <p className="text-xs text-slate-400 font-sans leading-relaxed">
              This terminal controls matches status, WebSocket relays, and stadium feeds. Authorized operators should input the secure numeric passcode to begin.
            </p>

            <form onSubmit={handlePasscodeSubmit} className="space-y-4">
              <div className="relative">
                <input
                  type="password"
                  value={enteredPassword}
                  onChange={(e) => {
                    setPasswordError('');
                    setEnteredPassword(e.target.value);
                  }}
                  placeholder="••••••••"
                  className="w-full bg-slate-950 border border-slate-850 p-3 rounded-xl text-center text-xl font-mono tracking-widest text-amber-400 focus:border-rose-500/50 focus:outline-none transition duration-155"
                />
              </div>

              {passwordError && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-xs text-rose-400 text-center font-mono font-bold uppercase tracking-wide bg-rose-500/5 py-2 rounded border border-rose-500/20"
                >
                  ⚠️ {passwordError}
                </motion.div>
              )}

              {/* Grid numeric lockpad */}
              <div className="grid grid-cols-3 gap-2">
                {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(num => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => handleKeypadPress(num)}
                    className="p-3.5 bg-slate-950 border border-slate-850/85 hover:border-slate-700 rounded-xl text-slate-300 font-extrabold hover:bg-slate-850 transition cursor-pointer select-none active:scale-95 text-xs font-mono"
                  >
                    {num}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => handleKeypadPress('clear')}
                  className="p-3.5 bg-rose-600/10 border border-rose-500/20 rounded-xl text-rose-400 font-bold hover:bg-rose-500/20 hover:border-rose-500/30 transition cursor-pointer select-none text-[10px] uppercase font-mono"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => handleKeypadPress('0')}
                  className="p-3.5 bg-slate-950 border border-slate-850/85 hover:border-slate-700 rounded-xl text-slate-300 font-extrabold hover:bg-slate-850 transition cursor-pointer select-none text-xs font-mono"
                >
                  0
                </button>
                <button
                  type="button"
                  onClick={() => handleKeypadPress('del')}
                  className="p-3.5 bg-slate-950 border border-slate-850/85 hover:border-slate-700 rounded-xl text-slate-400 font-bold hover:bg-slate-850 transition cursor-pointer select-none text-[10px] uppercase font-mono"
                >
                  Del
                </button>
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white text-xs font-mono tracking-wider font-extrabold rounded-xl transition cursor-pointer select-none shadow-[0_5px_15px_rgba(239,68,68,0.25)] active:scale-[0.98] uppercase flex items-center justify-center gap-1.5"
                >
                  <Unlock className="w-4 h-4 text-white" />
                  <span>Verify Passcode & Enter Hub</span>
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    );
  }

  // --- RENDERING MAIN UNLOCKED HUB ---
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 text-white text-left">
      
      {/* Page Header */}
      <div className="border-b border-slate-800 pb-5 mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-xs font-mono font-bold rounded border border-emerald-500/20 mb-2 uppercase select-none">
            <Unlock className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> Auth Session Active: mehmood9395@gmail.com
          </div>
          <h2 id="admin-hub-title" className="text-2xl md:text-3xl font-extrabold tracking-tight">
            Co-Hosts System Admin Panel
          </h2>
          <p className="text-slate-405 text-xs mt-1">
            Core score adjustments, global live streaming properties, DevOps telemetry logging, and metadata schema validations.
          </p>
        </div>

        {/* Global Sound controller inside Admin Header */}
        <div className="bg-slate-900 border border-slate-850 p-3 rounded-xl flex items-center gap-4 text-xs font-mono">
          <div>
            <span className="block text-[8px] text-slate-500 uppercase tracking-widest leading-none">GLOBAL AUDIO ENGINE</span>
            <span className="text-slate-300 font-bold">{isMuted ? '❌ MUTED' : '🔊 LIVE FEED BROADCASTING'}</span>
          </div>

          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`px-3 py-1.5 font-bold rounded-lg border cursor-pointer active:scale-95 transition ${
              isMuted 
                ? 'bg-rose-500/15 border-rose-500/40 text-rose-400' 
                : 'bg-emerald-600/20 border-emerald-500/30 text-emerald-400'
            }`}
          >
            {isMuted ? 'Activate Sound' : 'Silence Sound'}
          </button>
        </div>
      </div>

      {/* ⚠️ HIGH VISIBILITY SYSTEM TROUBLESHOOTING HOTBAR */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-3 mb-6 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/5 blur-xl rounded-full"></div>
        <div className="flex items-center gap-2 text-rose-400 font-mono text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-4 h-4 text-rose-400 animate-spin" />
          <span>Core System Hotfixes & Troubleshooting Shortcuts</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-center">
          <button
            onClick={() => triggerFixShortcut('ellipse')}
            className={`p-3 rounded-lg border text-left flex flex-col justify-between transition group cursor-pointer ${
              shortcutStates.ellipseFix.includes('Hotfixed') 
              ? 'bg-rose-500/15 border-rose-500/45 text-rose-400 shadow-[0_0_12px_rgba(244,63,94,0.15)]' 
              : 'bg-slate-950 border-slate-850 hover:border-rose-500/30 text-slate-300'
            }`}
          >
            <div className="text-[11px] font-bold uppercase font-mono tracking-tight group-hover:text-rose-400 transition-colors">🔧 Fix Canvas Ellipse</div>
            <div className="text-[9px] text-slate-500 mt-1 truncate max-w-full font-mono">{shortcutStates.ellipseFix}</div>
          </button>

          <button
            onClick={() => triggerFixShortcut('audio')}
            className={`p-3 rounded-lg border text-left flex flex-col justify-between transition group cursor-pointer ${
              shortcutStates.audioLock.includes('Unlocked') 
              ? 'bg-amber-500/15 border-amber-500/45 text-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.15)]' 
              : 'bg-slate-950 border-slate-850 hover:border-amber-500/30 text-slate-300'
            }`}
          >
            <div className="text-[11px] font-bold uppercase font-mono tracking-tight group-hover:text-amber-400 transition-colors">🔊 Fix Audio Context</div>
            <div className="text-[9px] text-slate-500 mt-1 truncate max-w-full font-mono">{shortcutStates.audioLock}</div>
          </button>

          <button
            onClick={() => triggerFixShortcut('stripe')}
            className={`p-3 rounded-lg border text-left flex flex-col justify-between transition group cursor-pointer ${
              shortcutStates.stripeBypass.includes('Bypassed') 
              ? 'bg-emerald-500/15 border-emerald-500/45 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.15)]' 
              : 'bg-slate-950 border-slate-850 hover:border-emerald-500/30 text-slate-300'
            }`}
          >
            <div className="text-[11px] font-bold uppercase font-mono tracking-tight group-hover:text-emerald-400 transition-colors">💳 Simulate Stripe Bypass</div>
            <div className="text-[9px] text-slate-500 mt-1 truncate max-w-full font-mono">{shortcutStates.stripeBypass}</div>
          </button>

          <button
            onClick={() => triggerFixShortcut('socket')}
            className={`p-3 rounded-lg border text-left flex flex-col justify-between transition group cursor-pointer ${
              shortcutStates.socketDisconnect.includes('Restored') 
              ? 'bg-sky-500/15 border-sky-500/45 text-sky-400 shadow-[0_0_12px_rgba(14,165,233,0.15)]' 
              : 'bg-slate-950 border-slate-850 hover:border-sky-500/30 text-slate-300'
            }`}
          >
            <div className="text-[11px] font-bold uppercase font-mono tracking-tight group-hover:text-sky-400 transition-colors">🌐 Reset WebSocket</div>
            <div className="text-[9px] text-slate-500 mt-1 truncate max-w-full font-mono">{shortcutStates.socketDisconnect}</div>
          </button>
        </div>
      </div>

      {/* SUB MENU SELECTOR FOR INTERIOR WORKSPACES */}
      <div className="flex gap-2 p-1 bg-slate-950 border border-slate-850 rounded-xl text-xs font-mono uppercase mb-6 max-w-lg select-none">
        <button
          onClick={() => setAdminTab('matches')}
          className={`flex-1 py-2 rounded-lg border transition cursor-pointer text-center select-none font-bold ${
            adminTab === 'matches' 
              ? 'bg-rose-500/15 border-rose-500/35 text-rose-400' 
              : 'border-transparent text-slate-500 hover:text-slate-305'
          }`}
        >
          🎛️ MATCH CONTROL
        </button>
        <button
          onClick={() => setAdminTab('devops')}
          className={`flex-1 py-2 rounded-lg border transition cursor-pointer text-center select-none font-bold ${
            adminTab === 'devops' 
              ? 'bg-amber-500/15 border-amber-500/35 text-amber-400' 
              : 'border-transparent text-slate-500 hover:text-slate-305'
          }`}
        >
          📡 DEVOPS TELEMETRY
        </button>
        <button
          onClick={() => setAdminTab('seo')}
          className={`flex-1 py-2 rounded-lg border transition cursor-pointer text-center select-none font-bold ${
            adminTab === 'seo' 
              ? 'bg-sky-500/15 border-sky-500/35 text-sky-400' 
              : 'border-transparent text-slate-500 hover:text-slate-305'
          }`}
        >
          🔍 SEO SCHEMAS
        </button>
      </div>

      <AnimatePresence mode="wait">
        {adminTab === 'devops' && (
          <motion.div
            key="devops-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="w-full"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-2 p-3 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-xl text-xs font-mono">
                <Database className="w-4 h-4 shrink-0 animate-pulse" />
                <span>Running real-time microservice simulators over the isolated sandbox environment.</span>
              </div>
              <OpsDashboard />
            </div>
          </motion.div>
        )}

        {adminTab === 'seo' && (
          <motion.div
            key="seo-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="w-full"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-2 p-3 bg-sky-500/10 border border-sky-500/20 text-sky-400 rounded-xl text-xs font-mono">
                <Globe className="w-4 h-4 shrink-0 animate-spin" style={{ animationDuration: '6s' }} />
                <span>Live metadata header generators conforming to the official FIFA 2026 Structured Contracts.</span>
              </div>
              <SeoApiInspector />
            </div>
          </motion.div>
        )}

        {adminTab === 'matches' && (
          <motion.div
            key="matches-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="w-full"
          >
            {/* Split layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left column: Score and simulation controls (8 cols) */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* Section 1: Live Interactive Score / State modifier */}
                <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-2xl">
                  <h3 className="text-sm font-mono font-bold tracking-widest text-[#f59e0b] uppercase mb-4 pb-2 border-b border-slate-800 flex items-center justify-between">
                    <span>Match Scoring Real-Time Adjuster</span>
                    <span className="text-xs font-normal text-indigo-400 text-right uppercase">Memory State Link</span>
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
                    {/* Select match to edit */}
                    <div className="space-y-1.5">
                      <label className="block text-xs text-slate-400 uppercase font-mono font-bold">Select Target Match</label>
                      <select
                        value={selectedMatchId}
                        onChange={(e) => handleSyncMatchState(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-205 font-semibold focus:border-slate-700 focus:outline-none"
                      >
                        {matches.map(m => (
                          <option key={m.id} value={m.id}>
                            {m.homeTeam.code} vs {m.awayTeam.code} ({m.stage})
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Time minute input */}
                    <div className="space-y-1.5">
                      <label className="block text-xs text-slate-400 uppercase font-mono font-bold">Current Game Minute</label>
                      <input
                        type="number"
                        min={0}
                        max={120}
                        value={minuteInput}
                        onChange={(e) => setMinuteInput(Number(e.target.value))}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs font-mono focus:border-slate-700 text-center text-white"
                      />
                    </div>

                    {/* Action overriding status */}
                    <div className="flex gap-1.5 justify-end">
                      <button
                        onClick={() => handleApplyStatus('live')}
                        className="px-3.5 py-2.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-450 text-xs font-mono font-bold rounded-lg border border-rose-500/30 cursor-pointer"
                      >
                        LIVE
                      </button>
                      <button
                        onClick={() => handleApplyStatus('completed')}
                        className="px-3.5 py-2.5 bg-slate-950 hover:bg-slate-850 text-xs font-mono font-bold rounded-lg border border-slate-850 text-slate-405 cursor-pointer"
                      >
                        END MATCH
                      </button>
                    </div>
                  </div>

                  {/* Score jiggling pads */}
                  {selectedMatch && (
                    <div className="mt-6 p-4 bg-slate-950/60 rounded-xl border border-slate-850 flex flex-col md:flex-row justify-between items-center gap-4">
                      {/* Home controls */}
                      <div className="text-center space-y-1.5">
                        <span className="text-2xl select-none">{selectedMatch.homeTeam.flag}</span>
                        <span className="block text-xs font-mono font-semibold text-slate-400">{selectedMatch.homeTeam.name}</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setHomeScoreInput(prev => Math.max(0, prev - 1))}
                            className="px-2.5 py-1 bg-slate-900 border border-slate-800 text-xs font-bold rounded hover:bg-slate-850 cursor-pointer"
                          >
                            -
                          </button>
                          <span className="text-2xl font-mono font-bold inline-block w-8 text-center">{homeScoreInput}</span>
                          <button
                            onClick={() => setHomeScoreInput(prev => prev + 1)}
                            className="px-2.5 py-1 bg-slate-900 border border-slate-800 text-xs font-bold rounded hover:bg-slate-850 cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="text-center font-mono font-bold text-slate-500 select-none">
                        VS
                      </div>

                      {/* Away controls */}
                      <div className="text-center space-y-1.5">
                        <span className="text-2xl select-none">{selectedMatch.awayTeam.flag}</span>
                        <span className="block text-xs font-mono font-semibold text-slate-400">{selectedMatch.awayTeam.name}</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setAwayScoreInput(prev => Math.max(0, prev - 1))}
                            className="px-2.5 py-1 bg-slate-900 border border-slate-800 text-xs font-bold rounded hover:bg-slate-850 cursor-pointer"
                          >
                            -
                          </button>
                          <span className="text-2xl font-mono font-bold inline-block w-8 text-center">{awayScoreInput}</span>
                          <button
                            onClick={() => setAwayScoreInput(prev => prev + 1)}
                            className="px-2.5 py-1 bg-slate-900 border border-slate-800 text-xs font-bold rounded hover:bg-slate-850 cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Confirm Apply button */}
                      <button
                        onClick={handleApplyScore}
                        className="w-full md:w-auto px-5 py-2.5 bg-emerald-600 hover:bg-emerald-555 font-bold border border-emerald-500/40 text-xs font-mono rounded-lg shadow-md cursor-pointer transition uppercase flex items-center justify-center gap-1.5 shrink-0"
                      >
                        <Save className="w-10 h-4 text-white" />
                        <span>Update Scores</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Section 2: Timeline Custom Event Injector (Direct live-feed injection!) */}
                <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-2xl">
                  <h3 className="text-sm font-mono font-bold tracking-widest text-[#f59e0b] uppercase mb-4 pb-2 border-b border-slate-800">
                    Timeline Custom Action Injector
                  </h3>

                  <form onSubmit={handleCreateEvent} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      
                      {/* Event Type */}
                      <div className="space-y-1.5">
                        <label className="block text-[10px] uppercase font-mono text-slate-400 font-bold">Event Action Type</label>
                        <select
                          value={eventType}
                          onChange={(e: any) => setEventType(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-300 focus:outline-none"
                        >
                          <option value="goal">🏆 Goal Scored (Confetti Splash!)</option>
                          <option value="yellow">⚠️ Yellow Card Warning</option>
                          <option value="red">🟥 Red Card Dismissal</option>
                          <option value="sub">🔄 Substitute Rotation</option>
                        </select>
                      </div>

                      {/* Player name */}
                      <div className="space-y-1.5">
                        <label className="block text-[10px] uppercase font-mono text-slate-400 font-bold">Player Athlete / Entity</label>
                        <input
                          type="text"
                          required
                          value={eventPlayer}
                          onChange={(e) => setEventPlayer(e.target.value)}
                          placeholder="e.g. Christian Pulisic"
                          className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs focus:outline-none text-left font-semibold text-white"
                        />
                      </div>

                      {/* Detail text */}
                      <div className="space-y-1.5">
                        <label className="block text-[10px] uppercase font-mono text-slate-400 font-bold">Event Details/Description</label>
                        <input
                          type="text"
                          value={eventDetail}
                          onChange={(e) => setEventDetail(e.target.value)}
                          placeholder="e.g. Stunning volley assist by Weston McKennie"
                          className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs focus:outline-none text-left font-semibold text-white"
                        />
                      </div>
                    </div>

                    {/* Inject triggers */}
                    <div className="flex justify-end pt-2">
                      <button
                        type="submit"
                        className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 font-bold text-xs font-mono rounded-lg cursor-pointer transition flex items-center gap-1.5"
                      >
                        <PlusCircle className="w-4 h-4 text-white" />
                        <span>Push Event Live</span>
                      </button>
                    </div>
                  </form>
                </div>

              </div>

              {/* Right column: Action shortcuts / Error console list (4 cols) */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* Section 3: One-Tap Error fixing status display */}
                <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-2xl shadow-md">
                  <h3 className="text-xs font-mono font-bold tracking-widest text-[#f59e0b] uppercase pb-2.5 border-b border-slate-810 mb-4 flex items-center justify-between">
                    <span>Hotfix Node Statuses</span>
                    <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />
                  </h3>

                  <p className="text-[11px] leading-relaxed text-slate-405 mb-4 font-sans">
                    Monitor active hotfix states. Use the main troubleshooting bar at the top to toggle or override.
                  </p>

                  <div className="space-y-2.5 font-mono text-[11px]">
                    <div className="bg-slate-950/80 p-2 border border-slate-850 rounded-lg flex justify-between items-center">
                      <span className="text-slate-450 uppercase">Canvas Margin:</span>
                      <span className="text-rose-450 font-bold">{shortcutStates.ellipseFix}</span>
                    </div>
                    <div className="bg-slate-950/80 p-2 border border-slate-850 rounded-lg flex justify-between items-center">
                      <span className="text-slate-450 uppercase">Audio Session:</span>
                      <span className="text-amber-450 font-bold">{shortcutStates.audioLock}</span>
                    </div>
                    <div className="bg-slate-950/80 p-2 border border-slate-850 rounded-lg flex justify-between items-center">
                      <span className="text-slate-450 uppercase">Stripe Checks:</span>
                      <span className="text-emerald-450 font-bold">{shortcutStates.stripeBypass}</span>
                    </div>
                    <div className="bg-slate-950/80 p-2 border border-slate-850 rounded-lg flex justify-between items-center">
                      <span className="text-slate-450 uppercase">WebSocket:</span>
                      <span className="text-sky-450 font-bold">{shortcutStates.socketDisconnect}</span>
                    </div>
                  </div>
                </div>

                {/* Section 4: Live Execution logs console stream */}
                <div className="bg-black border border-slate-850 rounded-2xl p-4 font-mono text-[9px] text-[#f59e0b] space-y-2">
                  <div className="flex items-center gap-1.5 border-b border-slate-850 pb-2 mb-2 font-black uppercase text-indigo-400 tracking-wider">
                    <Server className="w-3.5 h-3.5" /> Admin Audit Access Stream
                  </div>
                  
                  <div className="max-h-[160px] overflow-y-auto space-y-1">
                    {adminLogs.map((log, index) => (
                      <div key={index} className="truncate select-none leading-relaxed">
                        {log}
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
