import { useState } from 'react';
import { learnArticles } from '../data/cryptoData';
import Card from '../components/common/Card';

const CATEGORIES = ['All', 'Crypto basics', 'Bitcoin', 'Ethereum', 'DeFi', 'NFTs', 'Investing', 'Advanced'];
const DIFFICULTIES = ['All', 'Beginner', 'Intermediate', 'Advanced'];

const difficultyColor = {
  Beginner: 'text-cb-green bg-cb-green/10 border-cb-green/20',
  Intermediate: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  Advanced: 'text-cb-red bg-cb-red/10 border-cb-red/20',
};

const ArticleCard = ({ article }) => (
  <div className="bg-cb-dark-2 border border-cb-border rounded-2xl p-6 hover-lift cursor-pointer group">
    <div className="flex items-start gap-4">
      <div className="w-12 h-12 rounded-2xl bg-cb-dark-3 border border-cb-border flex items-center justify-center text-2xl flex-shrink-0 group-hover:bg-cb-blue/10 transition-colors">
        {article.icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-semibold text-cb-blue uppercase tracking-wider">
            {article.category}
          </span>
          <span className="text-cb-border">·</span>
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${difficultyColor[article.difficulty]}`}>
            {article.difficulty}
          </span>
        </div>
        <h3 className="text-white font-semibold text-base mb-2 group-hover:text-cb-blue transition-colors">
          {article.title}
        </h3>
        <p className="text-cb-gray-light text-sm leading-relaxed mb-3">
          {article.description}
        </p>
        <div className="flex items-center gap-1 text-cb-gray text-xs">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {article.readTime}
        </div>
      </div>
    </div>
  </div>
);

const Learn = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeDifficulty, setActiveDifficulty] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = learnArticles.filter(article => {
    const matchCat = activeCategory === 'All' || article.category === activeCategory;
    const matchDiff = activeDifficulty === 'All' || article.difficulty === activeDifficulty;
    const matchSearch = !search ||
      article.title.toLowerCase().includes(search.toLowerCase()) ||
      article.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchDiff && matchSearch;
  });

  return (
    <div className="min-h-screen bg-cb-dark pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="text-center mb-14">
          <p className="section-label mb-3">Education</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5">
            Learn about crypto
          </h1>
          <p className="text-cb-gray-light text-lg max-w-2xl mx-auto mb-8">
            Get up to speed on the world of cryptocurrency with free lessons, videos, and articles from Coinbase's education platform.
          </p>

          {/* Search */}
          <div className="relative max-w-lg mx-auto">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cb-gray"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search topics..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="input-field pl-12 py-4"
            />
          </div>
        </div>

        {/* Featured banner */}
        <div className="bg-gradient-to-r from-cb-blue to-blue-600 rounded-3xl p-8 mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-white/70 text-sm font-semibold uppercase tracking-wider mb-2">Featured</p>
            <h2 className="text-2xl font-bold text-white mb-3">
              What is cryptocurrency? A beginner's guide
            </h2>
            <p className="text-white/80 mb-5 max-w-lg">
              Learn everything you need to know about crypto, from what it is to how you can use it — written for complete beginners.
            </p>
            <button className="bg-white text-cb-blue font-semibold px-6 py-2.5 rounded-full text-sm hover:bg-white/90 transition-colors">
              Start reading → 5 min read
            </button>
          </div>
          <div className="text-8xl select-none">₿</div>
        </div>

        {/* Filters row */}
        <div className="space-y-4 mb-8">
          {/* Category filter */}
          <div>
            <p className="text-cb-gray text-xs font-semibold uppercase tracking-wider mb-3">Category</p>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                    activeCategory === cat
                      ? 'bg-cb-blue text-white'
                      : 'bg-cb-dark-2 border border-cb-border text-cb-gray-light hover:text-white hover:border-gray-500'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty filter */}
          <div>
            <p className="text-cb-gray text-xs font-semibold uppercase tracking-wider mb-3">Difficulty</p>
            <div className="flex flex-wrap gap-2">
              {DIFFICULTIES.map(diff => (
                <button
                  key={diff}
                  onClick={() => setActiveDifficulty(diff)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                    activeDifficulty === diff
                      ? 'bg-white text-black'
                      : 'bg-cb-dark-2 border border-cb-border text-cb-gray-light hover:text-white hover:border-gray-500'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Article count */}
        <p className="text-cb-gray text-sm mb-6">
          Showing <span className="text-white font-semibold">{filtered.length}</span> articles
        </p>

        {/* Articles grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map(article => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">📚</div>
            <h3 className="text-white font-semibold text-xl mb-2">No articles found</h3>
            <p className="text-cb-gray-light">Try adjusting your filters or search query.</p>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-16 text-center border border-cb-border rounded-3xl p-10 bg-cb-dark-2/50">
          <h2 className="text-2xl font-bold text-white mb-3">Ready to invest?</h2>
          <p className="text-cb-gray-light mb-6">
            Put your knowledge to work. Create a free Coinbase account and start buying crypto today.
          </p>
          <a
            href="/signup"
            className="btn-primary"
          >
            Get started for free
          </a>
        </div>
      </div>
    </div>
  );
};

export default Learn;
