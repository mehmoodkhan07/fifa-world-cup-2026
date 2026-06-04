/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RefreshCw, MessageSquare, ShieldAlert, Award, Grid, Users, Radio, Settings, Maximize2, Shield, Eye, Send, Volume2, VolumeX } from 'lucide-react';
import { Match, Team, Comment, MatchEvent } from '../types';
import Confetti from './Confetti';
import StadiumTour from './StadiumTour';

interface MatchCenterProps {
  translations: any;
  lang: string;
  selectedMatch: Match;
  onUpdateScore: (matchId: string, homeScore: number, awayScore: number, newEvent: MatchEvent) => void;
  langText: any;
  isMuted: boolean;
  setIsMuted: (muted: boolean) => void;
}

export default function MatchCenter({ translations, lang, selectedMatch, onUpdateScore, langText, isMuted, setIsMuted }: MatchCenterProps) {
  // Center tab state
  const [centerTab, setCenterTab] = useState<'stream' | '3d'>('stream');

  // Streaming simulation attributes
  const [isPlaying, setIsPlaying] = useState(true);
  const [bitrate, setBitrate] = useState('1080p 60fps (Auto)');
  const [camera, setCamera] = useState('Dynamic Broadcast');
  const [crowdVolume, setCrowdVolume] = useState(70);
  const [audioOscillatorEnabled, setAudioOscillatorEnabled] = useState(false);
  const [streamHealth, setStreamHealth] = useState('Healthy • CDN Edge Node #12');
  const [activeTab, setActiveTab] = useState<'commentary' | 'chat' | 'lineups' | 'stats'>('commentary');

  // Interactive Live commentary trigger metrics
  const [simulationMinute, setSimulationMinute] = useState(selectedMatch.minute || 73);
  const [chatMessages, setChatMessages] = useState<Comment[]>([
    { id: '1', matchId: selectedMatch.id, username: 'futbol_fanatic', text: 'LETS GOOO! Incredible atmosphere tonight!', timestamp: '19:42:15Z', likes: 14, avatar: '🇺🇸' },
    { id: '2', matchId: selectedMatch.id, username: 'el_tri_siempre', text: 'Santi Gimenez needs more service. We can win this!', timestamp: '19:43:02Z', likes: 21, avatar: '🇲🇽' },
    { id: '3', matchId: selectedMatch.id, username: 'tactical_mind', text: 'USA press setup looking sharp, but space behind Antonee is dangerous.', timestamp: '19:44:11Z', likes: 9, avatar: '🇨🇦' }
  ]);
  const [userComment, setUserComment] = useState('');
  const [profanityFilter, setProfanityFilter] = useState(true);
  const [moderatorLog, setModeratorLog] = useState<string[]>([]);
  
  // Simulated Interactive Pitch State
  const [ballPosition, setBallPosition] = useState({ x: 50, y: 50 });
  const [pitchActionText, setPitchActionText] = useState('Ball in neutral midfield');

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Auto-scrolling chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  // Keep live time ticking increment
  useEffect(() => {
    if (selectedMatch.status !== 'live' || !isPlaying) return;
    
    const interval = setInterval(() => {
      setSimulationMinute(prev => {
        if (prev >= 90) {
          clearInterval(interval);
          return 90;
        }
        
        // Random ball motion on pitch
        const changeX = Math.floor(Math.random() * 30) - 15;
        const changeY = Math.floor(Math.random() * 20) - 10;
        setBallPosition(curr => ({
          x: Math.max(10, Math.min(90, curr.x + changeX)),
          y: Math.max(15, Math.min(85, curr.y + changeY))
        }));

        // Occasional chat comments appearing automatically
        const botComments = [
          { username: 'soccer_expert', text: 'Classic transition shape showing here.', avatar: '⚽' },
          { username: 'copa2026_host', text: 'Are you guys watching the 4K stream or standard stream? Zero buffering!', avatar: '📡' },
          { username: 'pulisic_golden_boot', text: 'What a display of touch!', avatar: '🔥' },
          { username: 'mex_defensor', text: 'Good sliding tackle inside the box!', avatar: '🛡️' }
        ];

        const randomComment = botComments[Math.floor(Math.random() * botComments.length)];
        const timeNow = new Date().toLocaleTimeString();
        setChatMessages(prevChat => [
          ...prevChat,
          {
            id: String(Date.now()),
            matchId: selectedMatch.id,
            username: randomComment.username,
            text: randomComment.text,
            avatar: randomComment.avatar,
            timestamp: timeNow,
            likes: 0
          }
        ]);

        return prev + 1;
      });
    }, 6000);

    return () => clearInterval(interval);
  }, [selectedMatch.status, isPlaying, selectedMatch.id]);

  // Speak commentary using Web Speech API
  const speakCommentary = (text: string) => {
    if (isMuted) return;
    try {
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.volume = 0.9;
        utterance.rate = 1.1; // Slightly faster for sports excitement!
        window.speechSynthesis.speak(utterance);
      }
    } catch (err) {
      console.warn('Text-to-speech failed:', err);
    }
  };

  // Turn off speech immediately on mute toggles
  useEffect(() => {
    if (isMuted) {
      try {
        window.speechSynthesis?.cancel();
      } catch (e) {}
    }
  }, [isMuted]);

  // Ambient crowd noise simulation (Synthesizer! Standard browser audio web-api)
  const audioContextRef = useRef<AudioContext | null>(null);
  const crowdOscillatorRef = useRef<BiquadFilterNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  const toggleAcoustics = () => {
    if (audioOscillatorEnabled) {
      // Turn off
      if (gainNodeRef.current) {
        gainNodeRef.current.gain.setValueAtTime(0, audioContextRef.current?.currentTime || 0);
      }
      setAudioOscillatorEnabled(false);
    } else {
      // Turn on
      try {
        if (!audioContextRef.current) {
          const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
          audioContextRef.current = new AudioContextClass();
        }
        
        const ctx = audioContextRef.current;
        if (ctx.state === 'suspended') {
          ctx.resume();
        }

        // Construct brownian-like atmospheric stadium hum
        const bufferSize = 2 * ctx.sampleRate;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          // Brownian low-pass filter formula for warm low hum
          output[i] = (lastOut + (0.02 * white)) / 1.02;
          lastOut = output[i];
          output[i] *= 3.5; // Gain coefficient
        }

        const whiteNoise = ctx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;

        // Bandpass filter to make it sound like a packed crowd in stadium distances
        const stadiumFilter = ctx.createBiquadFilter();
        stadiumFilter.type = 'bandpass';
        stadiumFilter.frequency.value = 350; // Stadium roar vocal resonance
        stadiumFilter.Q.value = 1.2;

        const gainNode = ctx.createGain();
        const initialVol = isMuted ? 0 : crowdVolume / 300;
        gainNode.gain.setValueAtTime(initialVol, ctx.currentTime);

        whiteNoise.connect(stadiumFilter);
        stadiumFilter.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        whiteNoise.start();

        crowdOscillatorRef.current = stadiumFilter;
        gainNodeRef.current = gainNode;
        setAudioOscillatorEnabled(true);
      } catch (e: any) {
        console.warn('Audio synthesis failed or browser requires gestures', e);
      }
    }
  };

  // Adjust synthetic audio gain on volume and mute changes
  useEffect(() => {
    if (audioOscillatorEnabled && gainNodeRef.current && audioContextRef.current) {
      const volume = isMuted ? 0 : crowdVolume / 300;
      gainNodeRef.current.gain.setValueAtTime(volume, audioContextRef.current.currentTime);
    }
  }, [crowdVolume, audioOscillatorEnabled, isMuted]);

  // Clean ambient audio on unmount
  useEffect(() => {
    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  // Post Comment Handler with built-in profanity/offensive filters mapping directly to user requests!
  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userComment.trim()) return;

    let textToSend = userComment;
    const offensiveWords = ['hate', 'referee is blind', 'rigged', 'sucks', 'stupid', 'corrupt'];
    let flagTriggered = false;

    // Direct censorship logic showcasing automated content moderation
    if (profanityFilter) {
      offensiveWords.forEach(word => {
        const regex = new RegExp(`\\b${word}\\b`, 'gi');
        if (regex.test(textToSend)) {
          textToSend = textToSend.replace(regex, '⚽ GOAL-SHOT!');
          flagTriggered = true;
        }
      });
    }

    if (flagTriggered) {
      setModeratorLog(prev => [
        ...prev,
        `⚠️ Censor: Blocked offensive phrases in submission at ${new Date().toLocaleTimeString()}`
      ]);
    }

    const newComment: Comment = {
      id: String(Date.now()),
      matchId: selectedMatch.id,
      username: 'mehmood9395' + ' (You)',
      avatar: '🌟',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString(),
      likes: 0
    };

    setChatMessages(prev => [...prev, newComment]);
    setUserComment('');
  };

  // Interactive Live Events Simulators
  const triggerMatchSimulation = (type: 'goal-home' | 'goal-away' | 'yellow-home' | 'yellow-away' | 'tackle-miss' | 'card') => {
    const isHome = type.startsWith('goal-home') || type.startsWith('yellow-home');
    const team = isHome ? selectedMatch.homeTeam : selectedMatch.awayTeam;
    const opponent = isHome ? selectedMatch.awayTeam : selectedMatch.homeTeam;

    if (type === 'goal-home') {
      const newScoreHome = selectedMatch.homeScore + 1;
      const scorer = team.squad[Math.floor(Math.random() * team.squad.length)].name;
      const gameEvent: MatchEvent = {
        time: simulationMinute,
        type: 'goal',
        player: scorer,
        detail: `Explosive strike into lower shelf! Assist by ${team.squad[Math.floor(Math.random() * team.squad.length)].name}`,
        teamId: team.id
      };
      
      // Update score in parent state
      onUpdateScore(selectedMatch.id, newScoreHome, selectedMatch.awayScore, gameEvent);
      setBallPosition({ x: 90, y: 50 }); // Ball in goal back of net
      setPitchActionText(`⚽ GOAL FOR ${team.name.toUpperCase()}! Scored by ${scorer}!`);
      
      // Audio commentary synthesis trigger
      speakCommentary(`Goal for ${team.name}! Tremendous finish by ${scorer}! What a game!`);

      // Update chat commentary instantly
      setChatMessages(prev => [
        ...prev,
        { id: String(Date.now()), matchId: selectedMatch.id, username: 'WorldCupBot', text: `⚽ GOAL!!! ${team.name} scores! ${scorer} finishes cleanly!`, avatar: '🔥', timestamp: 'Now', likes: 100 }
      ]);
    } else if (type === 'goal-away') {
      const newScoreAway = selectedMatch.awayScore + 1;
      const scorer = team.squad[Math.floor(Math.random() * team.squad.length)].name;
      const gameEvent: MatchEvent = {
        time: simulationMinute,
        type: 'goal',
        player: scorer,
        detail: `Splendid top corner bullet!`,
        teamId: team.id
      };
      
      onUpdateScore(selectedMatch.id, selectedMatch.homeScore, newScoreAway, gameEvent);
      setBallPosition({ x: 10, y: 50 });
      setPitchActionText(`⚽ GOAL FOR ${team.name.toUpperCase()}! Scored by ${scorer}!`);

      speakCommentary(`Goal for ${team.name}! Sensationally finished into the top corner by ${scorer}!`);

      setChatMessages(prev => [
        ...prev,
        { id: String(Date.now()), matchId: selectedMatch.id, username: 'WorldCupBot', text: `⚽ GOAL!!! ${team.name} levels the playing field! ${scorer}!`, avatar: '🔥', timestamp: 'Now', likes: 100 }
      ]);
    } else if (type === 'yellow-home' || type === 'yellow-away') {
      const offender = team.squad[Math.floor(Math.random() * team.squad.length)].name;
      const gameEvent: MatchEvent = {
        time: simulationMinute,
        type: 'yellow',
        player: offender,
        detail: 'Late slide tackle challenge',
        teamId: team.id
      };

      onUpdateScore(selectedMatch.id, selectedMatch.homeScore, selectedMatch.awayScore, gameEvent);
      setPitchActionText(`⚠️ YELLOW CARD for ${offender} (${team.code})`);

      speakCommentary(`Referee stops play. Yellow card shown to ${offender} for a late slide challenge.`);

      setChatMessages(prev => [
        ...prev,
        { id: String(Date.now()), matchId: selectedMatch.id, username: 'WorldCupBot', text: `⚠️ Referee stops play. Yellow card handed to ${offender}.`, avatar: '🛡️', timestamp: 'Now', likes: 5 }
      ]);
    } else if (type === 'tackle-miss') {
      // Simulate ball positional switch
      const switchX = isHome ? 25 : 75;
      const switchY = Math.floor(Math.random() * 60) + 20;
      setBallPosition({ x: switchX, y: switchY });
      setPitchActionText(`Missed sliding interception. ${team.name} pressing down flanks!`);
    }
  };

  const totalScore = selectedMatch.homeScore + selectedMatch.awayScore;

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 text-white text-left relative overflow-hidden">
      <Confetti triggerValue={totalScore} />
      
      {/* Title Header with Streaming Details */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-5 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-rose-500/10 text-rose-400 text-xs font-mono font-bold rounded border border-rose-500/20 mb-2 uppercase">
            <Radio className="w-3.5 h-3.5 animate-pulse" /> Live Streaming Hub
          </div>
          <h2 id="match-room-title" className="text-2xl md:text-3xl font-bold tracking-tight">
            {selectedMatch.homeTeam.name} vs {selectedMatch.awayTeam.name}
          </h2>
          <p className="text-slate-400 text-xs font-mono mt-1">
            🗺️ {selectedMatch.venue}, {selectedMatch.city} • 🏟️ FIFA World Cup 2026 {selectedMatch.stage}
          </p>
          <p className="text-xs text-[#f59e0b] font-mono mt-1.5 flex items-center gap-1">
            <span>📅 Kickoff: {new Date(selectedMatch.dateTime).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} at {new Date(selectedMatch.dateTime).toISOString().substring(11, 16)} UTC</span>
          </p>
        </div>

        {/* Live streaming status badges */}
        <div className="bg-slate-905/30 border border-slate-800 p-2.5 rounded-lg flex gap-4 text-xs font-mono">
          <div>
            <span className="block text-[9px] text-slate-500 uppercase tracking-widest">Network Edge</span>
            <span className="text-emerald-400 font-semibold">{streamHealth}</span>
          </div>
          <div>
            <span className="block text-[9px] text-slate-500 uppercase tracking-widest">Latency Delay</span>
            <span className="text-amber-400 font-semibold">1.4s (Global Sync)</span>
          </div>
        </div>
      </div>

      {/* Main Structural Split: Video/Pitch on Left (7 cols), Stats/Comments on Right (5 cols) */}
      <div id="match-center-layout" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Hand: Custom Stream Player & Interactive Pitch Minimap */}
        <div className="lg:col-span-7 space-y-6">

          {/* Sub Tab selector */}
          <div className="flex gap-2 p-1 bg-slate-950/80 border border-slate-850 rounded-xl font-mono text-[11px] max-w-sm select-none">
            <button
              onClick={() => setCenterTab('stream')}
              className={`flex-1 py-1.5 rounded-lg border transition cursor-pointer select-none font-bold text-center ${
                centerTab === 'stream' 
                  ? 'bg-blue-600/15 border-blue-500/30 text-blue-400' 
                  : 'border-transparent text-slate-500 hover:text-slate-300'
              }`}
            >
              📹 LIVE COVERAGE
            </button>
            <button
              onClick={() => setCenterTab('3d')}
              className={`flex-1 py-1.5 rounded-lg border transition cursor-pointer select-none font-bold text-center ${
                centerTab === '3d' 
                  ? 'bg-amber-500/15 border-amber-500/35 text-amber-400 font-extrabold' 
                  : 'border-transparent text-slate-500 hover:text-slate-350'
              }`}
            >
              🏟️ 3D ARENA TOUR
            </button>
          </div>
          
          {centerTab === '3d' ? (
            <StadiumTour />
          ) : (
            <>
              {/* 1. Custom Interactive Video Stream Player Section */}
          <div className="bg-black rounded-xl border border-slate-800 overflow-hidden relative group shadow-2xl">
            {/* Aspect absolute wrapper */}
            <div className="relative aspect-video w-full bg-slate-950 flex items-center justify-center">
              
              {/* If playing, show beautiful looping streaming graphics with HUD overlays */}
              {isPlaying ? (
                <div className="absolute inset-0 z-0 bg-gradient-to-tr from-slate-950 via-slate-900 to-emerald-950/20 flex flex-col items-center justify-center">
                  
                  {/* Streaming overlay grid lines simulating 5G telemetry */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(18,24,38,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(18,24,38,0.1)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

                  {/* Animated player overlay showcasing action */}
                  <div className="text-center space-y-3 z-10 px-4">
                    <motion.div 
                      animate={{ scale: [1, 1.04, 1] }} 
                      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                      className="px-4 py-2 bg-slate-900/95 border border-slate-800 rounded-xl"
                    >
                      <div className="flex items-center gap-2 justify-center">
                        <span className="text-2xl">{selectedMatch.homeTeam.flag}</span>
                        <span className="text-lg font-mono font-black tracking-wider text-slate-300">
                          {selectedMatch.homeTeam.code} {selectedMatch.homeScore}
                        </span>
                        <span className="text-slate-500 font-bold">•</span>
                        <span className="text-lg font-mono font-black tracking-wider text-slate-300">
                          {selectedMatch.awayScore} {selectedMatch.awayTeam.code}
                        </span>
                        <span className="text-2xl">{selectedMatch.awayTeam.flag}</span>
                      </div>
                      
                      <div className="mt-1 flex items-center justify-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-[10px] font-mono text-slate-400 tracking-wider font-extrabold">
                          HLS FEED ACTIVE • MIN {simulationMinute}' • CAM: {camera.toUpperCase()}
                        </span>
                      </div>
                    </motion.div>

                    <div className="text-xs text-slate-400 max-w-sm mx-auto font-medium">
                      Simulated 4K adaptive video track running. Live crowds cheering synthesized locally.
                    </div>
                  </div>

                  {/* Rotating Ball indicator inside stream */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                    className="absolute top-[20%] left-[15%] opacity-15"
                  >
                    <Award className="w-24 h-24 text-emerald-500" />
                  </motion.div>
                </div>
              ) : (
                <div className="absolute inset-0 z-0 bg-slate-950 flex flex-col items-center justify-center text-center px-4">
                  <Pause className="w-12 h-12 text-slate-600 mb-2" />
                  <span className="text-sm font-mono font-bold text-slate-400">STREAM PAUSED ON EDGE SERVER</span>
                  <p className="text-xs text-slate-600 max-w-xs mt-1">Ready to resume synchronized content playback without loss of latency buffers.</p>
                </div>
              )}

              {/* Constant Player HUD Scoreboard Overlay */}
              <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10 pointer-events-none md:pointer-events-auto">
                <div className="px-3 py-1 bg-slate-950/90 backdrop-blur-md rounded-md border border-slate-800/80 shadow-md text-xs font-mono font-bold flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                  <span>4K RECORDING FEED</span>
                </div>
                
                <div className="px-3 py-1 bg-slate-950/95 backdrop-blur-md rounded-md border border-emerald-500/35 shadow-md text-xs font-mono text-emerald-400 font-extrabold tracking-wider">
                  BITRATE: 14.8 MBPS
                </div>
              </div>

              {/* Player control panels (floating) */}
              <div className="absolute bottom-4 left-4 right-4 bg-slate-950/90 backdrop-blur-md border border-slate-800/80 p-3 rounded-lg flex flex-wrap justify-between items-center z-20 transition-opacity opacity-100 group-hover:opacity-100 md:opacity-90">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="p-1 px-2.5 rounded bg-emerald-600 hover:bg-emerald-500 font-mono text-xs font-bold transition duration-200 cursor-pointer flex items-center gap-1"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    {isPlaying ? 'PAUSE' : 'LIVE'}
                  </button>

                  {/* Synthetic Acoustics Generator Button */}
                  <button
                    onClick={toggleAcoustics}
                    className={`p-1 px-2 text-xs font-mono rounded flex items-center gap-1.5 transition cursor-pointer ${
                      audioOscillatorEnabled 
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' 
                        : 'bg-slate-800 text-slate-400 border border-slate-700/80'
                    }`}
                    title="Generate synthesized crowd background hum locally using WebAudio API!"
                  >
                    {audioOscillatorEnabled ? <Volume2 className="w-3.5 h-3.5 animate-bounce" /> : <VolumeX className="w-3.5 h-3.5" />}
                    <span>AMBIENT CROWD</span>
                  </button>
                </div>

                <div className="flex items-center gap-4 mt-2 sm:mt-0">
                  {/* Multi-angle Camera selector */}
                  <div className="flex items-center gap-1">
                    <Settings className="w-3.5 h-3.5 text-slate-400" />
                    <select
                      value={camera}
                      onChange={(e) => setCamera(e.target.value)}
                      className="bg-slate-900 text-slate-200 text-xs border border-slate-800 rounded font-mono px-1.5 py-0.5 focus:outline-none focus:border-slate-600"
                    >
                      <option value="Dynamic Broadcast">Broadcast Cam</option>
                      <option value="Tactical 3D Zone">Tactical Pitch Cam</option>
                      <option value="Spider Flight Track">SpiderCam 3D</option>
                      <option value="Bench Line Cam">Technical Area Cam</option>
                    </select>
                  </div>

                  {/* Bitrate Selector */}
                  <select
                    value={bitrate}
                    onChange={(e) => setBitrate(e.target.value)}
                    className="bg-slate-900 text-slate-200 text-xs border border-slate-800 rounded font-mono px-1.5 py-0.5 focus:outline-none"
                  >
                    <option value="1080p 60fps (Auto)">Auto (1080p)</option>
                    <option value="4K UHD (Static)">4K UHD Uncompressed</option>
                    <option value="720p Mobile Edge">720p (Data Saver)</option>
                  </select>
                </div>
              </div>

            </div>
          </div>

          {/* 2. Interactive Digital Soccer 3D Tactics Field Map & Simulators */}
          <div className="bg-slate-900/60 backdrop-blur border border-slate-800/80 rounded-xl p-5 shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-sm font-mono font-bold tracking-widest text-[#f59e0b] uppercase">
                  Tactical Arena 3D HUD Minimap
                </h3>
                <p className="text-xs text-slate-400">Interactive telemetry mapping ball positioning in real time.</p>
              </div>

              <div className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-[10px] font-mono rounded border border-emerald-500/30">
                Synchronized Map
              </div>
            </div>

            {/* Custom Soccer pitch rendering */}
            <div className="relative aspect-[16/10] w-full bg-emerald-800 border-2 border-emerald-600/60 rounded-lg overflow-hidden flex items-center justify-center p-2">
              {/* Pitch Grass Stripe Lines */}
              <div className="absolute inset-x-0 top-0 h-1/5 bg-emerald-800/40" />
              <div className="absolute inset-x-0 top-1/5 h-1/5 bg-emerald-700/10" />
              <div className="absolute inset-x-0 top-2/5 h-1/5 bg-emerald-800/40" />
              <div className="absolute inset-x-0 bottom-1/5 h-1/5 bg-emerald-700/10" />
              
              {/* Midfield circle & line */}
              <div className="absolute inset-y-0 left-1/2 w-[1px] bg-emerald-400/40" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border border-emerald-400/40" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-emerald-400" />

              {/* Goal Boxes */}
              {/* Left Penalty Area */}
              <div className="absolute left-0 top-1/4 bottom-1/4 w-12 border border-emerald-400/40" />
              <div className="absolute left-0 top-1/3 bottom-1/3 w-4 border border-emerald-400/40" />
              {/* Right Penalty Area */}
              <div className="absolute right-0 top-1/4 bottom-1/4 w-12 border border-emerald-400/40" />
              <div className="absolute right-0 top-1/3 bottom-1/3 w-4 border border-emerald-400/40" />

              {/* Interactive Soccer Ball Element */}
              <motion.div
                animate={{ x: `${ballPosition.x}%`, y: `${ballPosition.y}%` }}
                transition={{ type: 'spring', stiffness: 80, damping: 15 }}
                className="absolute w-5 h-5 bg-white border-2 border-slate-900 rounded-full shadow-lg flex items-center justify-center z-12 -ml-2.5 -mt-2.5 cursor-pointer"
                title="Tap to see location telemetry"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              </motion.div>

              {/* Home Team Formation Nodes (Yellow) */}
              <div className="absolute left-[15%] top-[50%] -translate-y-1/2 w-3 h-3 rounded-full bg-amber-400 border border-slate-900 shadow font-mono text-[7px] text-black font-black flex items-center justify-center">10</div>
              <div className="absolute left-[30%] top-[25%] -translate-y-1/2 w-3 h-3 rounded-full bg-amber-400 border border-slate-900 shadow font-mono text-[7px] text-black font-black flex items-center justify-center">8</div>
              <div className="absolute left-[30%] top-[75%] -translate-y-1/2 w-3 h-3 rounded-full bg-amber-400 border border-slate-900 shadow font-mono text-[7px] text-black font-black flex items-center justify-center">4</div>

              {/* Away Team Formation Nodes (Blue) */}
              <div className="absolute right-[15%] top-[50%] -translate-y-1/2 w-3 h-3 rounded-full bg-emerald-500 border border-slate-900 shadow font-mono text-[7px] text-white font-black flex items-center justify-center">9</div>
              <div className="absolute right-[30%] top-[30%] -translate-y-1/2 w-3 h-3 rounded-full bg-emerald-500 border border-slate-900 shadow font-mono text-[7px] text-white font-black flex items-center justify-center">14</div>
              <div className="absolute right-[30%] top-[70%] -translate-y-1/2 w-3 h-3 rounded-full bg-emerald-500 border border-slate-900 shadow font-mono text-[7px] text-white font-black flex items-center justify-center">4</div>

              {/* Coordinates Indicator overlay */}
              <div className="absolute bottom-2 left-2 bg-slate-950/70 border border-slate-800 px-2 py-0.5 rounded text-[9px] font-mono text-slate-400 uppercase">
                Y: {Math.round(ballPosition.y)}m • X: {Math.round(ballPosition.x)}m
              </div>
            </div>

            {/* Current Action Logger Box */}
            <div className="mt-3.5 bg-slate-950 p-3 rounded-lg border border-slate-800 text-xs font-mono flex items-center justify-between">
              <span className="text-slate-300">📢 Telemetry Log: <span className="text-[#f59e0b] font-semibold">{pitchActionText}</span></span>
              <span className="text-[10px] text-slate-500">Live coordinates active</span>
            </div>

            {/* Interactive Simulated Events Injectors (Crucial for high performance user flow!) */}
            {selectedMatch.status === 'live' && (
              <div className="mt-4 pt-4 border-t border-slate-800">
                <span className="block text-[10px] font-mono tracking-widest text-slate-400 uppercase mb-2">
                  🛠️ Realtime Live-Feed Simulators (Dev Injectors)
                </span>
                
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => triggerMatchSimulation('goal-home')}
                    className="px-2.5 py-1 text-xs font-mono font-bold bg-amber-500 hover:bg-amber-400 text-black rounded transition shadow cursor-pointer uppercase"
                  >
                    + Goal {selectedMatch.homeTeam.code}
                  </button>
                  <button
                    onClick={() => triggerMatchSimulation('goal-away')}
                    className="px-2.5 py-1 text-xs font-mono font-bold bg-emerald-500 hover:bg-emerald-400 text-white rounded transition shadow cursor-pointer uppercase"
                  >
                    + Goal {selectedMatch.awayTeam.code}
                  </button>
                  <button
                    onClick={() => triggerMatchSimulation('yellow-home')}
                    className="px-2.5 py-1 text-xs font-mono bg-slate-800 text-amber-400 hover:bg-slate-700/80 border border-amber-400/20 rounded transition cursor-pointer"
                  >
                    Yellow {selectedMatch.homeTeam.code}
                  </button>
                  <button
                    onClick={() => triggerMatchSimulation('yellow-away')}
                    className="px-2.5 py-1 text-xs font-mono bg-slate-800 text-emerald-400 hover:bg-slate-700/80 border border-emerald-400/20 rounded transition cursor-pointer"
                  >
                    Yellow {selectedMatch.awayTeam.code}
                  </button>
                  <button
                    onClick={() => triggerMatchSimulation('tackle-miss')}
                    className="px-2.5 py-1 text-xs font-mono bg-slate-800 text-slate-300 hover:bg-slate-700/80 rounded border border-slate-700 transition cursor-pointer"
                  >
                    Interception
                  </button>
                </div>
              </div>
            )}
          </div>
          </>
          )}
          </div>

        {/* Right Hand Side: Stats, Commentary Loops & Live Moderated Chat Streams */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Quick tab filters for right dashboard panel */}
          <div className="grid grid-cols-4 bg-slate-900 border border-slate-800 rounded-lg p-1 text-xs font-mono">
            <button
              onClick={() => setActiveTab('commentary')}
              className={`p-1.5 rounded transition font-bold cursor-pointer ${activeTab === 'commentary' ? 'bg-slate-800 text-emerald-400' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Feed
            </button>
            <button
              onClick={() => setActiveTab('chat')}
              className={`p-1.5 rounded transition font-bold cursor-pointer ${activeTab === 'chat' ? 'bg-slate-800 text-emerald-400 relative' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Chat
              <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            </button>
            <button
              onClick={() => setActiveTab('lineups')}
              className={`p-1.5 rounded transition font-bold cursor-pointer ${activeTab === 'lineups' ? 'bg-slate-800 text-emerald-400' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Squads
            </button>
            <button
              onClick={() => setActiveTab('stats')}
              className={`p-1.5 rounded transition font-bold cursor-pointer ${activeTab === 'stats' ? 'bg-slate-800 text-emerald-400' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Stats
            </button>
          </div>

          <div className="bg-slate-900/60 backdrop-blur border border-slate-800/80 rounded-xl p-5 shadow-lg min-h-[420px] flex flex-col justify-between">
            
            {/* Conditional Tab Rendering */}
            <div>
              {/* Tab 1: Live Events Timeline Commentary Stream */}
              {activeTab === 'commentary' && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-2.5 mb-2">
                    <span className="text-xs font-mono tracking-widest text-[#f59e0b] uppercase font-bold">Chronological Timeline</span>
                    <span className="text-[10px] text-indigo-400 font-mono">SSE Real-Time Sync</span>
                  </div>

                  <div className="space-y-3.5 max-h-[360px] overflow-y-auto pr-1">
                    {selectedMatch.events && selectedMatch.events.length > 0 ? (
                      selectedMatch.events.map((event, idx) => (
                        <div key={idx} className="flex gap-3 text-sm items-start border-l border-slate-800 pl-3.5 relative pb-1">
                          {/* Event bullet point node */}
                          <div className={`absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full ${event.type === 'goal' ? 'bg-emerald-500 ring-4 ring-emerald-505/20' : 'bg-amber-400'}`} />
                          
                          <span className="font-mono text-xs text-amber-500 font-bold shrink-0">{event.time}'</span>
                          
                          <div>
                            <div className="font-bold flex items-center gap-1">
                              {event.type === 'goal' ? '⚽ GOAL!' : '⚠️ Caution'} - {event.player}
                              <span className="text-xs font-mono text-slate-500 lowercase">({event.teamId === 'usa' ? 'USA' : 'MEX'})</span>
                            </div>
                            {event.detail && (
                              <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{event.detail}</p>
                            )}
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-slate-500 text-xs font-mono text-center py-12">No match events have occurred yet. Waiting for kickoff...</p>
                    )}
                  </div>
                </div>
              )}

              {/* Tab 2: Live Moderated Chat Feed - With profanity filters */}
              {activeTab === 'chat' && (
                <div className="flex flex-col justify-between h-full min-h-[350px]">
                  <div>
                    <div className="flex justify-between items-center border-b border-slate-800 pb-2 mb-3">
                      <span className="text-xs font-mono tracking-widest text-[#f59e0b] uppercase font-bold flex items-center gap-1">
                        <MessageSquare className="w-3.5 h-3.5" /> Worldwide Chat Room
                      </span>
                      
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] text-slate-400 font-mono">Profanity Filter</span>
                        <input
                          type="checkbox"
                          checked={profanityFilter}
                          onChange={() => setProfanityFilter(!profanityFilter)}
                          className="w-3.5 h-3.5 rounded border-slate-700 bg-slate-800 text-emerald-500 focus:ring-0 cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* Chat Logs Window scrolling */}
                    <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1 mb-4 flex flex-col gap-0.5">
                      {chatMessages.map((msg, index) => (
                        <div key={index} className="text-xs border border-slate-850 bg-slate-950/80 p-2 rounded-lg flex items-start gap-2">
                          <span className="text-sm select-none" role="img">{msg.avatar}</span>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono font-black text-rose-400">{msg.username}</span>
                              <span className="text-[9px] font-mono text-slate-500">{msg.timestamp}</span>
                            </div>
                            <p className="text-slate-350 mt-1 font-sans break-all">{msg.text}</p>
                          </div>
                        </div>
                      ))}
                      <div ref={chatEndRef} />
                    </div>

                    {/* Internal live moderator logs box if filters occur */}
                    {moderatorLog.length > 0 && (
                      <div className="mb-3 bg-slate-950/90 border border-rose-950/80 p-2 rounded-md font-mono text-[9px] text-rose-400">
                        <div className="flex items-center gap-1 border-b border-rose-900/30 pb-1 mb-1 font-extrabold uppercase">
                          <ShieldAlert className="w-3 h-3 text-rose-400" /> Automated Moderator Monitor
                        </div>
                        <div className="max-h-[50px] overflow-y-auto text-left flex flex-col gap-0.5">
                          {moderatorLog.slice(-2).map((log, i) => (
                            <div key={i}>{log}</div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <form onSubmit={handlePostComment} className="flex gap-2 border-t border-slate-800 pt-3 relative">
                    <input
                      type="text"
                      value={userComment}
                      onChange={(e) => setUserComment(e.target.value)}
                      placeholder="Type fan comment... Try typing 'sucks' or 'rigged' with filter on!"
                      className="w-full bg-slate-950 text-xs border border-slate-800 rounded-lg px-3 py-2 text-slate-200 placeholder-slate-55s focus:outline-none focus:border-slate-700 focus:ring-0 text-left"
                    />
                    <button
                      type="submit"
                      className="px-3 bg-emerald-600 hover:bg-emerald-500 rounded-lg text-white cursor-pointer transition flex items-center justify-center shrink-0"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </div>
              )}

              {/* Tab 3: Tactical Squad Lineups */}
              {activeTab === 'lineups' && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-2 mb-2">
                    <span className="text-xs font-mono tracking-widest text-[#f59e0b] uppercase font-bold">Lineups & Roster Stars</span>
                    <span className="text-[10px] text-slate-400 font-mono font-semibold">Stage Rotation</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Home Squad */}
                    <div>
                      <div className="flex items-center gap-1.5 border-b border-slate-800 pb-1 mb-2">
                        <span className="text-lg">{selectedMatch.homeTeam.flag}</span>
                        <span className="text-xs font-mono font-black text-amber-400">{selectedMatch.homeTeam.code} (Hosts)</span>
                      </div>
                      <div className="space-y-1">
                        {selectedMatch.homeTeam.squad.map((pl, idx) => (
                          <div key={idx} className="flex justify-between text-xs py-1 px-1.5 rounded bg-slate-950/40 border border-slate-900">
                            <span className="text-slate-300 font-normal">{pl.number}. {pl.name}</span>
                            <span className="text-slate-500 text-[10px] uppercase font-mono">{pl.position[0]}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Away Squad */}
                    <div>
                      <div className="flex items-center gap-1.5 border-b border-slate-800 pb-1 mb-2">
                        <span className="text-lg">{selectedMatch.awayTeam.flag}</span>
                        <span className="text-xs font-mono font-black text-emerald-400">{selectedMatch.awayTeam.code}</span>
                      </div>
                      <div className="space-y-1">
                        {selectedMatch.awayTeam.squad.map((pl, idx) => (
                          <div key={idx} className="flex justify-between text-xs py-1 px-1.5 rounded bg-slate-950/40 border border-slate-900">
                            <span className="text-slate-300 font-normal">{pl.number}. {pl.name}</span>
                            <span className="text-slate-500 text-[10px] uppercase font-mono">{pl.position[0]}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 4: Live Stats Grid Comparisons */}
              {activeTab === 'stats' && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-2 mb-4">
                    <span className="text-xs font-mono tracking-widest text-[#f59e0b] uppercase font-bold">Technical Team Metrics</span>
                    <span className="text-[10px] text-slate-400 font-mono">Performance Stats</span>
                  </div>

                  <div className="space-y-3">
                    {/* Stat Row 1 */}
                    <div>
                      <div className="flex justify-between text-xs text-slate-400 mb-1 font-mono uppercase">
                        <span>{selectedMatch.homeTeam.code}</span>
                        <span className="font-bold text-slate-300">Shots on Target</span>
                        <span>{selectedMatch.awayTeam.code}</span>
                      </div>
                      <div className="flex gap-1">
                        <div className="bg-amber-400 h-2 rounded" style={{ width: '65%' }} />
                        <div className="bg-emerald-500 h-2 rounded" style={{ width: '35%' }} />
                      </div>
                    </div>

                    {/* Stat Row 2 */}
                    <div>
                      <div className="flex justify-between text-xs text-slate-400 mb-1 font-mono uppercase">
                        <span>54%</span>
                        <span className="font-bold text-slate-300">Possession Ratio</span>
                        <span>46%</span>
                      </div>
                      <div className="flex gap-1">
                        <div className="bg-amber-400 h-2 rounded" style={{ width: '54%' }} />
                        <div className="bg-emerald-500 h-2 rounded" style={{ width: '46%' }} />
                      </div>
                    </div>

                    {/* Stat Row 3 */}
                    <div>
                      <div className="flex justify-between text-xs text-slate-400 mb-1 font-mono uppercase">
                        <span>8</span>
                        <span className="font-bold text-slate-300">Corner Kicks</span>
                        <span>4</span>
                      </div>
                      <div className="flex gap-1">
                        <div className="bg-amber-400 h-2 rounded" style={{ width: '68%' }} />
                        <div className="bg-emerald-500 h-2 rounded" style={{ width: '32%' }} />
                      </div>
                    </div>

                    {/* Stat Row 4 */}
                    <div>
                      <div className="flex justify-between text-xs text-slate-400 mb-1 font-mono uppercase">
                        <span>12</span>
                        <span className="font-bold text-slate-300">Fouls</span>
                        <span>14</span>
                      </div>
                      <div className="flex gap-1">
                        <div className="bg-amber-400 h-2 rounded" style={{ width: '46%' }} />
                        <div className="bg-emerald-500 h-2 rounded" style={{ width: '54%' }} />
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
