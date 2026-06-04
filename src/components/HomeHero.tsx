/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Calendar, Volume2, VolumeX, Shield, Play, ArrowRight, Zap, Users, Sparkles } from 'lucide-react';
import { Match, Team } from '../types';
import OptimizedImage from './OptimizedImage';
import worldCupGlory from '../assets/images/world_cup_glory_1780398492190.png';
import matchBracketFixture from '../assets/images/match_bracket_fixture_1780398512535.png';
import passionateCrowd from '../assets/images/passionate_crowd_1780398534384.png';
import fifa2026Logo from '../assets/images/fifa_2026_logo_1780499607648.png';

interface HomeHeroProps {
  translations: any;
  lang: string;
  onNavigate: (view: string) => void;
  matches: Match[];
  onSelectMatch: (match: Match) => void;
}

export default function HomeHero({ translations, lang, onNavigate, matches, onSelectMatch }: HomeHeroProps) {
  const calculateTimeLeft = () => {
    const targetDate = new Date('2026-06-11T17:00:00Z').getTime();
    const now = Date.now();
    const difference = targetDate - now;

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    return { days, hours, minutes, seconds };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);
  const [tickerIndex, setTickerIndex] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const [brandSlideIndex, setBrandSlideIndex] = useState(0);

  const brandSlides = [
    {
      id: 'weare26',
      tag: 'WE ARE 26 MOTTO',
      title: 'Unifying Global Diversities',
      description: 'The iconic motto WE ARE 26 defines our collective goal. Connecting 16 distinct host cities, three languages, and millions of fans into a singular festive sports community.'
    },
    {
      id: 'tri_nation',
      tag: 'CO-HOST UNION',
      title: 'United States, Mexico & Canada Harmony',
      description: 'Superimposing the golden trophy upon co-hosts gradients represents seamless borders and a historic co-operation to deliver the largest tournament ever.'
    },
    {
      id: 'sustainability',
      tag: 'ECO LOGISTICS',
      title: 'Carbon-Neutral Venue Matrices',
      description: 'All 16 stadium grids are synchronized with fully electric public mass-transit systems, waste-reduction portals, and localized ecological community footprints.'
    }
  ];

  // High-fidelity image assets generated directly matching the user's input images
  const slides = [
    {
      id: 'victory',
      image: worldCupGlory,
      tagline: 'CELEBRATING ULTIMATE TRIUMPH',
      title: 'The Peak of Football Achievement',
      description: 'Witness history as the world’s elite managers and teams battle for the ultimate prize—the legendary FIFA World Cup Golden Trophy.',
      badgeColor: 'border-amber-500/30 text-[#f59e0b] bg-amber-500/10'
    },
    {
      id: 'bracket',
      image: matchBracketFixture,
      tagline: '104 MATCHES ACROSS NORTH AMERICA',
      title: 'The Largest Tournament in History',
      description: 'Explore the complete scheduling matrix as 48 qualified countries go head-to-head in 12 group pools, mapping a tournament path of legendary scales.',
      badgeColor: 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10'
    },
    {
      id: 'spectators',
      image: passionateCrowd,
      tagline: 'UNRIVALED SPECTATOR PASSION',
      title: 'Feel the Pulse of Millions',
      description: 'Join the roaring supporters across 16 world-class host venues in the United States, Canada, and Mexico. Experience the unmatched stadium atmosphere live.',
      badgeColor: 'border-sky-500/30 text-sky-400 bg-sky-500/10'
    },
    {
      id: 'official-logo',
      image: fifa2026Logo,
      tagline: 'OFFICIAL TOURNAMENT BRANDING',
      title: 'Iconic 2026 Emblem Revealed',
      description: 'Superimposing the glorious golden World Cup trophies over the bold, modern host year architecture, this official emblem unites three co-host nations.',
      badgeColor: 'border-amber-400/30 text-amber-300 bg-amber-400/10'
    }
  ];

  // Real-time ticker items
  const tickers = [
    '🔥 BREAKING: Estadio Azteca completely ready for historic 2026 World Cup opening match on June 11!',
    '⚽ Pochettino confirms USMNT training squad reports positive high-intensity benchmarks',
    '🎫 Ticket sales surpass 2.4 million tier requests globally; VIP seatmaps open',
    '📡 Streaming infrastructure deployed across 34 global CDN region edges for 4K zero-buffer parity',
    '🌟 Neymar Jr. targets legendary physical comeback for Brazil’s campaign matchups'
  ];

  // Kickoff Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // News Ticker rotational interval
  useEffect(() => {
    const newsRotator = setInterval(() => {
      setTickerIndex(prev => (prev + 1) % tickers.length);
    }, 5000);
    return () => clearInterval(newsRotator);
  }, []);

  // Auto-rotating Hero Carousel interval (every 7 seconds)
  useEffect(() => {
    const carouselTimer = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(carouselTimer);
  }, []);

  // Auto-rotating brand carousel interval (every 6 seconds)
  useEffect(() => {
    const brandTimer = setInterval(() => {
      setBrandSlideIndex(prev => (prev + 1) % brandSlides.length);
    }, 6000);
    return () => clearInterval(brandTimer);
  }, []);

  return (
    <div className="relative text-white overflow-hidden bg-radial from-slate-900 via-slate-950 to-black py-4">
      {/* Absolute Ambient Background Lights */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-12 left-1/4 w-80 h-80 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Global Live Ticker Marquee */}
      <div className="bg-slate-950 border-y border-slate-800/80 w-full overflow-hidden mb-6 flex items-center">
        <div className="bg-emerald-600 px-4 py-1.5 font-mono text-xs font-bold tracking-widest flex items-center gap-1.5 shrink-0 uppercase select-none animate-pulse">
          <Zap className="w-3.5 h-3.5 fill-white" /> TICKER
        </div>
        <div className="py-1 px-4 w-full h-8 relative flex items-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={tickerIndex}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="text-slate-200 text-xs md:text-sm font-sans font-medium whitespace-nowrap"
            >
              {tickers[tickerIndex]}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Main Carousel Hero Board with cinematic background - shadowless and high image fidelity */}
        <div className="relative w-full h-auto min-h-[520px] rounded-3xl border border-slate-800 bg-slate-950 overflow-hidden flex items-stretch">
          
          {/* Animated Carousel Dynamic Image Background */}
          <div className="absolute inset-0 z-0 select-none pointer-events-none">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full"
              >
                <OptimizedImage
                  src={slides[activeSlide].image}
                  alt={slides[activeSlide].title}
                  className="w-full h-full object-cover object-center brightness-[0.58] filter saturate-[1.15] contrast-[1.02]"
                  loading="eager"
                />
                {/* Soft, dynamic linear-gradient overlay responsive to the left-side text area, guaranteeing 100% WCAG AA/AAA-compliancy */}
                <div className="absolute inset-y-0 left-0 w-full lg:w-3/5 bg-gradient-to-r from-slate-950 via-slate-950/95 via-slate-950/80 via-slate-950/40 via-slate-950/5 to-transparent z-10 select-none" />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Shared 2-Column layout overlaying the background */}
          <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 items-center justify-between p-6 md:p-12 gap-8">
            
            {/* Left Column: Responsive Animated Text Contents matching active slide */}
            <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 15 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-4"
                >
                  <div className={`inline-flex items-center gap-2 px-3 py-1 border rounded-full ${slides[activeSlide].badgeColor}`}>
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest leading-none">
                      {slides[activeSlide].tagline}
                    </span>
                  </div>

                  <h1 id="hero-heading" className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-white font-sans">
                    {slides[activeSlide].title}
                    <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-amber-300 to-amber-500">
                      FIFA WORLD CUP 2026
                    </span>
                  </h1>

                  <p className="text-slate-200 text-xs md:text-sm md:max-w-xl font-normal leading-relaxed">
                    {slides[activeSlide].description}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Core Navigation Buttons - Persistent over all slides */}
              <div className="flex flex-wrap gap-3.5 pt-2">
                <button
                  id="hero-tickets-btn"
                  onClick={() => onNavigate('tickets')}
                  className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-mono font-semibold text-xs rounded-lg shadow-lg hover:shadow-emerald-500/20 transform hover:-translate-y-0.5 transition duration-200 cursor-pointer flex items-center gap-2"
                >
                  <Award className="w-4 h-4 text-white animate-pulse" />
                  {translations[lang].buyTickets}
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>
                
                <button
                  id="hero-matches-btn"
                  onClick={() => onNavigate('matches')}
                  className="px-6 py-3 bg-slate-900/95 border border-slate-700/80 hover:bg-slate-800 hover:border-slate-500 text-slate-200 font-mono font-medium text-xs rounded-lg transition duration-200 cursor-pointer flex items-center gap-2"
                >
                  <Play className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />
                  {translations[lang].liveStream}
                </button>
              </div>

              {/* Manual navigation indicators at the bottom left */}
              <div className="flex items-center gap-2.5 pt-4">
                {slides.map((slide, sIdx) => (
                  <button
                    key={slide.id}
                    onClick={() => setActiveSlide(sIdx)}
                    className="group flex flex-col items-start gap-1 focus:outline-none"
                    aria-label={`Go to slide ${sIdx + 1}`}
                  >
                    <div className="flex items-center gap-1.5">
                      <div className={`h-1.5 rounded-full transition-all duration-300 ${
                        activeSlide === sIdx ? 'w-8 bg-emerald-400' : 'w-2 bg-slate-700 hover:bg-slate-400'
                      }`} />
                      <span className={`text-[10px] font-mono font-bold select-none leading-none ${
                        activeSlide === sIdx ? 'text-emerald-400' : 'text-slate-500 group-hover:text-slate-350'
                      }`}>
                        0{sIdx + 1}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

            </div>

            {/* Right Column: PERSISTENT live kickoff countdown card (visible on all slides) */}
            <div className="lg:col-span-5 w-full flex flex-col items-stretch space-y-4">
              <div className="bg-slate-950/90 backdrop-blur-md border border-slate-800/90 p-5 rounded-2xl shadow-xl space-y-4 relative overflow-hidden">
                {/* Embedded dynamic decorative spotlights */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />

                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-emerald-400 animate-pulse" />
                    <span className="text-xs font-mono font-bold tracking-widest text-[#f59e0b] uppercase">
                      {translations[lang].countdownFlag}
                    </span>
                  </div>
                  <div className="bg-amber-500/10 text-[#f59e0b] px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider">
                    PENDING
                  </div>
                </div>
                
                <div className="grid grid-cols-4 gap-2 text-center text-white">
                  <div className="bg-slate-900/90 p-2.5 rounded-xl border border-slate-850 shadow-inner">
                    <span className="block text-2xl font-mono font-extrabold text-[#f59e0b]">
                      {String(timeLeft.days).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block mt-1">
                      {translations[lang].days}
                    </span>
                  </div>
                  <div className="bg-slate-900/90 p-2.5 rounded-xl border border-slate-850 shadow-inner">
                    <span className="block text-2xl font-mono font-extrabold text-white">
                      {String(timeLeft.hours).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block mt-1">
                      {translations[lang].hours}
                    </span>
                  </div>
                  <div className="bg-slate-900/90 p-2.5 rounded-xl border border-slate-850 shadow-inner">
                    <span className="block text-2xl font-mono font-extrabold text-white">
                      {String(timeLeft.minutes).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block mt-1">
                      {translations[lang].minutes}
                    </span>
                  </div>
                  <div className="bg-slate-900/90 p-2.5 rounded-xl border border-slate-850 shadow-inner">
                    <span className="block text-2xl font-mono font-extrabold text-emerald-400">
                      {String(timeLeft.seconds).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block mt-1">
                      {translations[lang].seconds}
                    </span>
                  </div>
                </div>

                <div className="text-[10px] font-mono text-slate-400 bg-slate-900/60 p-2 rounded-lg border border-slate-850/60 text-center">
                  📅 Kickoff Target: <span className="text-slate-200">June 11, 2026 • 17:00:00 UTC</span>
                </div>
              </div>

              {/* Informative bracket summary layout badge */}
              <div className="bg-slate-900/40 border border-slate-800/80 p-3.5 rounded-xl flex items-center justify-between text-left">
                <div className="space-y-0.5">
                  <span className="block text-[8px] font-mono tracking-widest text-[#f59e0b] uppercase">TOURNAMENT FORMAT</span>
                  <span className="block text-xs text-slate-200 font-semibold">104 Matches total, 48 Teams</span>
                </div>
                <div className="text-[10px] text-slate-500 font-mono text-right bg-slate-950 px-2.5 py-1 rounded border border-slate-800">
                  Groups A to L
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Featured Quick Upcoming / Live Matches Ribbon */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-12 mb-4">
        <div className="flex border-b border-slate-800 pb-2 mb-4 items-center justify-between">
          <h3 id="upcoming-matches-header" className="text-xs font-mono font-semibold text-slate-400 tracking-widest uppercase flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-emerald-500" /> Matches in Stage Rotation
          </h3>
          <button 
            onClick={() => onNavigate('matches')} 
            className="text-xs font-mono text-emerald-400 hover:text-emerald-300 flex items-center gap-1 cursor-pointer"
          >
            See All Match Rooms <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {matches.slice(0, 3).map(match => (
            <div
              key={match.id}
              onClick={() => {
                onSelectMatch(match);
                onNavigate('matches');
              }}
              className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950/80 border border-slate-800/95 hover:border-emerald-500/40 p-4 rounded-xl cursor-pointer transition group duration-200 shadow-md relative"
            >
              {match.status === 'live' && (
                <div className="absolute top-3 right-3 bg-emerald-500/10 text-emerald-400 text-[9px] font-mono px-2 py-0.5 rounded border border-emerald-500/30 flex items-center gap-1 animate-pulse">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> LIVE • {match.minute}'
                </div>
              )}
              {match.status === 'completed' && (
                <div className="absolute top-3 right-3 text-slate-500 text-[9px] font-mono uppercase bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                  Completed
                </div>
              )}
              {match.status === 'scheduled' && (
                <div className="absolute top-3 right-3 text-amber-500 text-[9px] font-mono uppercase bg-amber-500/5 px-2 py-0.5 rounded border border-amber-500/20">
                  Scheduled
                </div>
              )}

              <span className="block text-[8px] font-mono tracking-widest text-slate-500 uppercase mb-2">
                {match.stage} • {match.group}
              </span>

              <div className="flex items-center justify-between mt-1 mb-2">
                {/* Home */}
                <div className="flex items-center gap-1.5">
                  <span className="text-xl" role="img" aria-label={match.homeTeam.name}>{match.homeTeam.flag}</span>
                  <span className="text-sm font-semibold font-sans text-slate-200 group-hover:text-emerald-400 transition-colors">
                    {match.homeTeam.code}
                  </span>
                </div>

                {/* Score or VS */}
                <div className="px-3 py-1 rounded bg-slate-950 border border-slate-800/80 text-center">
                  <span className="text-xs font-mono font-bold font-sans text-slate-200">
                    {match.status !== 'scheduled' ? `${match.homeScore} - ${match.awayScore}` : 'VS'}
                  </span>
                </div>

                {/* Away */}
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-semibold font-sans text-slate-200 group-hover:text-emerald-400 transition-colors">
                    {match.awayTeam.code}
                  </span>
                  <span className="text-xl" role="img" aria-label={match.awayTeam.name}>{match.awayTeam.flag}</span>
                </div>
              </div>

              <div className="text-[10px] font-mono text-slate-400 border-t border-slate-800/50 pt-2 flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <span>📍 {match.city}</span>
                  <span className="text-[9px] text-[#f59e0b]">Enter Center →</span>
                </div>
                <div className="text-[9px] text-slate-400 font-sans font-medium flex items-center gap-1">
                  <span>📅 {new Date(match.dateTime).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })} at {new Date(match.dateTime).toISOString().substring(11, 16)} UTC</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2026 Brand Design & Identity Showcase Carousel */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-12 mb-6">
        <div className="border-b border-slate-800 pb-2.5 mb-6 text-left">
          <h3 className="text-xs font-mono font-semibold text-slate-400 tracking-widest uppercase flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" /> Official 2026 Brand Identity Showcase
          </h3>
          <p className="text-[10px] text-slate-400 mt-1 font-mono">Exploring structural design overlays, multi-nation guidelines, and the core ecosystem pillars of WE ARE 26.</p>
        </div>

        <div className="relative bg-slate-900/30 border border-slate-800/80 rounded-3xl p-6 md:p-8 overflow-hidden z-20">
          {/* Background Ambient Spotlights conforming to the slide accent */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-indigo-500/10 to-transparent rounded-full blur-[80px] pointer-events-none" />
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
            {/* Image display Left */}
            <div className="md:col-span-4 flex justify-center items-center">
              <div className="relative p-6 bg-slate-950/90 rounded-2xl border border-slate-800 w-full max-w-[260px] flex items-center justify-center shrink-0 shadow-lg overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent z-10 pointer-events-none" />
                <motion.div
                  key={brandSlideIndex}
                  initial={{ scale: 0.9, opacity: 0, rotate: -4 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  transition={{ duration: 0.45 }}
                >
                  <OptimizedImage
                    src={fifa2026Logo}
                    alt="FIFA Brand Logo"
                    className="w-32 h-32 object-contain drop-shadow-[0_0_20px_rgba(251,191,36,0.2)] group-hover:scale-105 transition-transform duration-300"
                    width={128}
                    height={128}
                    loading="lazy"
                  />
                </motion.div>
              </div>
            </div>

            {/* Overlaid Texts / Details Column */}
            <div className="md:col-span-8 flex flex-col items-start text-left space-y-4">
              <div className="min-h-[140px] flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={brandSlideIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.35 }}
                    className="space-y-3"
                  >
                    <span className="inline-block text-[9px] font-mono font-bold tracking-widest text-[#f0a613] bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 rounded-md uppercase leading-none">
                      {brandSlides[brandSlideIndex].tag}
                    </span>
                    
                    <h4 className="text-lg md:text-xl font-black text-white tracking-tight font-sans">
                      {brandSlides[brandSlideIndex].title}
                    </h4>

                    <p className="text-slate-350 text-xs md:text-sm leading-relaxed font-sans max-w-2xl">
                      {brandSlides[brandSlideIndex].description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Slider Dots Switchers */}
              <div className="flex items-center gap-2 pt-2">
                {brandSlides.map((_, bsIdx) => (
                  <button
                    key={bsIdx}
                    onClick={() => setBrandSlideIndex(bsIdx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      brandSlideIndex === bsIdx ? 'w-8 bg-amber-400' : 'w-2 bg-slate-700 hover:bg-slate-500'
                    }`}
                    aria-label={`Go to brand slide ${bsIdx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
