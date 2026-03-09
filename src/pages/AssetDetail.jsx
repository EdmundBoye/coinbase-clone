import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { cryptoAssets, formatPrice, formatMarketCap, formatVolume } from '../data/cryptoData';
import PriceChart from '../components/crypto/PriceChart';
import Button from '../components/common/Button';

const AssetDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const asset = cryptoAssets.find(a => a.id === id);
  const [buyAmount, setBuyAmount] = useState('');
  const [activeTab, setActiveTab] = useState('Overview');

  if (!asset) {
    return (
      <div className="min-h-screen bg-cb-dark pt-24 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-2xl font-bold text-white mb-3">Asset not found</h2>
          <p className="text-cb-gray-light mb-6">We couldn't find that cryptocurrency.</p>
          <Button onClick={() => navigate('/explore')}>Browse all assets</Button>
        </div>
      </div>
    );
  }

  const isPositive = asset.change24h >= 0;

  // Estimated purchase amount
  const cryptoAmount = buyAmount && !isNaN(buyAmount)
    ? (parseFloat(buyAmount) / asset.price).toFixed(6)
    : '0.000000';

  return (
    <div className="min-h-screen bg-cb-dark pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-cb-gray mb-8">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <Link to="/explore" className="hover:text-white transition-colors">Assets</Link>
          <span>/</span>
          <span className="text-white">{asset.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left column - chart and details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Asset header */}
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-2xl"
                  style={{ backgroundColor: asset.color }}
                >
                  {asset.symbol.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <h1 className="text-3xl font-bold text-white">{asset.name}</h1>
                    <span className="bg-cb-dark-3 text-cb-gray-light text-sm px-3 py-1 rounded-full border border-cb-border">
                      {asset.symbol}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-2xl font-bold text-white">{formatPrice(asset.price)}</span>
                    <span className={`text-base font-semibold ${isPositive ? 'text-cb-green' : 'text-cb-red'}`}>
                      {isPositive ? '▲' : '▼'} {Math.abs(asset.change24h).toFixed(2)}% (24h)
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex items-center gap-2 bg-cb-dark-2 border border-cb-border text-cb-gray-light hover:text-white px-4 py-2 rounded-full text-sm font-semibold transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                  Watchlist
                </button>
                <button className="flex items-center gap-2 bg-cb-dark-2 border border-cb-border text-cb-gray-light hover:text-white px-4 py-2 rounded-full text-sm font-semibold transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                  Share
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 border-b border-cb-border">
              {['Overview', 'Markets', 'News'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-3 text-sm font-semibold transition-colors border-b-2 -mb-px ${
                    activeTab === tab
                      ? 'text-white border-cb-blue'
                      : 'text-cb-gray-light hover:text-white border-transparent'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Chart */}
            <div className="bg-cb-dark-2 border border-cb-border rounded-2xl p-6">
              <PriceChart asset={asset} />
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { label: 'Market cap', value: formatMarketCap(asset.marketCap) },
                { label: 'Volume (24h)', value: formatVolume(asset.volume24h) },
                { label: 'Circulating supply', value: `${(asset.circulatingSupply / 1e6).toFixed(2)}M ${asset.symbol}` },
                { label: 'All-time high', value: formatPrice(asset.price * 1.23) },
                { label: '7-day change', value: `${asset.change7d >= 0 ? '+' : ''}${asset.change7d.toFixed(2)}%`, isChange: true, isPositive: asset.change7d >= 0 },
                { label: 'Rank', value: `#${cryptoAssets.findIndex(a => a.id === asset.id) + 1}` },
              ].map(stat => (
                <div key={stat.label} className="bg-cb-dark-2 border border-cb-border rounded-xl p-4">
                  <p className="text-cb-gray text-xs mb-1">{stat.label}</p>
                  <p className={`font-semibold text-sm ${
                    stat.isChange
                      ? stat.isPositive ? 'text-cb-green' : 'text-cb-red'
                      : 'text-white'
                  }`}>
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            {/* About section */}
            <div className="bg-cb-dark-2 border border-cb-border rounded-2xl p-6">
              <h2 className="text-lg font-bold text-white mb-4">About {asset.name}</h2>
              <p className="text-cb-gray-light leading-relaxed text-sm">
                {asset.description}
              </p>
            </div>
          </div>

          {/* Right column - buy widget */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              {/* Buy card */}
              <div className="bg-cb-dark-2 border border-cb-border rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-6">Buy {asset.name}</h3>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-cb-gray-light mb-1.5 block">Amount in USD</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-cb-gray font-semibold">$</span>
                      <input
                        type="number"
                        placeholder="0.00"
                        value={buyAmount}
                        onChange={e => setBuyAmount(e.target.value)}
                        className="input-field pl-7"
                      />
                    </div>
                  </div>

                  {/* Quick amounts */}
                  <div className="grid grid-cols-4 gap-2">
                    {['$25', '$50', '$100', '$250'].map(amt => (
                      <button
                        key={amt}
                        onClick={() => setBuyAmount(amt.replace('$', ''))}
                        className="bg-cb-dark-3 border border-cb-border text-cb-gray-light hover:text-white hover:border-gray-500 text-xs font-semibold py-2 rounded-lg transition-colors"
                      >
                        {amt}
                      </button>
                    ))}
                  </div>

                  {/* Conversion display */}
                  <div className="bg-cb-dark-3 rounded-xl p-4 border border-cb-border">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-cb-gray">You get</span>
                      <span className="text-white font-semibold">
                        {cryptoAmount} {asset.symbol}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-cb-gray">1 {asset.symbol} =</span>
                      <span className="text-cb-gray-light">{formatPrice(asset.price)}</span>
                    </div>
                  </div>

                  <Link to="/signup">
                    <Button fullWidth>
                      Buy {asset.symbol}
                    </Button>
                  </Link>

                  <p className="text-cb-gray text-xs text-center">
                    Coinbase charges a{' '}
                    <span className="text-cb-gray-light">1.49%</span> fee on purchases
                  </p>
                </div>
              </div>

              {/* Recurring buy promo */}
              <div className="bg-gradient-to-br from-cb-blue/20 to-purple-900/20 border border-cb-blue/30 rounded-2xl p-5">
                <h4 className="text-white font-semibold mb-2">📅 Set up recurring buys</h4>
                <p className="text-cb-gray-light text-sm mb-4">
                  Dollar-cost average into {asset.name} automatically — daily, weekly, or monthly.
                </p>
                <Link to="/signup" className="text-cb-blue text-sm font-semibold hover:underline">
                  Learn more →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssetDetail;
