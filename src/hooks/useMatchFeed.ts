import { useState, useEffect } from 'react';
import { Match, MatchEvent } from '../types';
import { MATCHES } from '../data/worldCupData';

// Singleton global matches state and subscription list
let globalMatches: Match[] = [...MATCHES];
const listeners = new Set<(matches: Match[]) => void>();

// Helper to calculate status strictly based on real scheduler time:
// Today is June 2nd, 2026. The World Cup begins on June 12th, 2026.
// Any match whose scheduled time is in the future remains strictly 'scheduled'.
const getStatusByTime = (matchTimeStr: string): { status: 'scheduled' | 'live' | 'completed'; minute?: number; homeScore: number; awayScore: number } => {
  const matchDate = new Date(matchTimeStr);
  const now = new Date(); // Mocked or real current time in 2026-06-02

  const timeDiffMs = now.getTime() - matchDate.getTime();
  const MATCH_DURATION_MS = 105 * 60 * 1000; // 90 mins plus halftime break/injury time

  if (timeDiffMs < 0) {
    // Match is in the future relative to current clock
    return { status: 'scheduled', homeScore: 0, awayScore: 0 };
  } else if (timeDiffMs >= 0 && timeDiffMs <= MATCH_DURATION_MS) {
    // Current time is during the match window
    const elapsedMinutes = Math.floor(timeDiffMs / (60 * 1000));
    const normalizedMinute = Math.min(elapsedMinutes, 90);
    return { status: 'live', minute: normalizedMinute, homeScore: 0, awayScore: 0 };
  } else {
    // Match was in the past relative to current clock
    return { status: 'completed', homeScore: 2, awayScore: 1 }; // Default mock score for finished past games
  }
};

// Align all initial matches with actual calendar clock on launch
globalMatches = globalMatches.map(m => {
  const timelyState = getStatusByTime(m.dateTime);
  return {
    ...m,
    status: timelyState.status,
    minute: timelyState.minute,
    homeScore: m.homeScore || timelyState.homeScore,
    awayScore: m.awayScore || timelyState.awayScore,
    events: m.events || []
  };
});

// Helper to broadcast state changes to all components listening to the feed
const updateGlobalMatches = (newMatches: Match[]) => {
  globalMatches = newMatches;
  listeners.forEach(listener => listener(globalMatches));
};

// Simulation background interval controller
let simulationInterval: NodeJS.Timeout | null = null;

const startSimulation = () => {
  if (simulationInterval) return;

  simulationInterval = setInterval(() => {
    const now = new Date();
    const updated = globalMatches.map((match) => {
      const timelyState = getStatusByTime(match.dateTime);

      // If the calendar says it should still be scheduled, keep it scheduled. No fake live overrides.
      if (timelyState.status === 'scheduled') {
        return {
          ...match,
          status: 'scheduled' as const,
          minute: undefined,
          homeScore: 0,
          awayScore: 0
        };
      }

      // If it should be completed
      if (timelyState.status === 'completed' && match.status !== 'completed') {
        return {
          ...match,
          status: 'completed' as const,
          minute: 90
        };
      }

      // If active under live window, increment minutes dynamically
      if (timelyState.status === 'live') {
        const timeDiffMs = now.getTime() - new Date(match.dateTime).getTime();
        const currentMinute = Math.min(Math.floor(timeDiffMs / (60 * 1000)), 90);
        let homeScore = match.homeScore;
        let awayScore = match.awayScore;
        let events = match.events ? [...match.events] : [];

        // Occasional goal event simulation during live execution
        if (Math.random() < 0.05 && currentMinute < 90) {
          const isHome = Math.random() > 0.5;
          const scoringTeam = isHome ? match.homeTeam : match.awayTeam;
          const scoringSquad = scoringTeam.squad || [];
          const activePlayer = scoringSquad.length > 0
            ? scoringSquad[Math.floor(Math.random() * scoringSquad.length)]
            : { name: 'Player', number: 10 };

          if (isHome) homeScore += 1;
          else awayScore += 1;

          events.unshift({
            id: `ev-${match.id}-${Date.now()}`,
            time: currentMinute,
            type: 'goal',
            player: activePlayer.name,
            detail: 'Superb finish into the back of the net!',
            teamId: scoringTeam.id
          });
        }

        return {
          ...match,
          status: 'live' as const,
          minute: currentMinute,
          homeScore,
          awayScore,
          events
        };
      }

      return match;
    });

    updateGlobalMatches(updated);
  }, 10000); // 10 second clock cycle check
};

// Initial starting trigger
startSimulation();

export function useMatchFeed() {
  const [matches, setMatchesState] = useState<Match[]>(() => globalMatches);

  useEffect(() => {
    // Add current listener instance to subscribers list
    const listener = (updatedMatches: Match[]) => {
      setMatchesState(updatedMatches);
    };
    listeners.add(listener);

    // Make sure simulation remains alive on module scope
    startSimulation();

    return () => {
      listeners.delete(listener);
    };
  }, []);

  // Exposes global setter that coordinates edits instantly on other viewers
  const setMatches = (updater: Match[] | ((prev: Match[]) => Match[])) => {
    const nextMatches = typeof updater === 'function' ? updater(globalMatches) : updater;
    updateGlobalMatches(nextMatches);
  };

  return { matches, setMatches };
}
