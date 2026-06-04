/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calendar, Search, Award, MapPin, ChevronRight, Activity } from 'lucide-react';
import { Match, Team } from '../types';

interface ScheduleViewProps {
  translations: any;
  lang: string;
  matches: Match[];
  onSelectMatch: (match: Match) => void;
  onNavigate: (view: string) => void;
}

export default function ScheduleView({ translations, lang, matches, onSelectMatch, onNavigate }: ScheduleViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [groupFilter, setGroupFilter] = useState('All Groups');

  const groupsList = [
    'All Groups',
    'Group A', 'Group B', 'Group C', 'Group D',
    'Group E', 'Group F', 'Group G', 'Group H',
    'Group I', 'Group J', 'Group K', 'Group L'
  ];

  const filteredMatches = matches.filter(match => {
    const homeTeamMatch = match.homeTeam.name.toLowerCase().includes(searchQuery.toLowerCase());
    const awayTeamMatch = match.awayTeam.name.toLowerCase().includes(searchQuery.toLowerCase());
    const venueMatch = match.venue.toLowerCase().includes(searchQuery.toLowerCase());
    const cityMatch = match.city.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesSearch = homeTeamMatch || awayTeamMatch || venueMatch || cityMatch;
    const matchesGroup = groupFilter === 'All Groups' || match.group === groupFilter;

    return matchesSearch && matchesGroup;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 text-white text-left">
      
      {/* Title Header */}
      <div className="border-b border-slate-800 pb-5 mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-indigo-505 bg-sky-500/10 text-sky-400 text-xs font-mono font-bold rounded border border-sky-500/20 mb-2 uppercase">
            <Calendar className="w-3.5 h-3.5" /> Complete Fixture Matrix
          </div>
          <h2 id="schedule-results-title" className="text-2xl md:text-3xl font-bold tracking-tight">
            Schedule & Results Matrix
          </h2>
          <p className="text-slate-400 text-xs mt-1">
            Browse matchdates, filter by geographical location venues or group pools, and enter active streaming rooms.
          </p>
        </div>

        {/* Quick stat indicators */}
        <div className="flex gap-4 text-xs font-mono">
          <div className="bg-slate-905/30 border border-slate-800 px-3 py-1.5 rounded-lg">
            <span className="block text-slate-500 text-[9px] uppercase font-bold">Total Matches</span>
            <span className="text-white font-extrabold">{matches.length} fixtures</span>
          </div>
          <div className="bg-slate-905/30 border border-slate-800 px-3 py-1.5 rounded-lg font-bold">
            <span className="block text-slate-500 text-[9px] uppercase font-bold block">Streaming Nodes</span>
            <span className="text-emerald-400 font-extrabold">Active</span>
          </div>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col md:flex-row gap-3.5 mb-6 items-center">
        {/* Search input */}
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-500 absolute top-3 left-3" />
          <input
            type="text"
            placeholder="Search teams, venues, or cities..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2.5 pl-9 pr-4 text-xs text-slate-200 placeholder-slate-55s focus:outline-none focus:border-slate-700 text-left"
          />
        </div>

        {/* Group Filter */}
        <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          {groupsList.map(grp => (
            <button
              key={grp}
              onClick={() => setGroupFilter(grp)}
              className={`px-3 py-2 text-xs font-mono rounded-lg transition duration-200 cursor-pointer text-nowrap select-none ${
                groupFilter === grp
                  ? 'bg-emerald-600 text-white font-bold'
                  : 'bg-slate-900 border border-slate-805 text-slate-400 hover:border-slate-705'
              }`}
            >
              {grp}
            </button>
          ))}
        </div>
      </div>

      {/* Match Table lists */}
      {filteredMatches.length > 0 ? (
        <div className="space-y-4">
          {filteredMatches.map(match => (
            <div
              key={match.id}
              onClick={() => {
                onSelectMatch(match);
                onNavigate('matches');
              }}
              className="bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-slate-700/80 p-5 rounded-xl transition duration-200 cursor-pointer flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm"
            >
              {/* Left hand details */}
              <div className="space-y-1 md:max-w-xs text-left">
                <span className="inline-block text-[8px] font-mono tracking-widest text-[#f59e0b] uppercase font-bold">
                  {match.stage} • {match.group}
                </span>
                
                <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                  <span>{match.homeTeam.name}</span>
                  <span className="text-xs text-slate-500 font-normal">vs</span>
                  <span>{match.awayTeam.name}</span>
                </h3>

                <p className="text-xs text-slate-450 flex items-center gap-1 font-sans">
                  <span>📍 {match.venue} ({match.city})</span>
                </p>

                <p className="text-[11px] text-[#f59e0b] font-mono font-medium flex items-center gap-1 mt-1">
                  <span>📅 {new Date(match.dateTime).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' })} • {new Date(match.dateTime).toISOString().substring(11, 16)} UTC</span>
                </p>
              </div>

              {/* Middle core score visualizer state */}
              <div className="flex items-center gap-4 self-center md:self-auto py-2 pr-4">
                <div className="flex items-center gap-1.5 md:mr-4">
                  <span className="text-2xl" role="img">{match.homeTeam.flag}</span>
                  <span className="text-sm font-mono font-bold text-slate-400 uppercase">{match.homeTeam.code}</span>
                </div>

                <div className="px-4 py-2 bg-slate-950 rounded-lg border border-slate-850 font-mono text-center">
                  <span className="text-base font-bold text-slate-100">
                    {match.status !== 'scheduled' ? `${match.homeScore} - ${match.awayScore}` : 'VS'}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 md:ml-4">
                  <span className="text-sm font-mono font-bold text-slate-400 uppercase">{match.awayTeam.code}</span>
                  <span className="text-2xl" role="img">{match.awayTeam.flag}</span>
                </div>
              </div>

              {/* Right hand dynamic button CTAs */}
              <div className="flex items-center gap-3.5 self-end md:self-auto sm:mt-0">
                {match.status === 'live' && (
                  <div className="px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono flex items-center gap-1.5 animate-pulse select-none">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>LIVE MIN {match.minute}'</span>
                  </div>
                )}
                {match.status === 'completed' && (
                  <span className="text-xs font-mono text-slate-500 uppercase font-bold select-none">Completed</span>
                )}
                {match.status === 'scheduled' && (
                  <span className="text-xs font-mono text-slate-500 uppercase font-bold select-none">Scheduled</span>
                )}

                <div className="p-1.5 px-3 rounded bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-slate-700/80 text-xs text-slate-400 font-mono flex items-center gap-0.5 transition">
                  {match.status === 'live' ? 'Watch Stream' : 'Enter Match'}
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>

            </div>
          ))}
        </div>
      ) : (
        <div className="bg-slate-900/40 py-16 text-center text-slate-55s space-y-2 border border-slate-800 rounded-xl">
          <Activity className="w-8 h-8 text-slate-700 mx-auto animate-pulse" />
          <p className="text-xs font-mono font-medium">No schedule fixtures matching search query. Clear filters to refresh matrix.</p>
        </div>
      )}

    </div>
  );
}
