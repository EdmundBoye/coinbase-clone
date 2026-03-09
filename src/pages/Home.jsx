import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { cryptoAssets, formatPrice } from '../data/cryptoData';
import CryptoCard from '../components/crypto/CryptoCard';
import Button from '../components/common/Button';

// Ticker component scrolling across the top
const PriceTicker = () => {
  const items = [...cryptoAssets, ...cryptoAssets];

  return (
    <div className="bg-cb-dark-2 border-b border-cb-border overflow-hidden py-2.5">
      <div className="flex ticker-animation whitespace-nowrap">
        {items.map((asset, i) => {
          const isPositive = asset.change24h >= 0;
          return (
            <span key={i} className="inline-flex items-center gap-2 mx-6 text-sm">
              <span className="font-semibold text-white">{asset.symbol}</span>
              <span className="text-cb-gray-light">{formatPrice(asset.price)}</span>
              <span className={`font-semibold ${isPositive ? 'text-cb-green' : 'text-cb-red'}`}>
                {isPositive ? '▲' : '▼'} {Math.abs(asset.change24h).toFixed(2)}%
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
};

// Feature card
const FeatureCard = ({ icon, title, description }) => (
  <div className="flex flex-col items-start gap-4 p-6 bg-cb-dark-2 border border-cb-border rounded-2xl hover-lift group">
    <div className="w-12 h-12 rounded-2xl bg-cb-blue/10 flex items-center justify-center text-2xl group-hover:bg-cb-blue/20 transition-colors">
      {icon}
    </div>
    <div>
      <h3 className="text-white font-semibold text-base mb-2">{title}</h3>
      <p className="text-cb-gray-light text-sm leading-relaxed">{description}</p>
    </div>
  </div>
);

// Step card for the "how it works" section
const StepCard = ({ number, title, description }) => (
  <div className="flex flex-col items-center text-center gap-4">
    <div className="w-12 h-12 rounded-full bg-cb-blue text-white font-bold text-lg flex items-center justify-center">
      {number}
    </div>
    <div>
      <h3 className="text-white font-semibold text-base mb-2">{title}</h3>
      <p className="text-cb-gray-light text-sm leading-relaxed">{description}</p>
    </div>
  </div>
);

const Home = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  const topAssets = cryptoAssets.slice(0, 6);

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (email) navigate('/signup');
  };

  return (
    <div className="min-h-screen bg-cb-dark">
      {/* Price Ticker */}
      <div className="mt-16">
        <PriceTicker />
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 px-4">
        {/* Background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-cb-blue/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-40 left-1/4 w-[400px] h-[400px] bg-purple-900/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto relative">
          <div className="max-w-3xl mx-auto text-center animate-slide-up">
            <div className="inline-flex items-center gap-2 bg-cb-blue/10 border border-cb-blue/20 text-cb-blue text-sm font-semibold px-4 py-2 rounded-full mb-8">
              <span className="w-2 h-2 rounded-full bg-cb-green animate-pulse"></span>
              Markets are open 24/7
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight mb-6">
              The most trusted
              <br />
              <span className="gradient-text">crypto platform</span>
            </h1>

            <p className="text-lg sm:text-xl text-cb-gray-light leading-relaxed mb-10 max-w-2xl mx-auto">
              Buy, sell, and manage hundreds of cryptocurrencies. Trusted by over 110 million people in more than 100 countries.
            </p>

            {/* Email CTA */}
            <form onSubmit={handleEmailSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-6">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field flex-1 text-sm"
              />
              <Button type="submit" size="md">
                Get started
              </Button>
            </form>

            <p className="text-cb-gray text-xs">
              By continuing, you agree to our{' '}
              <a href="#" className="text-cb-blue hover:underline">Terms of Service</a>
              {' '}and{' '}
              <a href="#" className="text-cb-blue hover:underline">Privacy Policy</a>.
            </p>
          </div>

          {/* Stats row */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 border border-cb-border rounded-3xl p-8 bg-cb-dark-2/50 backdrop-blur-sm">
            {[
              { value: '$330B+', label: 'Trading volume quarterly' },
              { value: '110M+', label: 'Verified users' },
              { value: '100+', label: 'Countries supported' },
              { value: '$256B', label: 'Assets on platform' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-cb-gray-light text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Movers Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="section-label mb-2">Markets</p>
              <h2 className="text-2xl font-bold text-white">Top cryptocurrencies</h2>
            </div>
            <Link to="/explore" className="text-cb-blue hover:text-cb-blue-light text-sm font-semibold flex items-center gap-1">
              See all
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {topAssets.map(asset => (
              <CryptoCard key={asset.id} asset={asset} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-cb-dark-2/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="section-label mb-3">Why Coinbase</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Built for security, designed for ease
            </h2>
            <p className="text-cb-gray-light text-lg max-w-2xl mx-auto">
              We make it easy to safely buy, store, and grow crypto assets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon="🛡️"
              title="Security first"
              description="98% of digital currency is stored securely offline. Your account is protected by AES-256 encryption, two-factor authentication, and more."
            />
            <FeatureCard
              icon="📱"
              title="Easy to use"
              description="Buy and sell crypto with just a few taps. Our app is simple enough for first-timers but powerful enough for pros."
            />
            <FeatureCard
              icon="💳"
              title="Many ways to pay"
              description="Link your bank account, use a debit card, or pay with PayPal. Choose the payment method that works for you."
            />
            <FeatureCard
              icon="📈"
              title="Real-time data"
              description="Access live price charts, portfolio tracking, and market insights for thousands of cryptocurrencies."
            />
            <FeatureCard
              icon="🌍"
              title="Available worldwide"
              description="Coinbase is available in 100+ countries and supports 20+ languages, making crypto accessible everywhere."
            />
            <FeatureCard
              icon="🎓"
              title="Learn & earn"
              description="Access free educational content and earn crypto rewards as you learn about new digital assets."
            />
          </div>
        </div>
      </section>

      {/* How it works section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="section-label mb-3">Getting Started</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Your crypto journey starts here
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Connecting line - desktop only */}
            <div className="hidden md:block absolute top-6 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-cb-blue/0 via-cb-blue to-cb-blue/0" style={{ top: '24px', left: '20%', right: '20%' }} />

            <StepCard
              number="1"
              title="Create your account"
              description="Sign up in minutes. All you need is your email address and a valid ID."
            />
            <StepCard
              number="2"
              title="Add your payment method"
              description="Connect your bank account, debit card, or use a wire transfer to fund your account."
            />
            <StepCard
              number="3"
              title="Start buying crypto"
              description="Choose from 250+ cryptocurrencies and start building your portfolio today."
            />
          </div>

          <div className="text-center mt-14">
            <Link to="/signup">
              <Button size="lg">
                Create free account
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* App Promo Banner */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-cb-blue rounded-3xl p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative">
            {/* Background decoration */}
            <div className="absolute right-0 top-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            <div className="absolute right-40 bottom-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/2 pointer-events-none" />

            <div className="relative z-10 max-w-lg">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Trade on the go with the Coinbase app
              </h2>
              <p className="text-white/80 text-lg mb-8">
                Over 110 million people use Coinbase to buy, sell, and manage their crypto portfolio from anywhere.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-black text-white font-semibold px-6 py-3 rounded-xl flex items-center gap-3 hover:bg-gray-900 transition-colors">
                  <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                  </svg>
                  <div className="text-left">
                    <p className="text-xs text-white/70">Download on the</p>
                    <p className="text-sm font-bold">App Store</p>
                  </div>
                </button>
                <button className="bg-black text-white font-semibold px-6 py-3 rounded-xl flex items-center gap-3 hover:bg-gray-900 transition-colors">
                  <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.18 23.76c.34.18.74.2 1.12.04l12.37-6.37-2.79-2.78-10.7 9.11zM.32 1.5C.12 1.86 0 2.3 0 2.8v18.4c0 .5.12.94.32 1.3l.07.07 10.31-10.3v-.24L.39 1.43l-.07.07zM20.34 10.47l-2.8-1.6-3.13 3.13 3.13 3.13 2.82-1.62c.8-.46.8-1.58-.02-2.04zM4.3.24L16.67 6.61l-2.79 2.79L3.18.27C3.55.1 3.95.12 4.3.24z"/>
                  </svg>
                  <div className="text-left">
                    <p className="text-xs text-white/70">Get it on</p>
                    <p className="text-sm font-bold">Google Play</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Phone mockup placeholder */}
            <div className="relative z-10 hidden md:block">
              <div className="w-52 h-96 bg-white/10 rounded-3xl border border-white/20 flex items-center justify-center">
                <div className="text-center text-white/60">
                  <div className="text-6xl mb-3">📱</div>
                  <p className="text-sm">Coinbase App</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Start your crypto journey today
          </h2>
          <p className="text-cb-gray-light text-xl mb-10">
            Join 110 million+ people who trust Coinbase to buy and sell crypto.
          </p>
          <Link to="/signup">
            <Button size="xl">
              Create account — it's free
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
