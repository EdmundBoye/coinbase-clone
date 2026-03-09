// Mock cryptocurrency data for the Coinbase clone

export const cryptoAssets = [
  {
    id: 'bitcoin',
    symbol: 'BTC',
    name: 'Bitcoin',
    price: 67234.50,
    change24h: 2.34,
    change7d: 5.67,
    marketCap: 1323456789012,
    volume24h: 28456789012,
    circulatingSupply: 19678432,
    color: '#F7931A',
    description: 'Bitcoin is the world\'s first and most well-known cryptocurrency, created in 2009 by the pseudonymous Satoshi Nakamoto. It operates on a decentralized peer-to-peer network and uses blockchain technology to enable secure, transparent transactions without a central authority.',
    priceHistory: generatePriceHistory(67234.50, 30, 0.03),
  },
  {
    id: 'ethereum',
    symbol: 'ETH',
    name: 'Ethereum',
    price: 3456.78,
    change24h: -1.23,
    change7d: 3.21,
    marketCap: 415678901234,
    volume24h: 15234567890,
    circulatingSupply: 120234567,
    color: '#627EEA',
    description: 'Ethereum is a decentralized, open-source blockchain with smart contract functionality. It\'s the world\'s second-largest cryptocurrency by market capitalization and enables developers to build and deploy decentralized applications (dApps).',
    priceHistory: generatePriceHistory(3456.78, 30, 0.035),
  },
  {
    id: 'solana',
    symbol: 'SOL',
    name: 'Solana',
    price: 178.45,
    change24h: 4.56,
    change7d: 12.34,
    marketCap: 78901234567,
    volume24h: 4567890123,
    circulatingSupply: 442234567,
    color: '#9945FF',
    description: 'Solana is a high-performance blockchain supporting builders around the world creating crypto apps that scale. Known for its incredibly fast transaction speeds and low fees, Solana has become a major platform for DeFi and NFT projects.',
    priceHistory: generatePriceHistory(178.45, 30, 0.05),
  },
  {
    id: 'cardano',
    symbol: 'ADA',
    name: 'Cardano',
    price: 0.6234,
    change24h: -2.11,
    change7d: -4.32,
    marketCap: 22034567890,
    volume24h: 890123456,
    circulatingSupply: 35423456789,
    color: '#0033AD',
    description: 'Cardano is a proof-of-stake blockchain platform that is more environmentally sustainable than proof-of-work blockchains. It aims to provide a more balanced and sustainable ecosystem for cryptocurrencies.',
    priceHistory: generatePriceHistory(0.6234, 30, 0.04),
  },
  {
    id: 'xrp',
    symbol: 'XRP',
    name: 'XRP',
    price: 0.5678,
    change24h: 1.89,
    change7d: 2.45,
    marketCap: 31234567890,
    volume24h: 1234567890,
    circulatingSupply: 55034567890,
    color: '#00AAE4',
    description: 'XRP is a digital asset built for payments. It is the native digital asset on the XRP Ledger—an open-source, permissionless and decentralized blockchain technology.',
    priceHistory: generatePriceHistory(0.5678, 30, 0.025),
  },
  {
    id: 'polkadot',
    symbol: 'DOT',
    name: 'Polkadot',
    price: 9.87,
    change24h: 3.22,
    change7d: 7.89,
    marketCap: 13456789012,
    volume24h: 567890123,
    circulatingSupply: 1363456789,
    color: '#E6007A',
    description: 'Polkadot is a platform that allows diverse blockchains to transfer messages, including value, in a trust-free fashion; sharing their unique features while pooling their security.',
    priceHistory: generatePriceHistory(9.87, 30, 0.045),
  },
  {
    id: 'dogecoin',
    symbol: 'DOGE',
    name: 'Dogecoin',
    price: 0.1543,
    change24h: -0.87,
    change7d: 5.43,
    marketCap: 22345678901,
    volume24h: 1345678901,
    circulatingSupply: 144923456789,
    color: '#C2A633',
    description: 'Dogecoin is a cryptocurrency created as a joke in 2013, but has since grown into a widely-used digital currency with a passionate community. It features the Shiba Inu dog meme as its logo.',
    priceHistory: generatePriceHistory(0.1543, 30, 0.06),
  },
  {
    id: 'chainlink',
    symbol: 'LINK',
    name: 'Chainlink',
    price: 14.56,
    change24h: 2.67,
    change7d: 9.12,
    marketCap: 8901234567,
    volume24h: 456789012,
    circulatingSupply: 611823456,
    color: '#2A5ADA',
    description: 'Chainlink is a decentralized oracle network that provides real-world data to smart contracts on the blockchain. It enables smart contracts to securely interact with external data feeds, events, and payment methods.',
    priceHistory: generatePriceHistory(14.56, 30, 0.038),
  },
  {
    id: 'avalanche',
    symbol: 'AVAX',
    name: 'Avalanche',
    price: 38.92,
    change24h: 5.43,
    change7d: 14.21,
    marketCap: 16234567890,
    volume24h: 789012345,
    circulatingSupply: 416523456,
    color: '#E84142',
    description: 'Avalanche is a layer one blockchain that functions as a platform for decentralized applications and custom blockchain networks. It is one of Ethereum\'s rivals, aiming to unseat Ethereum as the most popular blockchain for smart contracts.',
    priceHistory: generatePriceHistory(38.92, 30, 0.05),
  },
  {
    id: 'uniswap',
    symbol: 'UNI',
    name: 'Uniswap',
    price: 9.43,
    change24h: -1.54,
    change7d: 3.67,
    marketCap: 7123456789,
    volume24h: 345678901,
    circulatingSupply: 755045678,
    color: '#FF007A',
    description: 'Uniswap is a leading decentralized crypto exchange that runs on the Ethereum blockchain. It uses an automated market maker (AMM) model to facilitate token swaps without a traditional order book.',
    priceHistory: generatePriceHistory(9.43, 30, 0.042),
  },
];

