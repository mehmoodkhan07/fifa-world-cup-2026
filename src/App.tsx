/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Globe, Trophy, Calendar, Users, FileText, Ticket, Award, 
  Activity, Settings, Eye, ZoomIn, Info, Shield, HelpCircle,
  Volume2, VolumeX, ShieldAlert, ChevronDown, Sliders
} from 'lucide-react';

import { MATCHES, TRANSLATIONS } from './data/worldCupData';
import { Match, MatchEvent } from './types';
import { useMatchFeed } from './hooks/useMatchFeed';
import OptimizedImage from './components/OptimizedImage';
import fifa2026Logo from './assets/images/fifa_2026_logo_1780499607648.png';

// Importing all modular views
import HomeHero from './components/HomeHero';
import MatchCenter from './components/MatchCenter';
import TicketHub from './components/TicketHub';
import TeamsView from './components/TeamsView';
import NewsBlog from './components/NewsBlog';
import OpsDashboard from './components/OpsDashboard';
import SeoApiInspector from './components/SeoApiInspector';
import ScheduleView from './components/ScheduleView';
import ShopCatalog from './components/ShopCatalog';
import CommunityHub from './components/CommunityHub';
import AdminPanel from './components/AdminPanel';
import AwardsPrizeMoney from './components/AwardsPrizeMoney';

