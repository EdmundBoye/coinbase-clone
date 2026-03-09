import { useState, useMemo } from 'react';
import { cryptoAssets } from '../data/cryptoData';
import CryptoRow from '../components/crypto/CryptoRow';

const TABS = ['All assets', 'Gainers', 'Losers', 'New listings'];
const SORT_OPTIONS = ['Market Cap', 'Price', '24h Change', 'Volume'];

const Explore = () => {
  const [activeTab, setActiveTab] = useState('All assets');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('Market Cap');
  const [sortDir, setSortDir] = useState('desc');

  const handleSort = (key) => {
    if (sortBy === key) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(key);
      setSortDir('desc');
    }
  };

  const filteredAndSorted = useMemo(() => {
    let assets = [...cryptoAssets];

    // Filter by tab
    if (activeTab === 'Gainers') assets = assets.filter(a => a.change24h > 0);
    if (activeTab === 'Losers') assets = assets.filter(a => a.change24h < 0);

    // Filter by search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      assets = assets.filter(a =>
        a.name.toLowerCase().includes(q) ||
        a.symbol.toLowerCase().includes(q)
      );
    }

    // Sort
    assets.sort((a, b) => {
      let aVal, bVal;
      if (sortBy === 'Market Cap') { aVal = a.marketCap; bVal = b.marketCap; }
      else if (sortBy === 'Price') { aVal = a.price; bVal = b.price; }
      else if (sortBy === '24h Change') { aVal = a.change24h; bVal = b.change24h; }
      else if (sortBy === 'Volume') { aVal = a.volume24h; bVal = b.volume24h; }

      return sortDir === 'desc' ? bVal - aVal : aVal - bVal;
    });

    return assets;
  }, [activeTab, searchQuery, sortBy, sortDir]);

  return (
    <div className="min-h-screen bg-cb-dark pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Explore assets</h1>
          <p className="text-cb-gray-light text-base">
            Discover the prices and performance of hundreds of crypto assets on Coinbase.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                activeTab === tab
                  ? 'bg-white text-black'
                  : 'bg-cb-dark-2 border border-cb-border text-cb-gray-light hover:text-white hover:border-gray-500'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search and sort bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1 max-w-sm">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cb-gray"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search crypto..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-9 text-sm"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-cb-gray text-sm">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-cb-dark-2 border border-cb-border text-white text-sm rounded-xl px-3 py-2 focus:outline-none focus:border-cb-blue"
            >
              {SORT_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
            <button
              onClick={() => setSortDir(d => d === 'asc' ? 'desc' : 'asc')}
              className="bg-cb-dark-2 border border-cb-border text-white px-3 py-2 rounded-xl hover:border-gray-500 transition-colors text-sm"
            >
              {sortDir === 'desc' ? '↓' : '↑'}
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-cb-dark-2 border border-cb-border rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-cb-border">
                <th className="py-4 pl-4 pr-2 text-left text-xs font-semibold text-cb-gray uppercase tracking-wider w-12">#</th>
                <th className="py-4 px-3 text-left text-xs font-semibold text-cb-gray uppercase tracking-wider">Name</th>
                <th className="py-4 px-3 text-right text-xs font-semibold text-cb-gray uppercase tracking-wider">Price</th>
                <th className="py-4 px-3 text-right text-xs font-semibold text-cb-gray uppercase tracking-wider">24h</th>
                <th className="py-4 px-3 text-right text-xs font-semibold text-cb-gray uppercase tracking-wider hidden md:table-cell">Market Cap</th>
                <th className="py-4 px-3 text-right text-xs font-semibold text-cb-gray uppercase tracking-wider hidden lg:table-cell">Last 30 days</th>
                <th className="py-4 px-4 text-right text-xs font-semibold text-cb-gray uppercase tracking-wider"></th>
              </tr>
            </thead>
            <tbody>
              {filteredAndSorted.length > 0 ? (
                filteredAndSorted.map((asset, index) => (
                  <CryptoRow key={asset.id} asset={asset} rank={index + 1} />
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="py-16 text-center">
                    <div className="text-cb-gray-light">
                      <div className="text-4xl mb-3">🔍</div>
                      <p className="text-base font-medium">No results for "{searchQuery}"</p>
                      <p className="text-sm mt-1">Try searching for a different asset.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="text-cb-gray text-xs mt-4 text-center">
          Prices update every 30 seconds. Data provided for informational purposes only.
        </p>
      </div>
    </div>
  );
};

export default Explore;