// Generate realistic price history data
function generatePriceHistory(currentPrice, days, volatility) {
  const history = [];
  let price = currentPrice * (1 - (Math.random() * 0.2));

  for (let i = days; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const change = (Math.random() - 0.48) * volatility * price;
    price = Math.max(price + change, price * 0.7);

    history.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      price: parseFloat(price.toFixed(price < 1 ? 4 : 2)),
    });
  }

  // Adjust last price to match current
  if (history.length > 0) {
    history[history.length - 1].price = currentPrice;
  }

  return history;
}

// Learn articles data
export const learnArticles = [
  {
    id: 1,
    category: 'Crypto basics',
    title: 'What is cryptocurrency?',
    description: 'Learn the basics of what cryptocurrency is and how it works.',
    readTime: '5 min read',
    difficulty: 'Beginner',
    icon: '₿',
  },
  {
    id: 2,
    category: 'Crypto basics',
    title: 'How does blockchain work?',
    description: 'Understand the technology that powers crypto — the blockchain.',
    readTime: '7 min read',
    difficulty: 'Beginner',
    icon: '🔗',
  },
  {
    id: 3,
    category: 'Bitcoin',
    title: 'What is Bitcoin?',
    description: 'Explore the world\'s first and largest cryptocurrency.',
    readTime: '6 min read',
    difficulty: 'Beginner',
    icon: '🟠',
  },
  {
    id: 4,
    category: 'Ethereum',
    title: 'What is Ethereum?',
    description: 'Learn about smart contracts and the Ethereum ecosystem.',
    readTime: '8 min read',
    difficulty: 'Intermediate',
    icon: '🔷',
  },
  {
    id: 5,
    category: 'DeFi',
    title: 'What is DeFi?',
    description: 'Discover decentralized finance and how it\'s changing banking.',
    readTime: '10 min read',
    difficulty: 'Intermediate',
    icon: '🏦',
  },
  {
    id: 6,
    category: 'NFTs',
    title: 'What are NFTs?',
    description: 'Understand non-fungible tokens and digital ownership.',
    readTime: '6 min read',
    difficulty: 'Beginner',
    icon: '🎨',
  },
  {
    id: 7,
    category: 'Investing',
    title: 'How to buy crypto safely',
    description: 'A step-by-step guide to purchasing your first cryptocurrency.',
    readTime: '8 min read',
    difficulty: 'Beginner',
    icon: '🛡️',
  },
  {
    id: 8,
    category: 'Advanced',
    title: 'What is staking?',
    description: 'Learn how to earn rewards by staking your crypto assets.',
    readTime: '9 min read',
    difficulty: 'Advanced',
    icon: '🎯',
  },
  {
    id: 9,
    category: 'Advanced',
    title: 'Understanding crypto wallets',
    description: 'Hot wallets, cold wallets — what\'s the difference and which is right for you?',
    readTime: '7 min read',
    difficulty: 'Intermediate',
    icon: '👛',
  },
];

// Utility functions
export const formatPrice = (price) => {
  if (price >= 1) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 4,
    maximumFractionDigits: 4,
  }).format(price);
};

export const formatMarketCap = (value) => {
  if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
  if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
  if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
  return `$${value.toLocaleString()}`;
};

export const formatVolume = (value) => {
  if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
  if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
  return `$${value.toLocaleString()}`;
};
