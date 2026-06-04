/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, Award, DollarSign, Wallet, ShieldCheck, Compass, 
  HelpCircle, Sparkles, TrendingUp, ChevronRight, Calculator, Globe,
  Calendar
} from 'lucide-react';
import { TEAMS } from '../data/worldCupData';

// Format currency helper
const formatMillions = (val: number) => {
  return `$${val}M`;
};

const formatFullCurrency = (val: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(val * 1000000);
};

interface PrizeTier {
  place: string;
  count: number;
  perTeam: number;
  total: number;
  description: string;
}

export default function AwardsPrizeMoney() {
  const [selectedCalcTeam, setSelectedCalcTeam] = useState<string>('usa');
  const [projectedFinish, setProjectedFinish] = useState<number>(50); // represents ending award amount
  const [activeAwardTab, setActiveAwardTab] = useState<'all' | 'tsg' | 'fan' | 'history'>('all');

  // Official performance-based tiers from FIFA 2026 allocation
  const prizeTiers: PrizeTier[] = [
    { place: 'Champions', count: 1, perTeam: 50, total: 50, description: 'Golden medalists and ultimate FIFA World Cup Trophy lifters' },
    { place: 'Runners-up', count: 1, perTeam: 33, total: 33, description: 'Silver medalists' },
    { place: 'Third place', count: 1, perTeam: 29, total: 29, description: 'Bronze medalists' },
    { place: 'Fourth place', count: 1, perTeam: 27, total: 27, description: 'Semi-finalists playoff contestants' },
    { place: '5th–8th place (quarter-finals)', count: 4, perTeam: 19, total: 76, description: 'Quarter-finalists exit' },
    { place: '9th–16th place (round of 16)', count: 8, perTeam: 15, total: 120, description: 'Round of 16 knockout' },
    { place: '17th–32nd place (round of 32)', count: 16, perTeam: 11, total: 176, description: 'Round of 32 historical addition' },
    { place: '33rd–48th place (group stage)', count: 16, perTeam: 9, total: 144, description: 'Group stage participants' }
  ];

  // Specific prestigious post-tournament, match-specific and historic awards
  const tournamentAwards = [
    {
      id: 'golden_ball',
      name: 'adidas Golden Ball',
      category: 'Best Player',
      firstAwarded: '1982',
      officialName: 'FIFA Technical Study Group Award',
      formerNames: '',
      accent: 'from-amber-400 to-amber-600',
      description: 'Awarded to the best player of the tournament final, decided by the technical study group.',
      type: 'tsg'
    },
    {
      id: 'golden_boot',
      name: 'adidas Golden Boot',
      category: 'Top Goalscorer',
      firstAwarded: '1982',
      officialName: 'FIFA Technical Study Group Award',
      formerNames: 'adidas Golden Shoe (1982 to 2006)',
      accent: 'from-yellow-500 to-amber-700',
      description: 'Presented to the top scorer of the tournament. Assist counts act as the primary tiebreaker in case of equal scores.',
      type: 'tsg'
    },
    {
      id: 'golden_glove',
      name: 'adidas Golden Glove',
      category: 'Best Goalkeeper',
      firstAwarded: '1994',
      officialName: 'FIFA Technical Study Group Award',
      formerNames: 'Lev Yashin Award (1994 to 2006)',
      accent: 'from-sky-400 to-indigo-600',
      description: 'Awarded to the outstanding goalkeeper of the campaign, celebrating penalty shields and clean sheets.',
      type: 'tsg'
    },
    {
      id: 'young_player',
      name: 'FIFA Young Player Award',
      category: 'Under-21 Vanguard',
      firstAwarded: '2006',
      officialName: 'FIFA Technical Study Group Award',
      formerNames: 'Best Young Player Award (2006 to 2010)',
      accent: 'from-emerald-400 to-teal-650',
      description: 'Honours the outstanding young breakout player under 21 years of age at the start of the calendar year.',
      type: 'tsg'
    },
    {
      id: 'fair_play',
      name: 'FIFA Fair Play Trophy',
      category: 'Sportsmanship Honour',
      firstAwarded: '1970',
      officialName: 'FIFA Technical Study Group Award',
      formerNames: '',
      accent: 'from-pink-400 to-rose-600',
      description: 'Awarded to the team advancing past the group stage with the most exemplary discipline and fair play record.',
      type: 'tsg'
    },
    {
      id: 'player_match',
      name: 'Budweiser Player of the Match',
      category: 'Match MVP',
      firstAwarded: '2002',
      officialName: 'Fan-Voted Game Award',
      formerNames: 'Man of the Match (2002 to 2018)',
      accent: 'from-red-400 to-rose-600',
      description: 'Voted on by fans during each specific match of the tournament for outstanding single-game performance.',
      type: 'fan'
    },
    {
      id: 'goal_tourney',
      name: 'Hyundai Goal of the Tournament',
      category: 'Best Goal strike',
      firstAwarded: '2006',
      officialName: 'Fan-Voted Post-Tournament Award',
      formerNames: '',
      accent: 'from-cyan-400 to-indigo-600',
      description: 'Recognises the fans’ favorite single goal scored during the final tournament by a web vote.',
      type: 'fan'
    },
    {
      id: 'most_entertaining',
      name: 'Most Entertaining Team',
      category: 'Public Voted Spectacle',
      firstAwarded: '1994',
      officialName: 'Fan Poll Award',
      formerNames: '',
      accent: 'from-violet-400 to-fuchsia-600',
      description: 'Awarded to the squad that entertained the public the most, decided by a global fan poll.',
      type: 'fan'
    },
    {
      id: 'all_star',
      name: 'All-Star Team',
      category: 'Legacy Team Choice',
      firstAwarded: '1994 (Concluded 2006)',
      officialName: 'FIFA Technical Study Group Best XI',
      formerNames: '',
      accent: 'from-slate-400 to-slate-600',
      description: 'Comprised the top players of the tournament selected by the Technical Study Group. Beyond 2010, Dream Teams are unofficial.',
      type: 'history'
    }
  ];

  const activeTeamObj = TEAMS.find(t => t.id === selectedCalcTeam) || TEAMS[0];

  // Calculated values list
  const basePrep = 2.5; // $2.5 million
  const baseQual = 10.0; // $10.0 million
  const performancePrize = projectedFinish;
  const totalEarnings = basePrep + baseQual + performancePrize;

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-12">
      
      {/* HEADER SECTION WITH HERO PROPORTIONS */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-linear-to-b from-slate-900 to-slate-950 p-6 md:p-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-500/30 text-amber-400 bg-amber-500/10 text-[10px] font-mono font-bold uppercase tracking-wider">
            <Trophy className="w-3.5 h-3.5" /> OFFICIAL DATA SHEET
          </div>
          
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Awards & <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-350 to-orange-400">Prize Money Matrix</span>
          </h1>
          
          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            In April 2026, FIFA officially confirmed the financial pools for all 48 participating nations in the historic 23rd tournament edition. 
            The total distribution will hit <strong className="text-emerald-400 text-lg md:text-xl block md:inline font-mono font-black">$871,000,000</strong>—representing an astronomical <strong className="text-amber-300 font-bold">$431 million boost</strong> compared to the previous edition!
          </p>
        </div>

        {/* Global base facts cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-slate-800/80">
          <div className="bg-slate-950/80 border border-slate-800/60 p-4 rounded-xl">
            <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider">Total Prize Pool</span>
            <span className="block text-2xl font-mono font-extrabold text-[#f59e0b] mt-1">$871.0 Million</span>
            <span className="block text-[10px] text-slate-400 mt-1">Inclusive of performance, qualification & prep fees</span>
          </div>
          <div className="bg-slate-950/80 border border-slate-800/60 p-4 rounded-xl">
            <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider">National Base Guarantee</span>
            <span className="block text-2xl font-mono font-extrabold text-white mt-1">$12.5 Million</span>
            <span className="block text-[10px] text-slate-400 mt-1">Guaranteed minimum per team before kickoff</span>
          </div>
          <div className="bg-slate-950/80 border border-slate-800/60 p-4 rounded-xl">
            <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider">Performance-Based Draw</span>
            <span className="block text-2xl font-mono font-extrabold text-emerald-400 mt-1">$655.0 Million</span>
            <span className="block text-[10px] text-slate-400 mt-1">Awarded solely based on tournament progress</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN - INTERACTIVE prize breakdown table */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 md:p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3 flex-wrap gap-2">
              <div>
                <h2 className="text-lg font-bold text-white uppercase tracking-wider font-mono">Performance Pool Breakdown</h2>
                <span className="text-[10px] text-slate-400 block font-mono">Sequential rewards assigned based on final tournament position</span>
              </div>
              <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-2.5 py-1 rounded text-xs font-mono font-bold uppercase tracking-wider">
                Total: $655M
              </div>
            </div>

            {/* Responsive custom-built prize table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="border-b border-slate-805 text-slate-455">
                    <th className="py-2.5 font-bold uppercase tracking-wider">Pos / Placement Place</th>
                    <th className="py-2.5 font-bold uppercase tracking-wider text-center">Teams</th>
                    <th className="py-2.5 font-bold uppercase tracking-wider text-right">Per Team Prize</th>
                    <th className="py-2.5 font-bold uppercase tracking-wider text-right text-emerald-400">Total Reward</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40">
                  {prizeTiers.map((tier, idx) => (
                    <tr 
                      key={idx} 
                      className="hover:bg-slate-850/40 transition group cursor-pointer"
                      onClick={() => setProjectedFinish(tier.perTeam)}
                    >
                      <td className="py-3 font-semibold text-slate-205 flex items-start gap-1.5 font-sans">
                        <span className={`block w-1.5 h-1.5 rounded-full mt-1.5 ${
                          idx === 0 ? 'bg-amber-400' :
                          idx === 1 ? 'bg-slate-300' :
                          idx === 2 ? 'bg-amber-600' : 'bg-slate-600'
                        }`} />
                        <div>
                          <span className="text-slate-100 font-bold block group-hover:text-amber-400 transition">{tier.place}</span>
                          <span className="text-[10px] text-slate-500 block leading-tight font-light">{tier.description}</span>
                        </div>
                      </td>
                      <td className="py-3 text-center text-slate-300 font-mono font-bold">
                        {tier.count}
                      </td>
                      <td className="py-3 text-right text-slate-100 font-extrabold text-xs">
                        {formatMillions(tier.perTeam)}
                      </td>
                      <td className="py-3 text-right text-emerald-400 font-black text-xs">
                        {formatMillions(tier.total)}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-slate-950/40 font-black border-t border-slate-700">
                    <td className="py-3 text-slate-205 uppercase font-mono">Cumulative Performance Share</td>
                    <td className="py-3 text-center">48 teams</td>
                    <td className="py-3 text-right text-slate-400">-</td>
                    <td className="py-3 text-right text-emerald-400">$655.0M</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Base info callout block */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-2 text-xs leading-relaxed text-slate-405 font-mono">
              <div className="flex items-center gap-1.5 text-[#f59e0b] font-bold">
                <Compass className="w-4 h-4 shrink-0" />
                <span>QUALIFICATION & PREPARATION REVENUES</span>
              </div>
              <p className="font-sans text-slate-300 text-[11px]">
                In addition to the performance prize payouts detailed above, each of the 48 qualified countries receives a **$10 Million Qualification Payment** 
                and a **$2.5 Million Preparation Fee** upfront to fuel training setups, match facilities, travel charters, and support operations. This introduces an additional <strong>$600 Million</strong> base pool distributed directly.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN - INTERACTIVE PROJECTED SIMULATOR & CALCULATOR */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-5 md:p-6 space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
            
            <div className="border-b border-slate-805 pb-3">
              <h2 className="text-base font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                <Calculator className="w-5 h-5 text-amber-500" />
                <span>Prize Money Forecast Simulator</span>
              </h2>
              <span className="text-[10px] text-slate-400 block font-mono">Forecast a country’s dynamic revenue based on custom tournament progress targets</span>
            </div>

            {/* Select Team Dropdown */}
            <div className="space-y-2">
              <label className="block text-[10px] uppercase font-mono text-slate-400 tracking-wider">1. Select Target Nation</label>
              <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 p-2.5 rounded-xl">
                <span className="text-xl shrink-0" role="img" aria-label={activeTeamObj.name}>
                  {activeTeamObj.flag}
                </span>
                <select
                  value={selectedCalcTeam}
                  onChange={(e) => setSelectedCalcTeam(e.target.value)}
                  className="bg-transparent text-white font-mono text-xs focus:outline-none w-full cursor-pointer"
                >
                  {TEAMS.map(team => (
                    <option key={team.id} value={team.id} className="bg-slate-900 text-white">
                      {team.name} ({team.code})
                    </option>
                  ))}
                </select>
                <div className="bg-slate-900 text-[10px] text-slate-400 p-1 rounded uppercase font-bold tracking-tight">
                  Rank: #{activeTeamObj.ranking}
                </div>
              </div>
            </div>

            {/* Select Stage Radio/Block Selectors */}
            <div className="space-y-2">
              <label className="block text-[10px] uppercase font-mono text-slate-400 tracking-wider">2. Project Final Tournament Stage</label>
              <div className="grid grid-cols-2 gap-2">
                {prizeTiers.map((tier, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setProjectedFinish(tier.perTeam)}
                    className={`p-2.5 rounded-xl border text-left font-mono transition duration-150 cursor-pointer ${
                      projectedFinish === tier.perTeam
                        ? 'bg-amber-400/10 border-amber-400 text-amber-300 font-extrabold'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <span className="block text-[10px] leading-tight font-sans text-slate-205">{tier.place.split(' (')[0]}</span>
                    <span className="block text-xs font-bold text-white mt-1">+{formatMillions(tier.perTeam)}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Simulated Live Receipt display */}
            <div className="bg-slate-950/95 border border-slate-850 p-4 rounded-xl space-y-3 font-mono text-xs text-slate-300">
              <span className="block text-[9px] text-slate-500 uppercase tracking-widest border-b border-slate-850 pb-1.5 flex items-center justify-between">
                <span>SIMULATED PAYROLL BILL</span>
                <span className="text-[#f59e0b] animate-pulse font-bold">// SECURED ESTIMATE</span>
              </span>
              
              <div className="flex justify-between items-center">
                <span className="font-sans text-slate-400">Team Recipient</span>
                <span className="text-white font-bold flex items-center gap-1">
                  <span>{activeTeamObj.flag}</span> {activeTeamObj.name}
                </span>
              </div>

              <div className="flex justify-between items-center border-t border-slate-900/60 pt-2">
                <span className="font-sans text-slate-400">Preparation Fee</span>
                <span className="text-slate-100 font-semibold">+{formatMillions(basePrep)}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="font-sans text-slate-400">Qualification Payment</span>
                <span className="text-slate-100 font-semibold">+{formatMillions(baseQual)}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="font-sans text-slate-400">Performance Prize Share</span>
                <span className="text-emerald-400 font-extrabold">+{formatMillions(performancePrize)}</span>
              </div>

              <div className="border-t border-slate-800/85 pt-3 mt-1 flex justify-between items-center">
                <span className="font-mono text-xs uppercase font-extrabold text-white">Projected Income</span>
                <span className="text-lg text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-sky-300 font-black font-mono">
                  {formatMillions(totalEarnings)}
                </span>
              </div>

              <span className="block text-[9px] text-slate-400 font-sans leading-snug bg-slate-900/60 p-2 rounded border border-slate-850/60 mt-1">
                📌 <strong>Real-World Value:</strong> {formatFullCurrency(totalEarnings)} USD generated for dynamic investment in local football youth academies and sports frameworks.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* REWARD TROPHIES DESIGN GRID */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between border-b border-slate-800 pb-4 gap-4">
          <div className="text-left">
            <h2 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2">
              <Trophy className="w-6 h-6 text-amber-500 animate-pulse" />
              <span>FIFA World Cup Awards Registry</span>
            </h2>
            <p className="text-xs text-slate-400 font-mono mt-1">Explore official Technical Study Group selections, passionate fan votes, and historical tournament honors.</p>
          </div>

          {/* Interactive Filtering Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto bg-slate-950 p-1 rounded-xl border border-slate-800 shrink-0 self-start md:self-auto">
            <button
              onClick={() => setActiveAwardTab('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition cursor-pointer ${
                activeAwardTab === 'all'
                  ? 'bg-amber-500 text-slate-950 font-extrabold'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              All ({tournamentAwards.length})
            </button>
            <button
              onClick={() => setActiveAwardTab('tsg')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition cursor-pointer ${
                activeAwardTab === 'tsg'
                  ? 'bg-amber-500 text-slate-950 font-extrabold'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              TSG Official (5)
            </button>
            <button
              onClick={() => setActiveAwardTab('fan')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition cursor-pointer ${
                activeAwardTab === 'fan'
                  ? 'bg-amber-500 text-slate-950 font-extrabold'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              Fan-Voted (3)
            </button>
            <button
              onClick={() => setActiveAwardTab('history')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition cursor-pointer ${
                activeAwardTab === 'history'
                  ? 'bg-amber-500 text-slate-950 font-extrabold'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              Historical (1)
            </button>
          </div>
        </div>

        {/* Dynamic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tournamentAwards
            .filter(a => activeAwardTab === 'all' || a.type === activeAwardTab)
            .map(award => (
              <div 
                key={award.id}
                className="bg-slate-900/40 border border-slate-800 hover:border-slate-705 p-5 rounded-2xl flex flex-col justify-between hover:scale-[1.01] transition-all duration-200 text-left space-y-4 relative overflow-hidden"
              >
                {/* Visual Accent Spotlights near individual cards */}
                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${award.accent}/5 rounded-full blur-xl pointer-events-none`} />

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="block text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                      {award.category}
                    </span>
                    <span className="text-[10px] font-mono text-amber-400/90 flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> Est. {award.firstAwarded}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-extrabold text-white tracking-tight">{award.name}</h3>
                    <span className="block text-[10px] text-slate-500 font-mono mt-0.5">{award.officialName}</span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed font-sans">{award.description}</p>
                </div>

                {/* Optional Former Names tags to fulfill user's specific context needs */}
                <div className="space-y-1.5 pt-2 border-t border-slate-800/60">
                  {award.formerNames ? (
                    <div className="bg-slate-950/60 p-2 rounded text-[10px] font-sans text-slate-400 border border-slate-900">
                      <span className="font-mono text-[9px] text-slate-500 block uppercase font-bold leading-none">Former Title:</span>
                      <p className="mt-1 leading-snug">{award.formerNames}</p>
                    </div>
                  ) : (
                    <div className="bg-slate-950/20 p-2 rounded text-[10px] font-sans text-slate-500 text-center uppercase tracking-wider border border-transparent">
                      {award.type === 'tsg' && '🎯 TSG Inspected Metric'}
                      {award.type === 'fan' && '⚡ Voted Live by Fans'}
                      {award.type === 'history' && '🏛️ Completed Legacy Pool'}
                    </div>
                  )}
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* FAQS EXCLUSIVE DETAIL CHANNELS */}
      <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 md:p-6 space-y-4">
        <div className="border-b border-slate-800 pb-2">
          <h3 className="text-sm font-bold uppercase font-mono text-white tracking-widest">Awards FAQ & Regulatory Footnotes</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-350 leading-relaxed font-sans">
          <div className="space-y-2.5">
            <span className="block font-bold text-slate-200">How is the player prize money shared?</span>
            <p>
              Under new FIFA regulatory revisions, at least 30% of the guaranteed squad prize allocation goes directly towards contract payouts for the 26 selected squad players. The remaining capital is kept by national football federations to run youth development, league infrastructure, and grassroots academies.
            </p>
          </div>
          <div className="space-y-2.5">
            <span className="block font-bold text-slate-200">Are there tax withholdings on earnings?</span>
            <p>
              FIFA co-hosts agreements ensure all prize payouts are distributed tax-exempt to the national federations. Local tax withholdings may still apply inside player hometown tax residencies upon standard paycheck dispersal.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