export default function App() {
  // Navigation active view states
  const [activeView, setActiveView] = useState<string>('home');
  const [lang, setLang] = useState<'en' | 'es' | 'fr'>('en');
  const [isMuted, setIsMuted] = useState(false);
  const [fanHubTab, setFanHubTab] = useState<'news' | 'chat'>('news');
  const [activeDropdown, setActiveDropdown] = useState<'matches' | 'fans' | null>(null);

  // Hardcoded personalized metadata parameters
  const userEmail = 'mehmood9395@gmail.com';

  // Core stateful match rosters backed by our real-time simulation hook
  const { matches, setMatches } = useMatchFeed();
  const [selectedMatchId, setSelectedMatchId] = useState<string>(MATCHES[0].id);
  const selectedMatch = matches.find(m => m.id === selectedMatchId) || matches[0];

  const handleSelectMatch = (match: Match) => {
    setSelectedMatchId(match.id);
  };

  // Personalization Favorites states
  const [favorites, setFavorites] = useState<string[]>(['usa', 'mexico']);

  // Accessibility WCAG optimization variables
  const [highContrast, setHighContrast] = useState(false);
  const [textScalar, setTextScalar] = useState<'normal' | 'large' | 'extra'>('normal');
  const [showA11yMenu, setShowA11yMenu] = useState(false);

  // Helper trigger to update live scoreboards across parent timelines
  const handleUpdateScore = (matchId: string, homeScore: number, awayScore: number, newEvent: MatchEvent) => {
    setMatches(prev => prev.map(m => {
      if (m.id === matchId) {
        const updatedEvents = m.events ? [...m.events, newEvent] : [newEvent];
        return {
          ...m,
          homeScore,
          awayScore,
          events: updatedEvents
        };
      }
      return m;
    }));
  };

  // Helper trigger to add custom events to match timelines
  const handleAddMatchEvent = (matchId: string, event: MatchEvent) => {
    setMatches(prev => prev.map(m => {
      if (m.id === matchId) {
        const updatedEvents = m.events ? [...m.events, event] : [event];
        let runningHome = m.homeScore;
        let runningAway = m.awayScore;
        if (event.type === 'goal') {
          // If a goal event gets published, auto-increment scoreboard
          runningHome += 1;
        }

        return {
          ...m,
          homeScore: runningHome,
          awayScore: runningAway,
          events: updatedEvents
        };
      }
      return m;
    }));
  };

  // Helper trigger to change match statuses (live, scheduled, completed) and current minute count
  const handleUpdateMatchStatus = (matchId: string, status: 'scheduled' | 'live' | 'completed', minute: number) => {
    setMatches(prev => prev.map(m => {
      if (m.id === matchId) {
        return {
          ...m,
          status,
          minute
        };
      }
      return m;
    }));
  };

  // Favoriting engine toggle
  const handleFavoriteToggle = (teamId: string) => {
    setFavorites(prev => 
      prev.includes(teamId) ? prev.filter(id => id !== teamId) : [...prev, teamId]
    );
  };

  // Convert font variables dynamically
  let fontScalarClass = 'text-base';
  if (textScalar === 'large') fontScalarClass = 'text-lg';
  if (textScalar === 'extra') fontScalarClass = 'text-xl';

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-150 ${
      highContrast ? 'bg-black text-white selection:bg-amber-400 selection:text-black' : 'bg-slate-950 text-slate-100'
    } ${fontScalarClass}`}>

      {/* STICKY HEADER COMPONENT */}
      <header id="app-header" className={`sticky top-0 z-50 backdrop-blur-md border-b flex flex-col ${
        highContrast ? 'bg-black border-white/60' : 'bg-slate-900/90 border-slate-800'
      }`}>
        <div className="max-w-7xl mx-auto w-full px-4 md:px-8 py-3 flex justify-between items-center">
          
          {/* Logo brand & High Density system status */}
          <div className="flex items-center gap-4">
            <div 
              onClick={() => setActiveView('home')}
              className="flex items-center gap-2.5 cursor-pointer group select-none"
            >
              <div className="w-8 h-8 overflow-hidden rounded-md border border-slate-800 bg-slate-900/90 p-0.5 flex items-center justify-center relative shadow-[0_0_10px_rgba(251,191,36,0.15)] group-hover:border-slate-700 transition duration-200">
                <OptimizedImage
                  src={fifa2026Logo}
                  alt="FIFA World Cup 2026 Logo"
                  className="w-8 h-8 object-contain"
                  width={32}
                  height={32}
                  loading="eager"
                />
              </div>
              <div>
                <span className="block text-sm font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-amber-400 uppercase leading-none font-mono">
                  FIFA 2026 Portal
                </span>
                <span className="block text-[8px] font-mono font-bold text-slate-400 tracking-wider">CO-HOSTS EXECUTIVE</span>
              </div>
            </div>

            {/* Glowing System Node Status Indicator */}
            <div className="hidden md:flex items-center gap-2 border-l border-slate-800 pl-4 h-6 text-xs font-mono">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse"></span>
              <span className="text-[10px] text-slate-400 uppercase tracking-tight">System: <span className="text-emerald-400 font-bold">Stable</span> // latency: <span className="text-white">12ms</span></span>
            </div>
          </div>

          {/* Nav Links for Desktop - Cleaned, professional, real SAAS architecture with interactive dropdowns */}
          <nav className="hidden lg:flex items-center gap-2 text-[11px] font-mono tracking-wider uppercase font-black">
            {/* Home/Dashboard Link */}
            <button
              onClick={() => {
                setActiveView('home');
                setActiveDropdown(null);
              }}
              className={`px-3 py-1.5 rounded-lg transition-all duration-150 cursor-pointer ${
                activeView === 'home' 
                  ? 'text-emerald-400 bg-slate-800/60 font-black shadow-inner border border-slate-850/20' 
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              Dashboard
            </button>

            {/* Matches Dropdown (Schedule & Live Center unified) */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('matches')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => {
                  setActiveView('matches');
                  setActiveDropdown(activeDropdown === 'matches' ? null : 'matches');
                }}
                className={`px-3 py-1.5 rounded-lg transition-all duration-150 cursor-pointer flex items-center gap-1 ${
                  (activeView === 'matches' || activeView === 'schedule')
                    ? 'text-emerald-400 bg-slate-800/60 font-black shadow-inner border border-slate-850/20' 
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                <span>Matches</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${activeDropdown === 'matches' ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {activeDropdown === 'matches' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.12 }}
                    className="absolute left-0 mt-1.5 w-64 bg-slate-900 border border-slate-800 p-1.5 rounded-xl shadow-2xl z-50 text-left normal-case tracking-normal"
                  >
                    <button
                      onClick={() => {
                        setActiveView('schedule');
                        setActiveDropdown(null);
                      }}
                      className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-slate-800/60 transition group flex items-start gap-2.5 cursor-pointer"
                    >
                      <div className="p-1.5 bg-blue-500/10 rounded-lg text-blue-400 group-hover:bg-blue-500/20 mt-0.5">
                        <Calendar className="w-4 h-4 text-sky-400" />
                      </div>
                      <div>
                        <span className="block text-xs font-mono font-bold text-white uppercase tracking-wider">Schedule & Fixtures</span>
                        <span className="block text-[10px] text-slate-400 font-sans mt-0.5 leading-normal">
                          All 104 matches, brackets matrix, and country hosts groups.
                        </span>
                      </div>
                    </button>

                    <button
                      onClick={() => {
                        setActiveView('matches');
                        setActiveDropdown(null);
                      }}
                      className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-slate-800/60 transition group flex items-start gap-2.5 cursor-pointer mt-1"
                    >
                      <div className="p-1.5 bg-emerald-500/10 rounded-lg text-emerald-450 group-hover:bg-emerald-500/20 mt-0.5">
                        <Activity className="w-4 h-4 text-emerald-400" />
                      </div>
                      <div>
                        <span className="block text-xs font-mono font-bold text-white uppercase tracking-wider">Match Livestream</span>
                        <span className="block text-[10px] text-slate-400 font-sans mt-0.5 leading-normal">
                          Real-time score updates, commentary feeds & multi-cam tracks.
                        </span>
                      </div>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Standings/Squads Link */}
            <button
              onClick={() => {
                setActiveView('teams');
                setActiveDropdown(null);
              }}
              className={`px-3 py-1.5 rounded-lg transition-all duration-150 cursor-pointer ${
                activeView === 'teams' 
                  ? 'text-emerald-400 bg-slate-800/60 font-black shadow-inner border border-slate-850/20' 
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              Squads
            </button>

            {/* Tickets Office Link */}
            <button
              onClick={() => {
                setActiveView('tickets');
                setActiveDropdown(null);
              }}
              className={`px-3 py-1.5 rounded-lg transition-all duration-150 cursor-pointer ${
                activeView === 'tickets' 
                  ? 'text-emerald-450 bg-slate-800/60 font-black shadow-inner border border-slate-850/20' 
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              Tickets
            </button>

            {/* Awards & Prizes Link */}
            <button
              onClick={() => {
                setActiveView('awards');
                setActiveDropdown(null);
              }}
              className={`px-3 py-1.5 rounded-lg transition-all duration-150 cursor-pointer flex items-center gap-1.5 ${
                activeView === 'awards' 
                  ? 'text-amber-450 bg-slate-800/60 font-black shadow-inner border border-slate-850/20' 
                  : 'text-slate-450 hover:text-slate-100'
              }`}
            >
              <Trophy className="w-3.5 h-3.5 text-amber-500" />
              <span>Prizes</span>
            </button>

            {/* Fan Zone Dropdown (Forums + News + Souvenirs) */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('fans')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => {
                  setActiveView('fan-hub');
                  setActiveDropdown(activeDropdown === 'fans' ? null : 'fans');
                }}
                className={`px-3 py-1.5 rounded-lg transition-all duration-150 cursor-pointer flex items-center gap-1 ${
                  (activeView === 'fan-hub' || activeView === 'shop')
                    ? 'text-emerald-400 bg-slate-800/60 font-black shadow-inner border border-slate-850/20' 
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                <span>Fan Zone</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${activeDropdown === 'fans' ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {activeDropdown === 'fans' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.12 }}
                    className="absolute right-0 mt-1.5 w-64 bg-slate-900 border border-slate-800 p-1.5 rounded-xl shadow-2xl z-50 text-left normal-case tracking-normal"
                  >
                    <button
                      onClick={() => {
                        setActiveView('fan-hub');
                        setFanHubTab('news');
                        setActiveDropdown(null);
                      }}
                      className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-slate-800/60 transition group flex items-start gap-2.5 cursor-pointer"
                    >
                      <div className="p-1.5 bg-amber-500/10 rounded-lg text-amber-500 mt-0.5">
                        <FileText className="w-4 h-4 text-amber-500" />
                      </div>
                      <div>
                        <span className="block text-xs font-mono font-bold text-white uppercase tracking-wider">Latest News Feed</span>
                        <span className="block text-[10px] text-slate-400 font-sans mt-0.5 leading-normal">
                          Official press briefings, columns, and host disclosures.
                        </span>
                      </div>
                    </button>

                    <button
                      onClick={() => {
                        setActiveView('fan-hub');
                        setFanHubTab('chat');
                        setActiveDropdown(null);
                      }}
                      className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-slate-800/60 transition group flex items-start gap-2.5 cursor-pointer mt-1"
                    >
                      <div className="p-1.5 bg-blue-500/10 rounded-lg text-blue-500 mt-0.5">
                        <Users className="w-4 h-4 text-blue-400" />
                      </div>
                      <div>
                        <span className="block text-xs font-mono font-bold text-white uppercase tracking-wider">Fan Forums & Chat</span>
                        <span className="block text-[10px] text-slate-400 font-sans mt-0.5 leading-normal">
                          Engage in live chatter streams with supporters.
                        </span>
                      </div>
                    </button>

                    <button
                      onClick={() => {
                        setActiveView('shop');
                        setActiveDropdown(null);
                      }}
                      className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-slate-800/60 transition group flex items-start gap-2.5 cursor-pointer mt-1"
                    >
                      <div className="p-1.5 bg-purple-500/10 rounded-lg text-purple-400 mt-0.5">
                        <Award className="w-4 h-4 text-purple-400" />
                      </div>
                      <div>
                        <span className="block text-xs font-mono font-bold text-white uppercase tracking-wider">Premium Merch Shop</span>
                        <span className="block text-[10px] text-slate-400 font-sans mt-0.5 leading-normal">
                          Order jerseys, flags, scarfs, and custom physical souvenirs.
                        </span>
                      </div>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Right utilities: Admin console, Language switcher, Mute key & Accessibility tool */}
          <div className="flex items-center gap-2.5">
            
            {/* Relocated Admin Panel Console with high density layout */}
            <button
              onClick={() => {
                setActiveView('admin');
                setActiveDropdown(null);
              }}
              className={`px-3 py-1.5 border rounded-lg font-mono font-extrabold text-[10px] tracking-wider uppercase transition-all duration-150 flex items-center gap-1.5 cursor-pointer ${
                activeView === 'admin'
                  ? 'bg-rose-950/40 border-rose-500 text-rose-400 shadow-[0_0_12px_rgba(239,68,68,0.2)]'
                  : 'bg-slate-950 border-slate-800/80 text-rose-400/80 hover:text-rose-400 hover:bg-rose-500/5 hover:border-rose-500/30'
              }`}
              title="Open match scoring dashboard simulator"
            >
              <Sliders className="w-3.5 h-3.5 animate-pulse" />
              <span className="hidden sm:inline">Admin Hub</span>
            </button>

            {/* Global Mute/Unmute audio button controller */}
            <button
              onClick={() => setIsMuted(!isMuted)}
              className={`p-2 rounded-lg border cursor-pointer select-none transition-all duration-150 ${
                isMuted 
                  ? 'bg-rose-500/10 border-rose-500/30 text-rose-400' 
                  : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
              }`}
              title={isMuted ? "Unmute system ambient/vocal sounds" : "Mute all sound loops"}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            {/* Multi-lingual Language Selector */}
            <div className="flex items-center gap-1 bg-slate-950 border border-slate-800/85 px-2 py-1 rounded-lg text-xs">
              <Globe className="w-3.5 h-3.5 text-slate-500" />
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value as any)}
                className="bg-transparent text-slate-300 font-mono text-xs focus:outline-none focus:ring-0 cursor-pointer"
                title="Change system locality language"
              >
                <option value="en" className="bg-slate-900 text-slate-100">EN (English)</option>
                <option value="es" className="bg-slate-900 text-slate-100">ES (Español)</option>
                <option value="fr" className="bg-slate-900 text-slate-100">FR (Français)</option>
              </select>
            </div>

            {/* Accessibility optimization triggers */}
            <div className="relative">
              <button
                onClick={() => setShowA11yMenu(!showA11yMenu)}
                className={`p-2 rounded-lg border cursor-pointer transition ${
                  showA11yMenu 
                    ? 'bg-emerald-600 border-emerald-500 text-white' 
                    : 'bg-slate-950 border-slate-800 hover:border-slate-705 text-slate-400'
                }`}
                title="Accessibility WCAG Configuration Menu"
              >
                <Eye className="w-4 h-4" />
              </button>

              <AnimatePresence>
                {showA11yMenu && (
                  <motion.div
                    initial={{ y: 8, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 8, opacity: 0 }}
                    className="absolute right-0 mt-2.5 w-60 bg-slate-900 border border-slate-800 p-3.5 rounded-xl shadow-2xl text-xs space-y-3.5 text-left text-slate-200"
                  >
                    <span className="block font-mono font-bold text-amber-500 tracking-wider uppercase border-b border-slate-800 pb-1.5">
                      WCAG 2.1 CONTROLS
                    </span>

                    {/* Checkbox high contrast */}
                    <div className="flex justify-between items-center text-[11px] font-sans">
                      <span>Enable High Contrast Colors</span>
                      <input
                        type="checkbox"
                        checked={highContrast}
                        onChange={() => setHighContrast(!highContrast)}
                        className="w-3.5 h-3.5 border-slate-800 bg-slate-950 text-emerald-500 focus:ring-0 cursor-pointer"
                      />
                    </div>

                    {/* Text Size Multi-state toggler */}
                    <div className="space-y-1.5">
                      <span className="block text-[10px] uppercase font-mono text-slate-500">Font Scale Booster</span>
                      <div className="grid grid-cols-3 gap-1 text-center font-mono text-[9px] font-extrabold pb-1">
                        <button
                          onClick={() => setTextScalar('normal')}
                          className={`p-1 rounded cursor-pointer border ${textScalar === 'normal' ? 'bg-emerald-600 border-emerald-400 text-white' : 'bg-slate-950 border-slate-800'}`}
                        >
                          100%
                        </button>
                        <button
                          onClick={() => setTextScalar('large')}
                          className={`p-1 rounded cursor-pointer border ${textScalar === 'large' ? 'bg-emerald-600 border-emerald-400 text-white' : 'bg-slate-950 border-slate-800'}`}
                        >
                          120%
                        </button>
                        <button
                          onClick={() => setTextScalar('extra')}
                          className={`p-1 rounded cursor-pointer border ${textScalar === 'extra' ? 'bg-emerald-600 border-emerald-400 text-white' : 'bg-slate-950 border-slate-800'}`}
                        >
                          140%
                        </button>
                      </div>
                    </div>

                    <div className="bg-slate-950/80 p-2 rounded text-[10px] text-slate-400 leading-normal font-mono flex items-start gap-1">
                      <Info className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Alt text labels and semantic landmarks are compiled automatically.</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>        {/* Mobile Navigation bar (horizontal scroll sub-header menu) */}
        <div className="lg:hidden w-full overflow-x-auto border-t border-slate-850 py-2.5 px-4 flex gap-2 font-mono text-xs text-nowrap scrollbar-none items-center select-none">
          <button
            onClick={() => setActiveView('home')}
            className={`px-3 py-1.5 rounded-lg transition-all duration-150 cursor-pointer ${
              activeView === 'home' 
                ? 'text-emerald-450 bg-slate-800 font-bold border border-slate-700/50' 
                : 'text-slate-400'
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveView('schedule')}
            className={`px-3 py-1.5 rounded-lg transition-all duration-150 cursor-pointer ${
              activeView === 'schedule' 
                ? 'text-emerald-450 bg-slate-800 font-bold border border-slate-700/50' 
                : 'text-slate-400'
            }`}
          >
            Schedule
          </button>
          <button
            onClick={() => setActiveView('matches')}
            className={`px-3 py-1.5 rounded-lg transition-all duration-150 cursor-pointer ${
              activeView === 'matches' 
                ? 'text-emerald-450 bg-slate-800 font-bold border border-slate-700/50' 
                : 'text-slate-400'
            }`}
          >
            Match Center
          </button>
          <button
            onClick={() => setActiveView('teams')}
            className={`px-3 py-1.5 rounded-lg transition-all duration-150 cursor-pointer ${
              activeView === 'teams' 
                ? 'text-emerald-450 bg-slate-800 font-bold border border-slate-700/50' 
                : 'text-slate-400'
            }`}
          >
            Squads
          </button>
          <button
            onClick={() => setActiveView('tickets')}
            className={`px-3 py-1.5 rounded-lg transition-all duration-150 cursor-pointer ${
              activeView === 'tickets' 
                ? 'text-emerald-450 bg-slate-800 font-bold border border-slate-700/50' 
                : 'text-slate-400'
            }`}
          >
            Tickets
          </button>
          <button
            onClick={() => setActiveView('awards')}
            className={`px-3 py-1.5 rounded-lg transition-all duration-150 cursor-pointer ${
              activeView === 'awards' 
                ? 'text-amber-400 bg-slate-800 font-bold border border-slate-700/50' 
                : 'text-slate-400'
            }`}
          >
            Prizes
          </button>
          <button
            onClick={() => setActiveView('fan-hub')}
            className={`px-3 py-1.5 rounded-lg transition-all duration-150 cursor-pointer ${
              activeView === 'fan-hub' 
                ? 'text-emerald-450 bg-slate-800 font-bold border border-slate-700/50' 
                : 'text-slate-400'
            }`}
          >
            Fan Hub
          </button>
          <button
            onClick={() => setActiveView('shop')}
            className={`px-3 py-1.5 rounded-lg transition-all duration-150 cursor-pointer ${
              activeView === 'shop' 
                ? 'text-emerald-450 bg-slate-800 font-bold border border-slate-700/50' 
                : 'text-slate-400'
            }`}
          >
            Merch Store
          </button>
          <button
            onClick={() => setActiveView('admin')}
            className={`px-3 py-1.5 rounded-lg transition-all duration-150 cursor-pointer flex items-center gap-1.5 ${
              activeView === 'admin' 
                ? 'text-red-400 bg-red-500/10 border border-red-500/20 font-bold' 
                : 'text-red-450 hover:text-red-400'
            }`}
          >
            <Sliders className="w-3 h-3 text-red-500 animate-pulse" />
            <span>Admin Panel</span>
          </button>
        </div>

      </header>

      {/* ARIA SEMANTIC SCREEN READER COMPANION PANEL (Exquisite Accessible element!) */}
      <div className="sr-only">
        This is an accessible World Cup 2026 development portal. Active language setting is English. Navigation links can be navigated via keyboard tabs. Select high contrast mode to help visually-impaired readers.
      </div>

      {/* MAIN VIEWPORT DISPLAY SECTION */}
      <main className="flex-1" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeView}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            {activeView === 'home' && (
              <HomeHero
                translations={TRANSLATIONS}
                lang={lang}
                onNavigate={setActiveView}
                matches={matches}
                onSelectMatch={handleSelectMatch}
              />
            )}

            {activeView === 'schedule' && (
              <ScheduleView
                translations={TRANSLATIONS}
                lang={lang}
                matches={matches}
                onNavigate={setActiveView}
                onSelectMatch={(match) => {
                  handleSelectMatch(match);
                  setActiveView('matches');
                }}
              />
            )}

            {activeView === 'matches' && (
              <MatchCenter 
                translations={TRANSLATIONS}
                lang={lang}
                selectedMatch={selectedMatch}
                onUpdateScore={handleUpdateScore}
                langText={TRANSLATIONS[lang]}
                isMuted={isMuted}
                setIsMuted={setIsMuted}
              />
            )}

            {activeView === 'tickets' && (
              <TicketHub
                translations={TRANSLATIONS}
                lang={lang}
                userEmail={userEmail}
              />
            )}

            {activeView === 'awards' && (
              <AwardsPrizeMoney />
            )}

            {activeView === 'shop' && (
              <ShopCatalog />
            )}

            {activeView === 'teams' && (
              <TeamsView
                translations={TRANSLATIONS}
                lang={lang}
                onFavoriteToggle={handleFavoriteToggle}
                favorites={favorites}
                matches={matches}
              />
            )}

            {activeView === 'fan-hub' && (
              <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 space-y-6">
                <div className="flex border-b border-slate-805 pb-3 justify-between items-center flex-wrap gap-4">
                  <div>
                    <h2 className="text-2xl font-extrabold tracking-tight">Fan Hub & News Feed</h2>
                    <p className="text-xs text-slate-400 font-mono">Catch the latest official press releases and join the real-time worldwide fan conversation.</p>
                  </div>
                  {/* Selectors */}
                  <div className="flex gap-1 p-1 bg-slate-900 border border-slate-800 rounded-xl text-xs font-mono">
                    <button
                      onClick={() => setFanHubTab('news')}
                      className={`px-3 py-1.5 rounded-lg border transition cursor-pointer select-none ${
                        fanHubTab === 'news' 
                          ? 'bg-blue-600/15 border-blue-500/30 text-blue-400 font-bold' 
                          : 'border-transparent text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      📰 LATEST NEWS
                    </button>
                    <button
                      onClick={() => setFanHubTab('chat')}
                      className={`px-3 py-1.5 rounded-lg border transition cursor-pointer select-none ${
                        fanHubTab === 'chat' 
                          ? 'bg-amber-500/15 border-amber-500/35 text-amber-400 font-bold' 
                          : 'border-transparent text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      💬 CHATROOM FORUM
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {fanHubTab === 'news' ? (
                    <motion.div
                      key="news-tab"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <NewsBlog favorites={favorites} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="chat-tab"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <CommunityHub />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {activeView === 'admin' && (
              <AdminPanel
                matches={matches}
                onUpdateScore={handleUpdateScore}
                onAddMatchEvent={handleAddMatchEvent}
                onUpdateMatchStatus={handleUpdateMatchStatus}
                isMuted={isMuted}
                setIsMuted={setIsMuted}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* STANDALONE POLISHED FOOTER */}
      <footer className={`border-t py-8 text-xs font-mono ${
        highContrast ? 'bg-black border-white/60 text-white' : 'bg-slate-950 border-slate-900 text-slate-500'
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-start text-left">
          
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <OptimizedImage
                src={fifa2026Logo}
                alt="FIFA World Cup 2026 Logo"
                className="w-6 h-9 object-contain"
                width={24}
                height={36}
              />
              <span className="block font-black text-slate-350 select-none">FIFA WORLD CUP 2026 • PORTAL</span>
            </div>
            <p className="font-sans leading-relaxed tracking-normal">
              A responsive co-hosts sports simulation site demonstrating active client caching pipelines, automated comment moderators, and dynamic 3D-assisted ticketing matrix options.
            </p>
          </div>

          <div className="space-y-1.5 font-bold uppercase text-[11px]">
            <span className="block text-slate-400 select-none mb-1">Architecture stack specifications</span>
            <span className="block">📊 Prometheus metric scrapes: <span className="text-emerald-400 font-extrabold">Active</span></span>
            <span className="block">📡 HLS Video Overlay Sync: <span className="text-emerald-400 font-extrabold">Healthy</span></span>
            <span className="block">👤 User account sync: <span className="text-[#f59e0b] font-normal">{userEmail}</span></span>
          </div>

          <div className="space-y-1.5 font-bold uppercase text-[11px] md:text-right">
            <span className="block text-slate-400 select-none mb-1">Compliance & validation</span>
            <span className="block">🔒 DRM Licensing: Widevine / PlayReady</span>
            <span className="block">✓ Accessibility targets: WCAG 2.1 AA</span>
            <span className="block text-slate-65s font-sans text-[10px] transform hover:scale-[1.01] transition-transform lowercase font-light">
              Crafted for peak global concurrency.
            </span>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 mt-6 pt-5 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center text-[10px] text-slate-600">
          <span>© 2026 Sports Engineering Group. All rights reserved.</span>
          <div className="flex gap-4 mt-2 md:mt-0">
            <span className="hover:text-slate-400 cursor-pointer">Broadcasting Rights</span>
            <span className="hover:text-slate-400 cursor-pointer">GDPR Privacy Setting</span>
            <span className="hover:text-slate-400 cursor-pointer">Sitemap indexes</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
