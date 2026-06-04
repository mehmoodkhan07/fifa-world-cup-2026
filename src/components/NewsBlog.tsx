/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, Search, User, Share2, Facebook, Twitter, Link, ArrowLeft, Clock } from 'lucide-react';
import { Article } from '../types';
import { ARTICLES } from '../data/worldCupData';

interface NewsBlogProps {
  favorites: string[];
}

export default function NewsBlog({ favorites }: NewsBlogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const categories = ['All', 'Analysis', 'Announcement', 'Match Report'];

  // Check if favorites exists to highlight relative news tags!
  const filteredArticles = ARTICLES.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          article.content.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleCopyLink = (id: string) => {
    const mockLink = `https://fifa2026.com/news/${id}`;
    navigator.clipboard.writeText(mockLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 text-white text-left">
      
      <AnimatePresence mode="wait">
        {!activeArticle ? (
          /* General Catalog View */
          <motion.div
            key="news-list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            {/* Title Header */}
            <div className="border-b border-slate-800 pb-5">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-sky-500/10 text-sky-400 text-xs font-mono font-bold rounded border border-sky-500/20 mb-2 uppercase">
                <FileText className="w-3.5 h-3.5" /> Media coverage & announcements
              </div>
              <h2 id="news-blog-title" className="text-2xl md:text-3xl font-bold tracking-tight">
                FIFA World Cup News Hub
              </h2>
              <p className="text-slate-400 text-xs mt-1">
                Explore in-depth tactical analyses, structural technical facility reports, and star player updates.
              </p>
            </div>

            {/* Filter Hub Toolbar */}
            <div className="flex flex-col md:flex-row gap-3.5 items-center pb-2">
              <div className="relative flex-1 w-full">
                <Search className="w-4 h-4 text-slate-500 absolute top-3.5 left-3" />
                <input
                  type="text"
                  placeholder="Query match insights, stadiums or tactical formations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2.5 pl-9 pr-4 text-xs text-slate-200 placeholder-slate-55s focus:outline-none focus:border-slate-700 text-left"
                />
              </div>

              <div className="flex gap-2 w-full md:w-auto overflow-x-auto">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 text-xs font-mono rounded-lg transition duration-200 cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-emerald-600 text-white font-bold'
                        : 'bg-slate-900 border border-slate-805 text-slate-400 hover:border-slate-705'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Articles Catalog Grid Layout (Responsive column splits) */}
            {filteredArticles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {filteredArticles.map(article => {
                  // Highlighting favorited teams!
                  const containsFavoriteKeyword = favorites.some(fav => 
                    article.title.toLowerCase().includes(fav) || 
                    article.tags.some(t => t.toLowerCase().includes(fav))
                  );

                  return (
                    <div
                      key={article.id}
                      onClick={() => setActiveArticle(article)}
                      className={`bg-slate-900/60 border border-slate-800 hover:border-slate-700 p-5 rounded-2xl flex flex-col justify-between transition group cursor-pointer relative ${
                        containsFavoriteKeyword ? 'ring-2 ring-amber-500/30' : ''
                      }`}
                    >
                      {/* Highlight Favorite Node banner */}
                      {containsFavoriteKeyword && (
                        <span className="absolute top-3 right-3 bg-amber-500/10 text-amber-500 text-[8px] font-mono font-bold px-1.5 py-0.5 rounded uppercase tracking-widest">
                          ★ Followed Topic
                        </span>
                      )}

                      <div className="space-y-3 text-left">
                        <img 
                          src={article.image} 
                          alt={article.title} 
                          className="w-full h-40 object-cover rounded-xl border border-slate-850 select-none group-hover:scale-[1.01] transition duration-200"
                        />

                        <div className="flex justify-between items-center text-[10px] font-mono text-slate-450 pt-1.5">
                          <span className="font-bold text-emerald-400 uppercase">{article.category}</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {article.readTime}
                          </span>
                        </div>

                        <h3 className="text-sm font-bold leading-snug group-hover:text-[#f59e0b] transition-colors font-sans line-clamp-2">
                          {article.title}
                        </h3>

                        <p className="text-xs text-slate-400 leading-normal line-clamp-3">
                          {article.summary}
                        </p>
                      </div>

                      {/* Card meta bottom row */}
                      <div className="border-t border-slate-850 pt-3 mt-4 flex items-center justify-between text-[11px] font-mono text-slate-500">
                        <span className="font-bold">By {article.author}</span>
                        <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="py-16 text-center text-slate-55s bg-slate-900/30 border border-slate-800 rounded-xl font-mono text-xs">
                No matching articles are cataloged. Re-tune query strings to refresh.
              </div>
            )}
          </motion.div>
        ) : (
          /* Expandable Reading Article Full Detail View */
          <motion.div
            key="news-reading"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="max-w-3xl mx-auto space-y-6 text-left"
          >
            {/* Nav Back handle */}
            <button
              onClick={() => {
                setActiveArticle(null);
                setCopiedLink(false);
              }}
              className="px-3.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-350 hover:text-white font-mono text-xs flex items-center gap-1.5 transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Newsroom
            </button>

            {/* Image banner */}
            <img 
              src={activeArticle.image} 
              alt={activeArticle.title} 
              className="w-full h-[300px] object-cover rounded-2xl border border-slate-850 mt-2 select-none"
            />

            <div className="space-y-4">
              
              {/* Meta row details */}
              <div className="flex justify-between items-center text-xs font-mono text-slate-500 border-b border-slate-850 pb-3">
                <div className="flex items-center gap-1.5 text-slate-300">
                  <User className="w-4 h-4 text-emerald-400" />
                  <span>Reporter: <span className="font-extrabold">{activeArticle.author}</span></span>
                </div>
                
                <span>Published: {new Date(activeArticle.publishedAt).toLocaleDateString()} • {activeArticle.readTime}</span>
              </div>

              {/* Title */}
              <h2 className="text-xl md:text-3xl font-bold tracking-tight text-white font-sans leading-tight mt-1">
                {activeArticle.title}
              </h2>

              {/* Tags panel */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeArticle.tags.map(t => (
                  <span key={t} className="px-2 py-0.5 rounded bg-slate-950 border border-slate-850 text-[10px] font-mono text-slate-400 uppercase">
                    #{t}
                  </span>
                ))}
              </div>

              {/* Main reading content */}
              <p className="text-sm text-slate-300 leading-relaxed font-sans pt-3 whitespace-pre-line text-left">
                {activeArticle.content}
              </p>

              {/* Social sharing widget box representing open graphing mock URLs */}
              <div className="border-t border-slate-800 pt-5 mt-6 bg-slate-950/40 p-4 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <span className="block text-[10px] font-mono text-[#f59e0b] uppercase font-bold tracking-wide">
                    Social Sharing Open-Graph Proxy
                  </span>
                  <p className="text-[11px] text-slate-500 font-sans mt-0.5">Generate direct share endpoints containing diagnostic SEO hooks.</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopyLink(activeArticle.id)}
                    className="p-2 bg-slate-900 border border-slate-800 hover:border-slate-650 rounded-lg text-slate-300 transition flex items-center gap-1.5 font-mono text-xs cursor-pointer"
                  >
                    <Link className="w-4.5 h-4.5 text-emerald-400" />
                    <span>{copiedLink ? 'Copied Proxy URL' : 'Generate Link'}</span>
                  </button>
                  
                  <button className="p-2.5 bg-slate-900 border border-slate-800 rounded-lg text-slate-450 hover:text-white cursor-pointer transition">
                    <Twitter className="w-4 h-4 fill-white hover:text-sky-400" />
                  </button>
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
