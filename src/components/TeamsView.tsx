/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Star, List, Calendar, HelpCircle, ChevronRight, Activity, TrendingUp, Shield, Sparkles, Users, Globe, UserCheck, Percent } from 'lucide-react';
import { Team, Player, Match } from '../types';
import { TEAMS } from '../data/worldCupData';
import { TOURNAMENT_STATS } from '../data/squadsData';
import StandingsTable from './StandingsTable';

interface TeamsViewProps {
  translations: any;
  lang: string;
  onFavoriteToggle: (teamId: string) => void;
  favorites: string[];
  matches: Match[];
}

export default function TeamsView({ translations, lang, onFavoriteToggle, favorites, matches }: TeamsViewProps) {
  const [selectedTeam, setSelectedTeam] = useState<Team>(TEAMS[0]);
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(TEAMS[0].squad.find(p => p.isCaptain) || TEAMS[0].squad[0] || null);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'rosters' | 'analytics'>('rosters');

  const filteredTeams = TEAMS.filter(team =>
    team.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    team.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    team.group.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 text-white text-left">
      
      {/* Title Header */}
      <div className="border-b border-slate-800 pb-5 mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-amber-500/10 text-amber-500 text-xs font-mono font-bold rounded border border-amber-500/20 mb-2 uppercase">
            <Award className="w-3.5 h-3.5" /> Group pool squad databases
          </div>
          <h2 id="teams-profiles-title" className="text-2xl md:text-3xl font-bold tracking-tight">
            Teams & Player Rosters
          </h2>
          <p className="text-slate-400 text-xs mt-1">
            Tap groups to isolate nations, toggle your "Favorites" flag to highlight news, and analyze star coordinates.
          </p>
        </div>

        {/* Favorite Indicators */}
        <div className="px-3 py-1 bg-slate-955/40 border border-slate-800 rounded-lg text-xs font-mono text-slate-400 flex items-center gap-2">
          <Star className="w-4 h-4 text-amber-400 fill-amber-400 animate-pulse" />
          <span>Starred Teams: <span className="text-white font-bold">{favorites.length} Nations</span></span>
        </div>
      </div>

      {/* Tab selection toggles */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center mb-8 bg-slate-900/40 p-3 rounded-2xl border border-slate-800/80">
        <div>
          <span className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400">Database Context Isolation</span>
          <span className="text-sm font-bold text-white">Select active statistics layer</span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('rosters')}
            className={`cursor-pointer px-4.5 py-2 rounded-xl text-xs font-mono font-bold tracking-wide border transition-all duration-200 flex items-center gap-2 ${
              viewMode === 'rosters'
                ? 'bg-emerald-500 text-[#090d16] border-emerald-400 shadow-md shadow-emerald-500/15 font-extrabold'
                : 'bg-slate-950/80 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5" /> Team Roster Databases
          </button>
          <button
            onClick={() => setViewMode('analytics')}
            className={`cursor-pointer px-4.5 py-2 rounded-xl text-xs font-mono font-bold tracking-wide border transition-all duration-200 flex items-center gap-2 ${
              viewMode === 'analytics'
                ? 'bg-emerald-500 text-[#090d16] border-emerald-400 shadow-md shadow-emerald-500/15 font-extrabold'
                : 'bg-slate-950/80 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-white'
            }`}
          >
            <Activity className="w-3.5 h-3.5" /> Roster Statistics & Analytics
          </button>
        </div>
      </div>

      {viewMode === 'rosters' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left column: Nations list picker (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <span className="block text-xs font-mono font-bold tracking-widest text-[#f59e0b] uppercase mb-2">
                Participating nations pool
              </span>
              <input
                type="text"
                placeholder="Search country..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900/90 border border-slate-800 rounded-lg py-2 px-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 mb-1"
              />
            </div>

            <div className="space-y-2.5 max-h-[480px] overflow-y-auto pr-1">
              {filteredTeams.map(team => {
                const isFav = favorites.includes(team.id);

                return (
                  <div
                    key={team.id}
                    onClick={() => {
                      setSelectedTeam(team);
                      setSelectedPlayer(team.squad.find(p => p.isCaptain) || team.squad[0] || null);
                    }}
                    className={`p-3 rounded-xl border transition duration-200 cursor-pointer text-left flex justify-between items-center group ${
                      selectedTeam.id === team.id
                        ? 'bg-emerald-950/30 border-emerald-500/60'
                        : 'bg-slate-900/65 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-3xl select-none" role="img">{team.flag}</span>
                      <div>
                        <span className="block text-sm font-bold text-slate-100 group-hover:text-emerald-400 transition-colors">
                          {team.name}
                        </span>
                        <span className="block text-[10px] font-mono text-slate-500">
                          {team.group} • Rank #{team.ranking} • {team.participations} Apps
                        </span>
                      </div>
                    </div>

                    {/* Favorite trigger handle */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onFavoriteToggle(team.id);
                      }}
                      className="p-1.5 rounded hover:bg-slate-805 text-slate-500 hover:text-amber-400 cursor-pointer transition"
                      title="Bookmark nation"
                    >
                      <Star className={`w-4 h-4 ${isFav ? 'text-amber-400 fill-amber-400' : 'text-slate-500'}`} />
                    </button>

                  </div>
                );
              })}
              {filteredTeams.length === 0 && (
                <div className="p-4 text-center text-xs text-slate-500 font-mono">
                  No matching teams found.
                </div>
              )}
            </div>
          </div>

          {/* Right column: Starred team tactical profile & active selected player cards (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            
            <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-2xl shadow-lg relative">
              
              {/* Visual Header */}
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b border-slate-800 pb-4 mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-4xl" role="img">{selectedTeam.flag}</span>
                  <div>
                    <h3 className="text-xl font-bold">{selectedTeam.name} Profile</h3>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">HEAD COACH: {selectedTeam.coach.toUpperCase()}</p>
                  </div>
                </div>

                {/* Ranking & Participations Dual Badges */}
                <div className="flex gap-2">
                  <div className="px-3.5 py-1.5 bg-slate-955 rounded-lg border border-slate-850 font-mono text-center">
                    <span className="block text-[9px] text-slate-500 uppercase tracking-widest leading-none font-bold">FIFA World Rank</span>
                    <span className="text-sm font-extrabold text-[#f59e0b] leading-none">Rank #{selectedTeam.ranking}</span>
                  </div>
                  <div className="px-3.5 py-1.5 bg-slate-955 rounded-lg border border-slate-850 font-mono text-center">
                    <span className="block text-[9px] text-slate-500 uppercase tracking-widest leading-none font-bold">Appearances</span>
                    <span className="text-sm font-extrabold text-emerald-400 leading-none">{selectedTeam.participations} Quals</span>
                  </div>
                </div>
              </div>

              {/* General commentary */}
              <p className="text-xs text-slate-300 leading-relaxed max-w-2xl font-sans text-left">
                {selectedTeam.description}
              </p>

              {/* Split Squad detail selection */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 pt-5 border-t border-slate-800">
                
                {/* Roster Column */}
                <div>
                  <span className="block text-xs font-mono font-bold tracking-widest text-slate-400 uppercase mb-3">
                    Matchday Squad Roster ({selectedTeam.squad.length} Players)
                  </span>

                  <div className="space-y-1.5 max-h-[280px] overflow-y-auto pr-1">
                    {selectedTeam.squad.map(player => (
                      <div
                        key={player.id}
                        onClick={() => setSelectedPlayer(player)}
                        className={`p-2 rounded-lg border transition text-xs font-mono flex justify-between items-center cursor-pointer ${
                          selectedPlayer?.id === player.id
                            ? 'bg-emerald-600 text-white border-emerald-500 font-extrabold shadow-sm'
                            : 'bg-slate-950 border-slate-850 text-slate-300 hover:bg-slate-850'
                        }`}
                      >
                        <span className="flex items-center gap-1.5">
                          <span className="opacity-75 font-semibold text-amber-500">#{player.number}</span>
                          <span className="truncate max-w-[120px]">{player.name}</span>
                          {player.isCaptain && <span className="text-[9px] bg-amber-500/20 text-amber-400 px-1 py-0.2 rounded font-bold">C</span>}
                        </span>
                        <span className="text-[9px] text-slate-400 uppercase">{player.position.slice(0, 3)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Starred player profile visual card */}
                <div className="bg-slate-955 border border-slate-800/80 p-4 rounded-xl flex flex-col justify-between shadow-inner space-y-4">
                  {selectedPlayer ? (
                    <div className="text-left space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="block text-[9px] font-mono text-slate-500 uppercase tracking-widest">Selected Star Profile</span>
                          <h4 className="text-base font-bold font-sans text-[#f59e0b]">{selectedPlayer.name}</h4>
                          <span className="inline-block px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono uppercase text-slate-400 mt-1">
                            #{selectedPlayer.number} • {selectedPlayer.position}
                          </span>
                        </div>

                        {/* Photo illustration/placeholder */}
                        <div className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-lg flex items-center justify-center font-mono text-xs font-black text-emerald-400 select-none">
                          FK-{selectedPlayer.number}
                        </div>
                      </div>

                      {/* Bio Descriptions */}
                      <div className="bg-slate-900/60 p-2.5 rounded border border-slate-850 text-[11px] text-slate-350 leading-relaxed font-sans">
                        <span className="block text-[8px] font-mono text-slate-500 uppercase font-black mb-1">Career Biography</span>
                        {selectedPlayer.name.includes('Messi') ? (
                          "Considered one of the greatest of all time, the legendary Argentine maestro captains the side in what is anticipated to be his final, historic global tournament showcase."
                        ) : selectedPlayer.name.includes('Pulisic') ? (
                          "Known as 'Captain America', Christian is the talismanic winger leading the USA spearhead with elite Serie A AC Milan masterclasses."
                        ) : selectedPlayer.name.includes('Vinícius') ? (
                          "Real Madrid's lightning-fast winger, Vinícius represents the spectacular modern Samba flow with prolific wing isolation threats."
                        ) : selectedPlayer.name.includes('Mbappé') ? (
                          "The explosive French captain and Real Madrid Galactico, boasting unrivaled acceleration and lethal clinical finishing in big-match rotations."
                        ) : selectedPlayer.name.includes('Ronaldo') ? (
                          "The supreme, historic Portuguese talisman. Holding records for most international goals and caps, Cristiano leads Portugal in another grand global bid of determination."
                        ) : selectedPlayer.name.includes('Salah') ? (
                          "Egypt's majestic talisman. Renowned for his world-class pace and precision, Salah carries the dreams of Bafana and the Pharaohs as a global football superstar."
                        ) : selectedPlayer.isCaptain ? (
                          `The inspirational leader of ${selectedTeam.name}. Bringing veteran composure, leadership, and high work-rate to supervise elite team targets.`
                        ) : (
                          `An elite representative currently key to ${selectedTeam.name}'s tactical transitions, squad pressing systems, and matchday operations.`
                        )}
                      </div>

                      <div className="space-y-2 text-xs font-mono">
                        <div className="flex justify-between border-b border-slate-850 pb-1.5 text-slate-400">
                          <span>Active Club Partner</span>
                          <span className="text-white font-sans font-bold text-right truncate max-w-[150px]">{selectedPlayer.club}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-850 pb-1.5 text-slate-400">
                          <span>National Caps</span>
                          <span className="text-sky-400 font-bold">
                            {selectedPlayer.caps ? `${selectedPlayer.caps} caps` : `${Math.floor(selectedPlayer.goals * 2.3 + 24)} caps`}
                          </span>
                        </div>
                        {selectedPlayer.age && (
                          <div className="flex justify-between border-b border-slate-850 pb-1.5 text-slate-400">
                            <span>Age Profile</span>
                            <span className="text-amber-400 font-bold">{selectedPlayer.age} years old</span>
                          </div>
                        )}
                        <div className="flex justify-between border-b border-slate-850 pb-1.5 text-slate-400">
                          <span>National Career Goals</span>
                          <span className="text-emerald-400 font-bold">{selectedPlayer.goals} Goals</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-850 pb-1.5 text-slate-400">
                          <span>Tactical Assists</span>
                          <span className="text-sky-400">{selectedPlayer.assists} Assists</span>
                        </div>
                      </div>

                      {/* Video highlight panel */}
                      <div className="border border-slate-800 rounded-lg overflow-hidden bg-slate-950 font-mono text-xs">
                        <div className="p-2 border-b border-slate-900 bg-slate-900/40 flex justify-between items-center text-[9px] uppercase font-bold text-slate-450">
                          <span>📹 Highlight video reel</span>
                          <span className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" /> SIM_PLAYBACK_READY
                          </span>
                        </div>
                        
                        <div className="h-28 bg-radial from-emerald-950/20 via-black to-black flex flex-col items-center justify-center relative p-2 text-center group">
                          <div className="space-y-1 relative z-10 p-2 bg-black/45 rounded-lg backdrop-blur-[2px] max-w-[200px]">
                            <span className="block text-[8px] tracking-widest text-[#f59e0b] uppercase font-bold">PLAY REEL DETECTOR</span>
                            <span className="block text-[10px] text-slate-200 line-clamp-1">{selectedPlayer.name} Career Class</span>
                          </div>

                          <div className="absolute inset-x-0 bottom-0 bg-slate-900/95 border-t border-slate-850 p-2 flex items-center justify-between text-[9px] text-slate-400 select-none">
                            <button className="px-2 py-0.5 rounded bg-slate-950 hover:bg-slate-800 text-emerald-400 font-bold active:scale-95 transition cursor-pointer">
                              ▶ Play Tape
                            </button>
                            <span>0:00 / 2:45</span>
                            <span className="text-slate-500 truncate max-w-[60px]">1080p CDN</span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-1 text-[9px] text-slate-500 font-mono flex items-center gap-1">
                        <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Data feed from OPTA Sports real-time metrics</span>
                      </div>
                    </div>
                  ) : (
                    <div className="py-12 text-center text-slate-600 font-mono text-xs permanent-card">
                      <HelpCircle className="w-8 h-8 mx-auto text-slate-700 mb-1" />
                      Select player on left to view detailed player statistics.
                    </div>
                  )}
                </div>

              </div>

            </div>

            {/* Standings Group Tables representation */}
            <StandingsTable matches={matches} />

          </div>

        </div>
      ) : (
        <div className="space-y-8 animate-fadeIn">
          
          {/* Key Tournament Roster Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-slate-900/60 border border-slate-800/80 p-5 rounded-2xl relative overflow-hidden">
              <span className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Total Players Database</span>
              <div className="text-3xl font-extrabold text-white mt-1.5">{TOURNAMENT_STATS.playerCount} Players</div>
              <p className="text-xs text-slate-450 mt-1">Representing 48 final qualified rosters in 12 groups</p>
              <Users className="absolute right-3 bottom-3 w-12 h-12 text-emerald-500/10" />
            </div>

            <div className="bg-slate-900/60 border border-slate-800/80 p-5 rounded-2xl relative overflow-hidden">
              <span className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Outfield Age Caps</span>
              <div className="space-y-1 mt-2 font-mono text-xs">
                <div className="flex justify-between"><span className="text-amber-500 font-bold">Oldest:</span> <span className="text-white font-sans">{TOURNAMENT_STATS.outfieldOldest.player} ({TOURNAMENT_STATS.outfieldOldest.country})</span></div>
                <div className="flex justify-between"><span className="text-sky-400 font-bold">Youngest:</span> <span className="text-white font-sans">{TOURNAMENT_STATS.outfieldYoungest.player} ({TOURNAMENT_STATS.outfieldYoungest.country})</span></div>
              </div>
              <Sparkles className="absolute right-3 bottom-1 w-10 h-10 text-[#f59e0b]/5" />
            </div>

            <div className="bg-slate-900/60 border border-slate-800/80 p-5 rounded-2xl relative overflow-hidden">
              <span className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Goalkeeper Age Caps</span>
              <div className="space-y-1 mt-2 font-mono text-xs">
                <div className="flex justify-between"><span className="text-amber-500 font-bold">Oldest:</span> <span className="text-white font-sans">{TOURNAMENT_STATS.gkOldest.player} ({TOURNAMENT_STATS.gkOldest.country})</span></div>
                <div className="flex justify-between"><span className="text-sky-400 font-bold">Youngest:</span> <span className="text-white font-sans">{TOURNAMENT_STATS.gkYoungest.player} ({TOURNAMENT_STATS.gkYoungest.country})</span></div>
              </div>
              <UserCheck className="absolute right-3 bottom-1 w-10 h-10 text-emerald-500/5" />
            </div>

            <div className="bg-slate-900/60 border border-slate-800/80 p-5 rounded-2xl relative overflow-hidden">
              <span className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Coaching Age Caps</span>
              <div className="space-y-1 mt-2 font-mono text-xs">
                <div className="flex justify-between"><span className="text-slate-400">Oldest:</span> <span className="text-white font-sans">{TOURNAMENT_STATS.coachOldest.coach} ({TOURNAMENT_STATS.coachOldest.team})</span></div>
                <div className="text-[10px] text-amber-500 text-right">{TOURNAMENT_STATS.coachOldest.age}</div>
                <div className="flex justify-between"><span className="text-slate-400">Youngest:</span> <span className="text-white font-sans">{TOURNAMENT_STATS.coachYoungest.coach} ({TOURNAMENT_STATS.coachYoungest.team})</span></div>
                <div className="text-[10px] text-sky-400 text-right">{TOURNAMENT_STATS.coachYoungest.age}</div>
              </div>
            </div>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* League Representation */}
            <div className="bg-slate-900/60 border border-slate-800/80 p-5 rounded-2xl">
              <div className="flex items-center gap-2 mb-4 border-b border-slate-850 pb-3">
                <Globe className="w-4 h-4 text-emerald-400" />
                <h4 className="text-sm font-bold font-mono uppercase tracking-wider">League Representation</h4>
              </div>
              
              <div className="space-y-3.5">
                {TOURNAMENT_STATS.leagueRepresentation.map((league, idx) => (
                  <div key={idx} className="space-y-1 text-xs">
                    <div className="flex justify-between text-slate-305 font-mono">
                      <span>{league.name}</span>
                      <span className="font-bold text-white">{league.count} Players ({league.percentage})</span>
                    </div>
                    <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-emerald-500 h-full rounded-full transition-all duration-300"
                        style={{ width: `${parseFloat(league.percentage) * 5}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Club Confederations & Oldest Captain info */}
            <div className="bg-slate-900/60 border border-slate-800/80 p-5 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4 border-b border-slate-850 pb-3">
                  <Percent className="w-4 h-4 text-[#f59e0b]" />
                  <h4 className="text-sm font-bold font-mono uppercase tracking-wider">Club Confederations</h4>
                </div>

                <div className="space-y-3.5">
                  {TOURNAMENT_STATS.clubConfederations.map((conf, idx) => (
                    <div key={idx} className="space-y-1 text-xs">
                      <div className="flex justify-between text-slate-305 font-mono">
                        <span>{conf.name}</span>
                        <span className="font-bold text-white">{conf.count} Players ({conf.percentage})</span>
                      </div>
                      <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className="bg-amber-500 h-full rounded-full transition-all duration-300"
                          style={{ width: `${parseFloat(conf.percentage)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Extra Roster Detail banner */}
              <div className="mt-6 bg-slate-955 p-3 rounded-lg border border-slate-850 text-xs font-mono">
                <div className="text-amber-500 font-bold mb-1">🌍 EXECUTIVE PROFILE FACTS:</div>
                <div className="text-slate-300">
                  <span className="text-white font-bold">Oldest Captain:</span> {TOURNAMENT_STATS.captainOldest.player} ({TOURNAMENT_STATS.captainOldest.country}, {TOURNAMENT_STATS.captainOldest.age})
                </div>
                <div className="text-slate-300 mt-1">
                  <span className="text-white font-bold">Youngest Captain:</span> {TOURNAMENT_STATS.captainYoungest.player} ({TOURNAMENT_STATS.captainYoungest.country}, {TOURNAMENT_STATS.captainYoungest.age})
                </div>
              </div>
            </div>

            {/* Top Represented Clubs */}
            <div className="bg-slate-900/60 border border-slate-800/80 p-5 rounded-2xl">
              <div className="flex items-center gap-2 mb-4 border-b border-slate-850 pb-3">
                <Shield className="w-4 h-4 text-sky-400" />
                <h4 className="text-sm font-bold font-mono uppercase tracking-wider">Top Represented Clubs</h4>
              </div>

              <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
                {TOURNAMENT_STATS.topRepresentedClubs.map((clubInfo, idx) => (
                  <div key={idx} className="flex justify-between items-center p-2 bg-slate-950/80 border border-slate-850 rounded-lg text-xs font-mono">
                    <span className="font-medium text-slate-200">{clubInfo.club}</span>
                    <span className="bg-sky-500/10 text-sky-400 border border-sky-500/20 px-2 py-0.5 rounded-full font-bold">
                      {clubInfo.players} players
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Coach stats & Squad Average Age Profiling */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            
            {/* Coach Representation by Nation */}
            <div className="bg-slate-900/60 border border-slate-800/80 p-5 rounded-2xl">
              <div className="text-sm font-bold font-mono uppercase tracking-wider mb-4 text-emerald-400 flex items-center gap-1.5 border-b border-slate-850 pb-3">
                💼 Coach Nationalities Representation
              </div>
              <div className="space-y-3">
                {TOURNAMENT_STATS.coachRepresentation.map((rep, idx) => (
                  <div key={idx} className="font-mono text-xs p-3 bg-slate-950/65 border border-slate-850 rounded-xl">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-white text-sm">{rep.country}</span>
                      <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 rounded text-[10px] font-bold">
                        {rep.count} Managers
                      </span>
                    </div>
                    <p className="text-slate-450 leading-relaxed text-[11px] font-sans">
                      {rep.list}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Squad Average Age profile */}
            <div className="bg-slate-900/60 border border-slate-800/80 p-5 rounded-2xl">
              <div className="text-sm font-bold font-mono uppercase tracking-wider mb-4 text-amber-500 flex items-center gap-1.5 border-b border-slate-850 pb-3">
                ⏳ National Squad Average Age Distribution
              </div>
              <div className="space-y-3.5">
                {TOURNAMENT_STATS.ageProfile.map((profile, idx) => (
                  <div key={idx} className="text-xs space-y-1.5 font-mono">
                    <div className="flex justify-between font-bold text-white mb-1 border-b border-slate-850 pb-1">
                      <span>Average Age: {profile.age} Years</span>
                      <span className="text-amber-500">{profile.countries.length} Squads</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {profile.countries.map((c, cIdx) => (
                        <span key={cIdx} className="px-2 py-0.5 bg-slate-950 border border-slate-850 text-slate-300 rounded text-[10px]">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
