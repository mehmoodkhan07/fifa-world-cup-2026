/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Player {
  id: string;
  name: string;
  number: number;
  position: 'Goalkeeper' | 'Defender' | 'Midfielder' | 'Forward';
  club: string;
  goals: number;
  assists: number;
  caps?: number;
  age?: number;
  birthDate?: string;
  isCaptain?: boolean;
  image?: string;
}

export interface Team {
  id: string;
  name: string;
  code: string; // e.g. USA, BRA
  flag: string; // Emoji or SVG path
  group: string; // A - L (48 teams in 12 groups of 4!)
  coach: string;
  ranking: number;
  participations: number;
  squad: Player[];
  description: string;
}

export interface MatchEvent {
  id?: string;
  time?: number; // Minute
  minute?: number; // Minute fallback
  type: 'goal' | 'yellow' | 'red' | 'sub' | 'penalty';
  player: string;
  detail?: string; // Assist or sub details
  teamId?: string;
}

export interface Match {
  id: string;
  homeTeam: Team;
  awayTeam: Team;
  homeScore: number;
  awayScore: number;
  status: 'scheduled' | 'live' | 'completed';
  minute?: number;
  dateTime: string; // ISO string
  venue: string;
  city: string;
  group: string;
  stage: string;
  events?: MatchEvent[];
  videoStreamUrl?: string;
}

export interface Comment {
  id: string;
  matchId: string;
  username: string;
  avatar: string;
  text: string;
  timestamp: string;
  likes: number;
}

export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  image: string;
  category: string;
  publishedAt?: string;
  date?: string;
  author: string;
  readTime?: string;
  tags?: string[];
}

export interface Seat {
  id: string;
  row: string;
  number: number;
  category: 'VIP' | 'Category 1' | 'Category 2' | 'Category 3';
  price: number;
  status: 'available' | 'sold' | 'selected';
}

export interface Stadium {
  id: string;
  name: string;
  city: string;
  country: 'USA' | 'Canada' | 'Mexico';
  capacity: number;
  image?: string;
  coordinates?: string;
  sections?: {
    [name: string]: Seat[];
  };
}

export interface SystemMetric {
  timestamp: string;
  cpuUsage: number;
  memoryUsage: number;
  activeUsers: number;
  requestRate: number; // req/sec
  cdnCacheHitRatio: number; // percentage
  errorRate5xx: number; // percentage
}
