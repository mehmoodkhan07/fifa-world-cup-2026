/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Vote, Send, MessageSquare, ThumbsUp, Heart, Share2, HelpCircle, AlertCircle, Sparkles, Filter } from 'lucide-react';

interface PollItem {
  id: string;
  question: string;
  options: { label: string; votes: number; text: string }[];
  totalVotes: number;
  userVoted: number | null;
}

interface ForumTopic {
  id: string;
  title: string;
  category: string;
  author: string;
  replies: number;
  likes: number;
  timestamp: string;
  pinned?: boolean;
}

interface SocialPost {
  id: string;
  username: string;
  handle: string;
  content: string;
  image?: string;
  likes: number;
  hearts: number;
  refreshed: boolean;
  timestamp: string;
}

export default function CommunityHub() {
  const [activeTab, setActiveTab] = useState<'wall' | 'polls' | 'forum'>('wall');

  // Interactive Poll storage
  const [polls, setPolls] = useState<PollItem[]>([
    {
      id: 'poll-1',
      question: 'Which host country will advance furthest in the knockout stages?',
      options: [
        { label: 'USA', votes: 1420, text: '🇺🇸 United States' },
        { label: 'MEX', votes: 1210, text: '🇲🇽 Mexico' },
        { label: 'CAN', votes: 850, text: '🇨🇦 Canada' },
        { label: 'NONE', votes: 210, text: 'No host advances' }
      ],
      totalVotes: 3690,
      userVoted: null
    },
    {
      id: 'poll-2',
      question: 'Who is your absolute favorite to win the Golden Ball award in 2026?',
      options: [
        { label: 'Kylian Mbappé', votes: 2450, text: '🇫🇷 Kylian Mbappé' },
        { label: 'Vinícius Júnior', votes: 2110, text: '🇧🇷 Vinícius Júnior' },
        { label: 'Jude Bellingham', votes: 1840, text: '🏴󠁧󠁢󠁥󠁮󠁧󠁿 Jude Bellingham' },
        { label: 'Lionel Messi', votes: 3100, text: '🇦🇷 Lionel Messi (The Last Dance)' }
      ],
      totalVotes: 9500,
      userVoted: null
    }
  ]);

  // Forum Q&A threads
  const [forumTopics, setForumTopics] = useState<ForumTopic[]>([
    { id: 'topic-1', title: '🎫 VIP MetLife seat coordinates: Will row C have clear pitch projection views?', category: 'Tickets', author: 'Sander_C99', replies: 28, likes: 45, timestamp: '12 mins ago', pinned: true },
    { id: 'topic-2', title: '🧠 Pochettino tactical formations: Shifting to 3-4-3 under double-pivot guidelines?', category: 'Tactics', author: 'USA_Presser', replies: 84, likes: 120, timestamp: '1 hour ago', pinned: true },
    { id: 'topic-3', title: '✈️ High-concurrency transport: Best routes from Los Angeles SoFi to regional venues?', category: 'Travel', author: 'FanGlobetrotter', replies: 15, likes: 22, timestamp: '2 hours ago' },
    { id: 'topic-4', title: '📡 Low-latency WebRTC streams: Is the local 4K feed truly zero-buffering?', category: 'Broadcast', author: 'Devops_Al', replies: 41, likes: 73, timestamp: '4 hours ago' }
  ]);

  // New Topic Form states
  const [newTopicTitle, setNewTopicTitle] = useState('');
  const [newTopicCategory, setNewTopicCategory] = useState('Tactics');

  // Social Fan Wall postings
  const [socialWall, setSocialWall] = useState<SocialPost[]>([
    {
      id: 'post-1',
      username: 'Sarah Jenkins',
      handle: '@sarah_writes_group',
      content: 'Just arrived at Vancouver BC Place! The acoustic treatment is unreal. The vibe is starting to feel incredibly massive. 🍁⚽ #FIFAWorldCup #Vancouver2026 #FootballIsHome',
      image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=800',
      likes: 342,
      hearts: 182,
      refreshed: false,
      timestamp: '5 mins ago'
    },
    {
      id: 'post-2',
      username: 'Carlos Delgado',
      handle: '@azteca_proud',
      content: 'The energy outside Estadio Azteca tonight is absolute magic. The new LED lighting strips are piercing the cloud ceiling! Prepping ourselves for the ultimate co-host fixture opener. 🇲🇽🔥',
      image: 'https://images.unsplash.com/photo-1540747737956-378724044282?auto=format&fit=crop&q=80&w=800',
      likes: 812,
      hearts: 549,
      refreshed: false,
      timestamp: '25 mins ago'
    },
    {
      id: 'post-3',
      username: 'David Mercer',
      handle: '@stadiums_expert',
      content: 'Evaluating the MetLife Stadium transit loops today. Traffic flow algorithms indicate an expected 14% scheduling latency decrease during game day intervals thanks to the new monorail lines!',
      likes: 89,
      hearts: 31,
      refreshed: false,
      timestamp: '53 mins ago'
    }
  ]);

  // Personal user post form state
  const [userPostText, setUserPostText] = useState('');

  // Handle fan poll votings
  const handleVote = (pollId: string, optionIndex: number) => {
    setPolls(prev => prev.map(p => {
      if (p.id === pollId && p.userVoted === null) {
        const updatedOptions = [...p.options];
        updatedOptions[optionIndex] = {
          ...updatedOptions[optionIndex],
          votes: updatedOptions[optionIndex].votes + 1
        };
        return {
          ...p,
          options: updatedOptions,
          totalVotes: p.totalVotes + 1,
          userVoted: optionIndex
        };
      }
      return p;
    }));
  };

  // Submit new forum topic
  const handleCreateTopic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTopicTitle.trim()) return;

    const topic: ForumTopic = {
      id: 'topic-' + Date.now(),
      title: newTopicTitle,
      category: newTopicCategory,
      author: 'Executive_CoHost',
      replies: 0,
      likes: 1,
      timestamp: 'Just now'
    };

    setForumTopics(prev => [topic, ...prev]);
    setNewTopicTitle('');
  };

  // Like topic handler
  const handleLikeTopic = (topicId: string) => {
    setForumTopics(prev => prev.map(t => 
      t.id === topicId ? { ...t, likes: t.likes + 1 } : t
    ));
  };

  // Submit social fan wall post
  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userPostText.trim()) return;

    const post: SocialPost = {
      id: 'post-' + Date.now(),
      username: 'Sports Fan Club',
      handle: '@mehmood_executive',
      content: userPostText,
      likes: 1,
      hearts: 0,
      refreshed: false,
      timestamp: 'Just now'
    };

    setSocialWall(prev => [post, ...prev]);
    setUserPostText('');
  };

  const handleLikePost = (postId: string, type: 'likes' | 'hearts') => {
    setSocialWall(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          [type]: p[type] + 1
        };
      }
      return p;
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 text-white text-left">
      
      {/* Title Header */}
      <div className="border-b border-slate-800 pb-5 mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-xs font-mono font-bold rounded border border-emerald-500/20 mb-2 uppercase">
            <Users className="w-3.5 h-3.5" /> Worldwide fan matrix lobbies
          </div>
          <h2 id="community-hub-title" className="text-2xl md:text-3xl font-bold tracking-tight">
            Fan Zone & Community Hub
          </h2>
          <p className="text-slate-400 text-xs mt-1">
            Submit predictions to physical polls, start technical Q&A threads, and share live photos onto soccer grids.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex bg-slate-950 p-1 border border-slate-850 rounded-xl space-x-1 font-mono text-[11px] font-extrabold pb-1 sm:pb-0">
          <button
            onClick={() => setActiveTab('wall')}
            className={`px-3 py-1.5 rounded-lg border transition duration-150 cursor-pointer ${
              activeTab === 'wall'
                ? 'bg-emerald-600 border-emerald-500 text-white font-bold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Social Wall
          </button>
          <button
            onClick={() => setActiveTab('polls')}
            className={`px-3 py-1.5 rounded-lg border transition duration-150 cursor-pointer ${
              activeTab === 'polls'
                ? 'bg-emerald-600 border-emerald-500 text-white font-bold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Fan Polls
          </button>
          <button
            onClick={() => setActiveTab('forum')}
            className={`px-3 py-1.5 rounded-lg border transition duration-150 cursor-pointer ${
              activeTab === 'forum'
                ? 'bg-emerald-600 border-emerald-500 text-white font-bold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Forums & Q&A
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        
        {/* TAB 1: SOCIAL FAN WALL */}
        {activeTab === 'wall' && (
          <motion.div
            key="tab-wall"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left posting column (4 cols) */}
            <div className="lg:col-span-4 bg-slate-900/60 border border-slate-800 p-5 rounded-2xl space-y-4">
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold tracking-widest text-[#f59e0b] uppercase">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> Share your match coverage
              </div>
              
              <form onSubmit={handleCreatePost} className="space-y-4 text-left">
                <textarea
                  value={userPostText}
                  onChange={(e) => setUserPostText(e.target.value)}
                  placeholder="What is the atmosphere like at your regional soccer center? Post highlights, transport review notes, or team chants..."
                  rows={4}
                  className="w-full bg-slate-950 text-xs text-slate-200 border border-slate-850 rounded-xl p-3 focus:outline-none focus:border-slate-700 leading-relaxed resize-none"
                  id="user-post-textarea"
                />

                <button
                  type="submit"
                  disabled={!userPostText.trim()}
                  className={`w-full py-2.5 rounded-lg font-mono font-bold text-xs uppercase tracking-widest cursor-pointer transition duration-150 flex items-center justify-center gap-1.5 ${
                    !userPostText.trim()
                      ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-850'
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md'
                  }`}
                  id="submit-post-btn"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Broadcast Post</span>
                </button>
              </form>

              <div className="bg-slate-950 p-3 rounded-xl text-[10px] text-slate-500 leading-normal font-mono flex gap-1.5">
                <AlertCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>All fan wall comments pass standard OCR pipeline validation before displaying.</span>
              </div>
            </div>

            {/* Right wall stream (8 cols) */}
            <div className="lg:col-span-8 space-y-5">
              {socialWall.map(post => (
                <div key={post.id} className="bg-slate-900/40 border border-slate-800 p-5 rounded-2xl space-y-4 text-left">
                  {/* User meta header */}
                  <div className="flex justify-between items-center pb-2.5 border-b border-slate-850/60">
                    <div>
                      <span className="block text-sm font-bold text-slate-100">{post.username}</span>
                      <span className="block text-[10px] font-mono text-slate-500">{post.handle} • {post.timestamp}</span>
                    </div>
                    <span className="text-[9px] font-mono font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded uppercase">
                      ✓ verified fan
                    </span>
                  </div>

                  {/* Body text */}
                  <p className="text-xs text-slate-350 leading-relaxed font-sans pt-1">
                    {post.content}
                  </p>

                  {/* Attached photo wrapper referring to actual images referrers */}
                  {post.image && (
                    <img
                      src={post.image}
                      alt="Fan Wall attachment upload"
                      referrerPolicy="no-referrer"
                      className="w-full h-64 object-cover rounded-xl border border-slate-850 select-none shadow"
                    />
                  )}

                  {/* Actions bar */}
                  <div className="flex gap-4 pt-2 text-xs font-mono text-slate-450">
                    <button
                      onClick={() => handleLikePost(post.id, 'likes')}
                      className="flex items-center gap-1.5 hover:text-emerald-400 cursor-pointer transition select-none"
                    >
                      <ThumbsUp className="w-4 h-4 text-slate-500 active:scale-125 transition" />
                      <span>{post.likes}</span>
                    </button>
                    <button
                      onClick={() => handleLikePost(post.id, 'hearts')}
                      className="flex items-center gap-1.5 hover:text-rose-400 cursor-pointer transition select-none"
                    >
                      <Heart className="w-4 h-4 text-slate-500 active:scale-125 transition" />
                      <span>{post.hearts}</span>
                    </button>
                    <button className="flex items-center gap-1.5 hover:text-sky-400 cursor-pointer transition ml-auto">
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Share</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* TAB 2: FAN PREDICTIONS & POLLS */}
        {activeTab === 'polls' && (
          <motion.div
            key="tab-polls"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 text-left"
          >
            {polls.map(poll => (
              <div key={poll.id} className="bg-slate-900/60 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] font-mono tracking-widest text-[#f59e0b] uppercase font-bold">
                      Prediction Ballot matrix
                    </span>
                    <span className="text-[10px] text-slate-450 font-mono">
                      🗳️ Total inputs: {poll.totalVotes.toLocaleString()}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-100 font-sans leading-snug mb-5">
                    {poll.question}
                  </h3>

                  {/* Poll listing choices */}
                  <div className="space-y-3">
                    {poll.options.map((option, idx) => {
                      const hasVoted = poll.userVoted !== null;
                      const isVotedChoice = poll.userVoted === idx;
                      const percentage = poll.totalVotes > 0 
                        ? Math.round((option.votes / poll.totalVotes) * 100) 
                        : 0;

                      return (
                        <div key={idx} className="relative">
                          <button
                            disabled={hasVoted}
                            onClick={() => handleVote(poll.id, idx)}
                            className={`w-full p-3 rounded-xl border text-xs text-left transition relative overflow-hidden flex justify-between items-center cursor-pointer ${
                              isVotedChoice
                                ? 'bg-emerald-950/40 border-emerald-500 text-white font-extrabold'
                                : 'bg-slate-950/80 border-slate-850 hover:border-slate-700 text-slate-300'
                            }`}
                          >
                            {/* Inner graphical fill indicator bar */}
                            <div 
                              className={`absolute top-0 bottom-0 left-0 transition-all duration-500 pointer-events-none ${
                                isVotedChoice ? 'bg-emerald-600/15' : 'bg-slate-800/20'
                              }`} 
                              style={{ width: `${percentage}%` }}
                            />

                            <span className="relative z-10 font-medium">{option.text}</span>
                            
                            {hasVoted && (
                              <span className="relative z-10 font-mono text-[10px] text-amber-500 font-bold">
                                {percentage}% ({option.votes.toLocaleString()})
                              </span>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {poll.userVoted !== null ? (
                  <div className="bg-emerald-950/20 border border-emerald-500/20 p-2 text-[10px] text-emerald-400 font-mono rounded-lg mt-5 text-center flex items-center justify-center gap-1">
                    <span>✓ Predictions submitted. Verification hash generated on live consensus ledger.</span>
                  </div>
                ) : (
                  <p className="text-[10px] text-slate-500 font-mono mt-4 text-center">
                    Select any choice above to lock-in your prediction anonymously.
                  </p>
                )}
              </div>
            ))}
          </motion.div>
        )}

        {/* TAB 3: Q&A FORUM CHANNELS */}
        {activeTab === 'forum' && (
          <motion.div
            key="tab-forum"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left"
          >
            {/* Left new thread launcher (4 cols) */}
            <div className="lg:col-span-4 bg-slate-900/60 border border-slate-800 p-5 rounded-2xl space-y-4">
              <span className="block text-xs font-mono font-bold tracking-widest text-[#f59e0b] uppercase">
                Launch Q&A Thread
              </span>

              <form onSubmit={handleCreateTopic} className="space-y-4 text-xs font-mono">
                <div className="space-y-1.5 text-left">
                  <label className="text-slate-400">Thread Category Scope</label>
                  <select
                    value={newTopicCategory}
                    onChange={(e) => setNewTopicCategory(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-lg p-2.5 text-xs text-slate-300 focus:outline-none"
                    id="forum-category-select"
                  >
                    <option value="Tactics">Tactics & Rosters</option>
                    <option value="Tickets">Seat Coordinates & Fees</option>
                    <option value="Travel">Regional Venue Travel</option>
                    <option value="Broadcast">Broadcast Edge CDN</option>
                  </select>
                </div>

                <div className="space-y-1.5 text-left">
                  <label className="text-slate-400">Discussion Title</label>
                  <input
                    type="text"
                    value={newTopicTitle}
                    onChange={(e) => setNewTopicTitle(e.target.value)}
                    placeholder="e.g., Is Estadio Azteca seat Sec C row H obstructed?"
                    className="w-full bg-slate-950 border border-slate-850 rounded-lg p-2.5 text-xs text-slate-300 focus:outline-none text-left"
                    id="forum-title-input"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!newTopicTitle.trim()}
                  className={`w-full py-2.5 rounded-lg font-mono font-bold text-xs uppercase tracking-widest cursor-pointer transition duration-150 flex items-center justify-center gap-1.5 ${
                    !newTopicTitle.trim()
                      ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-850'
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md'
                  }`}
                  id="forum-submit-btn"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Post Thread Topic</span>
                </button>
              </form>
            </div>

            {/* Right topics list (8 cols) */}
            <div className="lg:col-span-8 space-y-3.5">
              {forumTopics.map(topic => (
                <div
                  key={topic.id}
                  className="bg-slate-900/40 border border-slate-800 p-4 rounded-xl flex justify-between items-center hover:bg-slate-900 transition duration-150 relative"
                >
                  <div className="space-y-1.5 text-left pr-4">
                    <div className="flex items-center gap-2">
                      {topic.pinned && (
                        <span className="text-[10px] font-mono text-amber-500 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded uppercase tracking-wide">
                          📌 Pinned
                        </span>
                      )}
                      <span className="px-1.5 py-0.5 rounded bg-slate-950 border border-slate-850 text-[9px] font-mono text-emerald-400 uppercase">
                        {topic.category}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold font-sans text-slate-200 hover:text-sky-400 cursor-pointer transition leading-snug">
                      {topic.title}
                    </h4>

                    <p className="text-[10px] text-slate-500 font-mono">
                      Thread started by <span className="text-slate-400 font-bold">{topic.author}</span> • {topic.timestamp}
                    </p>
                  </div>

                  {/* Right replies & actions logs */}
                  <div className="flex items-center gap-4 text-xs font-mono">
                    <div className="text-right">
                      <span className="block font-bold text-slate-350">{topic.replies} responses</span>
                      <span className="block text-[9px] text-slate-500 uppercase">Interactive forum</span>
                    </div>

                    <button
                      onClick={() => handleLikeTopic(topic.id)}
                      className="p-2 rounded bg-slate-950 border border-slate-850 hover:border-slate-700/80 hover:text-amber-500 transition cursor-pointer flex items-center gap-1.5 shrink-0"
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>{topic.likes}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
}
