/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Terminal, Eye, Copy, Check, Info, FileCode, RefreshCw, Send, Globe } from 'lucide-react';
import { MATCHES, TEAMS, ARTICLES } from '../data/worldCupData';
import { useMatchFeed } from '../hooks/useMatchFeed';

export default function SeoApiInspector() {
  const { matches } = useMatchFeed();
  const [copied, setCopied] = useState(false);
  const [selectedMatchId, setSelectedMatchId] = useState(matches[0]?.id || 'match-1');
  const selectedMatch = matches.find(m => m.id === selectedMatchId) || matches[0] || MATCHES[0];

  // Interactive Google Search mock Preview state
  const [metaTitle, setMetaTitle] = useState('');
  const [metaDesc, setMetaDesc] = useState('');

  // Dynamically sync meta values when chosen match updates safely
  React.useEffect(() => {
    setMetaTitle(`${selectedMatch.homeTeam.name} vs ${selectedMatch.awayTeam.name} – FIFA World Cup 2026 Live Stream`);
    setMetaDesc(`Watch ${selectedMatch.homeTeam.name} take on ${selectedMatch.awayTeam.name} live in the stage rotation of FIFA World Cup 2026. Kickoff at ${selectedMatch.dateTime.substring(11,16)} UTC.`);
  }, [selectedMatchId, selectedMatch.homeTeam.id, selectedMatch.awayTeam.id]);

  // API sandbox test states
  const [apiEndpoint, setApiEndpoint] = useState('GET /api/matches/upcoming');
  const [apiResponse, setApiResponse] = useState<any>({
    instruction: 'Click "Run API Endpoint Session" to execute local REST mock handler.'
  });
  const [apiLoading, setApiLoading] = useState(false);

  // Dynamic schema.org JSON-LD generator representing matches
  const jsonLdCode = `{
  "@context": "https://schema.org",
  "@type": "BroadcastEvent",
  "name": "${selectedMatch.homeTeam.name} vs ${selectedMatch.awayTeam.name} – FIFA World Cup 2026",
  "description": "Live match broadcast of ${selectedMatch.homeTeam.name} vs ${selectedMatch.awayTeam.name}, FIFA World Cup 2026 – Group Stage.",
  "isLiveBroadcast": true,
  "startDate": "${selectedMatch.dateTime}",
  "broadcastOfEvent": {
    "@type": "SportsEvent",
    "name": "${selectedMatch.homeTeam.name} vs ${selectedMatch.awayTeam.name}",
    "competitor": [
      { "@type": "SportsTeam", "name": "${selectedMatch.homeTeam.name}" },
      { "@type": "SportsTeam", "name": "${selectedMatch.awayTeam.name}" }
    ],
    "startDate": "${selectedMatch.dateTime}",
    "location": {
      "@type": "Place",
      "name": "${selectedMatch.venue}",
      "address": "${selectedMatch.city}"
    }
  }
}`;

  const handleCopyJson = () => {
    navigator.clipboard.writeText(jsonLdCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Run mock routes simulation
  const handleRunApi = () => {
    setApiLoading(true);
    setTimeout(() => {
      setApiLoading(false);
      if (apiEndpoint === 'GET /api/matches/upcoming') {
        const upcoming = matches.filter(m => m.status === 'scheduled');
        setApiResponse(upcoming.map(m => ({
          id: m.id,
          homeTeam: m.homeTeam.name,
          awayTeam: m.awayTeam.name,
          startTime: m.dateTime,
          stadium: m.venue,
          group: m.group
        })));
      } else if (apiEndpoint === 'GET /api/match/{id}/score') {
        setApiResponse({
          id: selectedMatch.id,
          homeScore: selectedMatch.homeScore,
          awayScore: selectedMatch.awayScore,
          minute: selectedMatch.minute || 73,
          status: selectedMatch.status,
          venue: selectedMatch.venue
        });
      } else if (apiEndpoint === 'GET /api/team/{id}') {
        setApiResponse({
          id: selectedMatch.homeTeam.id,
          name: selectedMatch.homeTeam.name,
          code: selectedMatch.homeTeam.code,
          ranking: selectedMatch.homeTeam.ranking,
          group: selectedMatch.homeTeam.group,
          coach: selectedMatch.homeTeam.coach,
          squadCount: selectedMatch.homeTeam.squad.length
        });
      } else if (apiEndpoint === 'POST /api/user/favorite') {
        setApiResponse({
          status: 'success',
          userId: 'usr-9395',
          teamId: selectedMatch.homeTeam.id,
          updatedFavorites: [selectedMatch.homeTeam.id],
          timestamp: new Date().toISOString()
        });
      } else if (apiEndpoint === 'POST /api/comments') {
        setApiResponse({
          id: 'comment-' + Math.floor(Math.random() * 10000),
          matchId: selectedMatch.id,
          userId: 'usr-mehmood',
          text: 'Fascinating positioning on the wing!',
          status: 'approved_by_auto_moderator',
          timestamp: new Date().toISOString()
        });
      }
    }, 700);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 text-white text-left">
      
      {/* Title Header */}
      <div className="border-b border-slate-800 pb-5 mb-6">
        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-sky-500/10 text-sky-400 text-xs font-mono font-bold rounded border border-sky-500/20 mb-2 uppercase">
          <Globe className="w-3.5 h-3.5" /> Structured Schema & REST Contracts
        </div>
        <h2 id="seo-api-title" className="text-2xl md:text-3xl font-bold tracking-tight">
          SEO Audit Engine & Live API Sandbox
        </h2>
        <p className="text-slate-400 text-xs mt-1">
          Verify JSON-LD structured schemas, customize simulated Google Search Meta previews, and inspect core REST endpoints in real-time.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Hand: Schema.org structured data visual (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* 1. Schema.org JSON-LD Structured block previewer */}
          <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl">
            <div className="flex justify-between items-center mb-3">
              <div>
                <span className="block text-xs font-mono font-bold tracking-widest text-[#f59e0b] uppercase">
                  Schema.org JSON-LD Structure
                </span>
                <p className="text-[10px] text-slate-400">Generates BroadcastEvent & SportsEvent tags for rich snippets.</p>
              </div>

              <div className="flex items-center gap-2">
                {/* Selector */}
                <select
                  value={selectedMatchId}
                  onChange={(e) => {
                    setSelectedMatchId(e.target.value);
                  }}
                  className="bg-slate-950 text-xs border border-slate-800 text-slate-300 rounded px-2 py-1 font-mono focus:outline-none focus:border-slate-600"
                >
                  {matches.map(m => (
                    <option key={m.id} value={m.id}>{m.homeTeam.code} vs {m.awayTeam.code}</option>
                  ))}
                </select>

                <button
                  onClick={handleCopyJson}
                  className="p-1 px-2 text-xs font-mono bg-slate-800 hover:bg-slate-700/80 border border-slate-700 rounded text-slate-300 flex items-center gap-1 cursor-pointer"
                  title="Copy structured schema payload"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <pre className="bg-slate-950 p-4 rounded-lg text-[10px] sm:text-xs font-mono text-emerald-400 overflow-x-auto select-all max-h-[350px] border border-slate-900 text-left">
              <code>{jsonLdCode}</code>
            </pre>
          </div>

          {/* 2. SEO Meta tags character validation inspector - With Google Search Preview UI */}
          <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl space-y-4">
            <div>
              <span className="block text-xs font-mono font-bold tracking-widest text-[#f59e0b] uppercase">
                Google Search Engine Listing previewer
              </span>
              <p className="text-[10px] text-slate-40 capacity mt-0.5">Edit below tags. Evaluates meta length budgets against Yoast SEO directives.</p>
            </div>

            {/* Simulated Search card box */}
            <div className="bg-white p-3.5 rounded-lg text-left shadow-sm border border-slate-205">
              <span className="block text-xs font-mono text-slate-500 font-medium">https://fifa2026.portal.com/match/{selectedMatch.id}</span>
              
              <h4 className="text-blue-800 text-sm font-semibold hover:underline mt-0.5 max-w-md line-clamp-1 truncate">
                {metaTitle || 'Please enter description'}
              </h4>
              
              <p className="text-xs text-slate-600 mt-1 max-w-lg leading-snug font-sans truncate-2-lines">
                {metaDesc || 'Please enter detailed meta description to display snippet.'}
              </p>
            </div>

            {/* Inputs & budget evaluations */}
            <div className="space-y-3 pt-3 border-t border-slate-800 text-xs font-mono">
              <div className="space-y-1">
                <div className="flex justify-between text-slate-450 text-[11px]">
                  <span>Meta Title Tag ({metaTitle.length}/60 Chars max budget)</span>
                  <span className={metaTitle.length <= 60 ? 'text-emerald-400 font-bold' : 'text-rose-400'}>
                    {metaTitle.length <= 60 ? '✓ Optimial' : '⚠️ Too Long'}
                  </span>
                </div>
                <input
                  type="text"
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                  className="w-full bg-slate-950 text-xs text-slate-200 border border-slate-800 rounded px-2.5 py-1.5 focus:outline-none focus:border-slate-700 text-left"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-slate-450 text-[11px]">
                  <span>Meta Description Snippet ({metaDesc.length}/155 Chars max budget)</span>
                  <span className={metaDesc.length <= 155 ? 'text-emerald-400 font-bold' : 'text-rose-400'}>
                    {metaDesc.length <= 155 ? '✓ Optimial' : '⚠️ Too Long'}
                  </span>
                </div>
                <textarea
                  value={metaDesc}
                  rows={2}
                  onChange={(e) => setMetaDesc(e.target.value)}
                  className="w-full bg-slate-950 text-xs text-slate-200 border border-slate-800 rounded px-2.5 py-1.5 focus:outline-none focus:border-slate-700 text-left resize-none"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right Hand: REST API request builder & Sandbox (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          
          <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl">
            <div className="flex justify-between items-center mb-3">
              <div>
                <span className="block text-xs font-mono font-bold tracking-widest text-[#f59e0b] uppercase">
                  Interactive REST Endpoints tester
                </span>
                <p className="text-[10px] text-slate-400">Trigger simulated API endpoints to verify raw JSON responses.</p>
              </div>

              <span className="text-[9px] text-emerald-400 font-mono font-semibold px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 uppercase">
                REST Sandbox
              </span>
            </div>

            {/* Select method */}
            <div className="flex gap-2.5 mb-4">
              <select
                value={apiEndpoint}
                onChange={(e) => setApiEndpoint(e.target.value)}
                className="bg-slate-950 border border-slate-850 text-xs font-mono text-slate-350 rounded-lg px-3 py-2 flex-1 focus:outline-none focus:border-slate-700 text-left"
              >
                <option value="GET /api/matches/upcoming">GET /api/matches/upcoming</option>
                <option value="GET /api/match/{id}/score">GET /api/match/{selectedMatch.homeTeam.code.toLowerCase()}/score</option>
                <option value="GET /api/team/{id}">GET /api/team/{selectedMatch.homeTeam.code.toLowerCase()}</option>
                <option value="POST /api/user/favorite">POST /api/user/favorite</option>
                <option value="POST /api/comments">POST /api/comments (Censorship filter)</option>
              </select>

              <button
                onClick={handleRunApi}
                disabled={apiLoading}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {apiLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Terminal className="w-4 h-4" />}
                <span>Execute</span>
              </button>
            </div>

            {/* Output screen */}
            <pre className="bg-slate-950 p-4 rounded-lg text-xs font-mono text-indigo-400 overflow-x-auto max-h-[300px] border border-slate-900 select-all text-left">
              <code>{JSON.stringify(apiResponse, null, 2)}</code>
            </pre>

            {/* Detail explanation overlay */}
            <div className="mt-4 p-3 bg-slate-950/80 border border-slate-850 rounded-lg text-[11px] text-slate-400 flex items-start gap-2 max-w-lg leading-relaxed font-sans">
              <Info className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <p>
                  API requests are proxied via custom load-balancers caching common responses. Writing real integration endpoints ensures top performance when serving millions of active clients.
                </p>
              </div>
            </div>
          </div>

          {/* Sitemaps Hreflang index view */}
          <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl">
            <span className="block text-xs font-mono font-bold tracking-widest text-[#f59e0b] uppercase mb-2">
              Google Sitemap XML Localizer
            </span>
            <p className="text-[11px] text-slate-400 mb-2 leading-normal">
              Below XML metadata demonstrates `hreflang` translation mappings submitted to Google Search Console to avoid canonical duplications:
            </p>

            <pre className="bg-slate-950 p-3 rounded-lg text-[10px] font-mono text-slate-450 overflow-x-auto max-h-[140px] border border-slate-900 text-left">
{`<!-- XML hreflang alternative mappings index -->
<url>
  <loc>https://fifa2026.com/en/match/${selectedMatch.id}</loc>
  <xhtml:link rel="alternate" hreflang="es" href="https://fifa2026.com/es/match/${selectedMatch.id}"/>
  <xhtml:link rel="alternate" hreflang="fr" href="https://fifa2026.com/fr/match/${selectedMatch.id}"/>
  <xhtml:link rel="alternate" hreflang="en" href="https://fifa2026.com/en/match/${selectedMatch.id}"/>
</url>`}
            </pre>
          </div>

        </div>

      </div>

    </div>
  );
}
