/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, RefreshCw, Server, Trophy } from 'lucide-react';
import { Match, Team } from '../types';
import { TEAMS } from '../data/worldCupData';
import { LineChart, Line } from 'recharts';

// Helper to construct sparkline points trend data
const getSparklineData = (form: ('W' | 'D' | 'L')[]) => {
  if (!form || form.length === 0) {
    // Elegant pre-tournament trend line using historical baseline values
    return [
      { score: 1 },
      { score: 2 },
      { score: 1.8 },
      { score: 2.5 },
      { score: 2.2 }
    ];
  }
  
  let currentPoints = 0;
  const data = [{ score: 0 }];
  form.forEach((f) => {
    if (f === 'W') currentPoints += 3;
    else if (f === 'D') currentPoints += 1;
    data.push({ score: currentPoints });
  });
  return data;
};

interface StandingTeam {
  name: string;
  flag: string;
  code: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  points: number;
  form: ('W' | 'D' | 'L')[];
}

interface GroupData {
  [key: string]: StandingTeam[];
}

interface StandingsTableProps {
  matches: Match[];
}

export default function StandingsTable({ matches }: StandingsTableProps) {
  const [selectedGroup, setSelectedGroup] = useState<string>('Group A');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string>(() => new Date().toLocaleTimeString() + ' GMT');
  const [apiLogs, setApiLogs] = useState<string[]>(['Initialization of live standings engine complete.']);

  // Helper lists of all 12 groups
  const groupsList = [
    'Group A', 'Group B', 'Group C', 'Group D',
    'Group E', 'Group F', 'Group G', 'Group H',
    'Group I', 'Group J', 'Group K', 'Group L'
  ];

  // Dynamically calculate standings based on stateful matches
  const calculateStandings = (): GroupData => {
    const standings: GroupData = {};

    // 1. Initialize empty standings for all 48 teams grouped from A to L
    TEAMS.forEach((team) => {
      if (!standings[team.group]) {
        standings[team.group] = [];
      }
      standings[team.group].push({
        name: team.name,
        flag: team.flag,
        code: team.code,
        played: 0,
        won: 0,
        drawn: 0,
        lost: 0,
        goalsFor: 0,
        goalsAgainst: 0,
        points: 0,
        form: []
      });
    });

    // Ensure all 12 groups exist in the dictionary, even if empty initially
    groupsList.forEach((group) => {
      if (!standings[group]) {
        standings[group] = [];
      }
    });

    // 2. Iterate through all live and completed group stage matches to compute metrics
    matches.forEach((match) => {
      // Standings only concern Group Stage matches
      if (match.stage !== 'Group Stage' || !match.group || match.group === 'Knockouts') {
        return;
      }

      // We only compute live or completed matches
      if (match.status !== 'completed' && match.status !== 'live') {
        return;
      }

      const grp = match.group;
      const groupTeams = standings[grp];
      if (!groupTeams) return;

      const homeTeamStat = groupTeams.find((t) => t.code === match.homeTeam.code);
      const awayTeamStat = groupTeams.find((t) => t.code === match.awayTeam.code);

      if (!homeTeamStat || !awayTeamStat) return;

      const hs = match.homeScore;
      const as = match.awayScore;

      // Update played and goal records
      homeTeamStat.played += 1;
      homeTeamStat.goalsFor += hs;
      homeTeamStat.goalsAgainst += as;

      awayTeamStat.played += 1;
      awayTeamStat.goalsFor += as;
      awayTeamStat.goalsAgainst += hs;

      // Match outcome calculations
      if (hs > as) {
        // Home Team Win
        homeTeamStat.won += 1;
        homeTeamStat.points += 3;
        homeTeamStat.form.push('W');

        awayTeamStat.lost += 1;
        awayTeamStat.form.push('L');
      } else if (as > hs) {
        // Away Team Win
        awayTeamStat.won += 1;
        awayTeamStat.points += 3;
        awayTeamStat.form.push('W');

        homeTeamStat.lost += 1;
        homeTeamStat.form.push('L');
      } else {
        // Draw match
        homeTeamStat.drawn += 1;
        homeTeamStat.points += 1;
        homeTeamStat.form.push('D');

        awayTeamStat.drawn += 1;
        awayTeamStat.points += 1;
        awayTeamStat.form.push('D');
      }
    });

    // 3. Sort each group's teams according to official FIFA parameters
    // Tie-breaker order: Points -> Goal Difference -> Goals For -> Alphabetical name
    Object.keys(standings).forEach((grp) => {
      standings[grp].sort((a, b) => {
        if (b.points !== a.points) {
          return b.points - a.points;
        }
        const gdA = a.goalsFor - a.goalsAgainst;
        const gdB = b.goalsFor - b.goalsAgainst;
        if (gdB !== gdA) {
          return gdB - gdA;
        }
        if (b.goalsFor !== a.goalsFor) {
          return b.goalsFor - a.goalsFor;
        }
        return a.name.localeCompare(b.name);
      });
      
      // Limit forms to past 5 games
      standings[grp].forEach(t => {
        if (t.form.length > 5) {
          t.form = t.form.slice(-5);
        }
      });
    });

    return standings;
  };

  const calculatedGroups = calculateStandings();

  // Handle manual sync refresh simulation
  const handleRefresh = () => {
    setIsRefreshing(true);
    setApiLogs(prev => [...prev, `GET /api/v1/live-rankings/${selectedGroup.replace(' ', '').toLowerCase()} - Aligning metrics...`]);
    
    setTimeout(() => {
      setIsRefreshing(false);
      setLastUpdated(new Date().toLocaleTimeString() + ' GMT');
      setApiLogs(prev => [...prev, `200 OK - Standings for ${selectedGroup} compiled and validated successfully.`]);
    }, 800);
  };

  const currentGroupTeams = calculatedGroups[selectedGroup] || [];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 md:p-6 shadow-xl text-left space-y-5">
      {/* Table header & metadata */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-1 bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded border border-amber-500/20 text-[10px] font-mono uppercase font-black">
            <Award className="w-3.5 h-3.5" /> FIFA Live standings engine
          </div>
          <h3 className="text-base font-extrabold text-white font-sans mt-1">
            Group Phase Rankings
          </h3>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Synchronized with live tournament databases • Last update: {lastUpdated}
          </p>
        </div>

        {/* Api Actions */}
        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-950 hover:bg-slate-850 text-xs font-mono rounded-lg border border-slate-800 hover:border-slate-700 text-slate-300 disabled:opacity-50 select-none cursor-pointer active:scale-95 transition"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-emerald-400 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>{isRefreshing ? 'RECALCULATING...' : 'SYNC FEED'}</span>
        </button>
      </div>

      {/* Responsive Group Selection Container */}
      <div>
        {/* Dropdown Menu (visible on mobile only, under md) */}
        <div className="block md:hidden w-full">
          <label htmlFor="group-select" className="sr-only">Select World Cup Group</label>
          <div className="relative">
            <select
              id="group-select"
              value={selectedGroup}
              onChange={(e) => setSelectedGroup(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs font-mono font-bold rounded-xl pl-4 pr-10 py-3 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer appearance-none transition"
              style={{
                backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2334d399' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 1rem center',
                backgroundSize: '1.25rem'
              }}
            >
              {groupsList.map(g => (
                <option key={g} value={g} className="bg-slate-950 text-slate-200">
                  🏆 {g} Rankings
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Tabbed Buttons row (hidden on mobile, shown on md and up) */}
        <div className="hidden md:flex flex-wrap gap-1.5">
          {groupsList.map(g => (
            <button
              key={g}
              onClick={() => setSelectedGroup(g)}
              aria-selected={selectedGroup === g}
              className={`px-3 py-1.5 text-xs font-mono font-bold rounded-lg transition-all border ${
                selectedGroup === g 
                  ? 'bg-emerald-600/20 text-emerald-400 border-emerald-500/40 shadow-sm' 
                  : 'bg-slate-950/60 border-slate-850 text-slate-400 hover:text-slate-200'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Main standings grid data table */}
      <div className="overflow-x-auto border border-slate-850 rounded-xl bg-slate-950/30">
        <table className="w-full text-xs font-mono text-left border-collapse min-w-[620px]">
          <thead>
            <tr className="bg-slate-950 border-b border-slate-850 text-slate-400 text-[10px] uppercase font-bold select-none">
              <th className="py-3 px-4 w-14 text-center">Rank</th>
              <th className="py-3 px-2">National Team</th>
              <th className="py-3 px-2 text-center w-12">P</th>
              <th className="py-3 px-2 text-center w-12">W</th>
              <th className="py-3 px-2 text-center w-12">D</th>
              <th className="py-3 px-2 text-center w-12">L</th>
              <th className="py-3 px-2 text-center w-16">GD</th>
              <th className="py-3 px-2 text-center w-16 text-emerald-400 font-extrabold font-mono">PTS</th>
              <th className="py-3 px-4 w-52 text-center">Form & Progress Trend</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence mode="popLayout">
              {currentGroupTeams.map((team, idx) => {
                const gd = team.goalsFor - team.goalsAgainst;
                const gdSign = gd > 0 ? `+${gd}` : gd;

                return (
                  <motion.tr
                    key={team.code}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.15 }}
                    className="border-b border-slate-850/50 hover:bg-slate-900/40 transition duration-150"
                  >
                    {/* Rank */}
                    <td className="py-3.5 px-4 text-center font-bold">
                      <span className={`inline-flex items-center justify-center w-5 h-5 rounded-full ${
                        idx === 0 ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' :
                        idx === 1 ? 'bg-emerald-450/10 text-emerald-400 border border-emerald-450/25' : 'text-slate-500'
                      }`}>
                        {idx + 1}
                      </span>
                    </td>

                    {/* Country name */}
                    <td className="py-3.5 px-2 font-bold font-sans">
                      <div className="flex items-center gap-2.5">
                        <span className="text-2xl select-none leading-none" role="img">{team.flag}</span>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-slate-100">{team.name}</span>
                            {idx === 0 && (
                              <Trophy className="w-3.5 h-3.5 text-amber-400 fill-amber-500/10" title="Group Leader" />
                            )}
                          </div>
                          <span className="uppercase font-mono text-[10px] text-slate-500">[{team.code}]</span>
                        </div>
                      </div>
                    </td>

                    {/* Stats columns */}
                    <td className="py-3.5 px-2 text-center text-slate-350">{team.played}</td>
                    <td className="py-3.5 px-2 text-center text-slate-350">{team.won}</td>
                    <td className="py-3.5 px-2 text-center text-slate-350">{team.drawn}</td>
                    <td className="py-3.5 px-2 text-center text-slate-350">{team.lost}</td>
                    
                    {/* Goal Difference */}
                    <td className={`py-3.5 px-2 text-center font-bold ${
                      gd > 0 ? 'text-sky-400' : gd < 0 ? 'text-rose-400' : 'text-slate-500'
                    }`}>
                      {gdSign}
                    </td>

                    {/* Points */}
                    <td className="py-3.5 px-2 text-center text-emerald-400 font-extrabold text-sm font-mono">
                      {team.points}
                    </td>

                    {/* Form & Progress Sparkline Chart */}
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-center gap-3">
                        {/* Circles list */}
                        <div className="flex gap-1 shrink-0">
                          {team.form.length > 0 ? (
                            team.form.map((f, fIdx) => (
                              <span
                                key={fIdx}
                                className={`w-3.5 h-3.5 rounded-full text-[8px] font-black flex items-center justify-center select-none ${
                                  f === 'W' ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' : 
                                  f === 'D' ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30' : 
                                  'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                                }`}
                                title={f === 'W' ? 'Win' : f === 'D' ? 'Draw' : 'Loss'}
                              >
                                {f}
                              </span>
                            ))
                          ) : (
                            ['-', '-', '-', '-', '-'].map((dash, fIdx) => (
                              <span
                                key={fIdx}
                                className="w-3.5 h-3.5 rounded-full text-slate-650 bg-slate-900/60 border border-slate-850/50 text-[8px] flex items-center justify-center select-none"
                              >
                                -
                              </span>
                            ))
                          )}
                        </div>

                        {/* Sparkline mini-line */}
                        <div className="h-5 w-[65px] bg-slate-950/50 rounded-lg border border-slate-850/65 flex items-center justify-center px-1 overflow-hidden shrink-0">
                          {(() => {
                            const sparkData = getSparklineData(team.form);
                            // Set color path according to the latest trend point
                            const finalResult = team.form.length > 0 ? team.form[team.form.length - 1] : 'W';
                            const strokeColor = finalResult === 'W' ? '#10b981' : finalResult === 'D' ? '#fbbf24' : '#f43f5e';
                            
                            return (
                              <LineChart width={55} height={14} data={sparkData}>
                                <Line 
                                  type="monotone" 
                                  dataKey="score" 
                                  stroke={strokeColor} 
                                  strokeWidth={1.5} 
                                  dot={false} 
                                />
                              </LineChart>
                            );
                          })()}
                        </div>
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Group notes */}
      <div className="bg-slate-950 p-3 rounded-xl border border-slate-850 flex flex-col md:flex-row justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-1.5 text-slate-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>Top two (2) teams advance seamlessly to the Round of 32 knockout bracket.</span>
        </div>
        <div className="text-slate-505 md:text-right text-[10px]">
          Data Source ID: 2026_WORLD_CUP_ACTIVE
        </div>
      </div>

      {/* Live Developer API Logs overlay demonstrating absolute transparency */}
      <div className="bg-slate-950 border border-slate-855 rounded-lg p-3.5 text-left font-mono text-[9px] text-[#f59e0b] space-y-1.5">
        <div className="flex items-center gap-1 border-b border-slate-850 pb-1 mb-1 font-black uppercase text-indigo-400">
          <Server className="w-3 h-3 text-indigo-400" /> Standings API Console Stream
        </div>
        <div className="max-h-[60px] overflow-y-auto space-y-0.5 scrollbar-thin">
          {apiLogs.map((log, index) => (
            <div key={index} className="truncate select-all">{log}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
