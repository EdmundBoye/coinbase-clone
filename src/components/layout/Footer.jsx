import { Link } from 'react-router-dom';

const Footer = () => {
  const footerLinks = {
    'Coinbase': [
      { label: 'About', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Affiliates', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Press', href: '#' },
      { label: 'Investors', href: '#' },
    ],
    'Products': [
      { label: 'Buy/Sell', href: '#' },
      { label: 'Exchange', href: '#' },
      { label: 'Advanced Trade', href: '#' },
      { label: 'Coinbase One', href: '#' },
      { label: 'Prime', href: '#' },
      { label: 'Wallet', href: '#' },
    ],
    'Learn': [
      { label: 'What is crypto?', href: '/learn' },
      { label: 'What is Bitcoin?', href: '/learn' },
      { label: 'What is Ethereum?', href: '/learn' },
      { label: 'Crypto glossary', href: '/learn' },
      { label: 'How to buy crypto', href: '/learn' },
      { label: 'Asset prices', href: '/explore' },
    ],
    'Support': [
      { label: 'Help Center', href: '#' },
      { label: 'Contact us', href: '#' },
      { label: 'Create account', href: '/signup' },
      { label: 'Identity verification', href: '#' },
      { label: 'Account information', href: '#' },
      { label: 'Payment methods', href: '#' },
    ],
  };

  return (
    <footer className="bg-cb-dark-2 border-t border-cb-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Logo & tagline */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-full bg-cb-blue flex items-center justify-center">
              <div className="w-4 h-4 rounded-full bg-white opacity-90"></div>
            </div>
            <span className="text-white font-bold text-xl">Coinbase</span>
          </div>
          <p className="text-cb-gray-light text-sm max-w-xs">
            The most trusted place for people and businesses to buy, sell, and manage crypto.
          </p>
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-semibold text-sm mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-cb-gray-light hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social icons */}
        <div className="flex items-center gap-4 mb-8">
          {/* Twitter/X */}
          <a href="#" className="w-9 h-9 rounded-full border border-cb-border flex items-center justify-center text-cb-gray-light hover:text-white hover:border-gray-500 transition-colors">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>
          {/* LinkedIn */}
          <a href="#" className="w-9 h-9 rounded-full border border-cb-border flex items-center justify-center text-cb-gray-light hover:text-white hover:border-gray-500 transition-colors">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>
          {/* Facebook */}
          <a href="#" className="w-9 h-9 rounded-full border border-cb-border flex items-center justify-center text-cb-gray-light hover:text-white hover:border-gray-500 transition-colors">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </a>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-cb-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-cb-gray text-sm">
            © {new Date().getFullYear()} Coinbase. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-cb-gray text-sm hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-cb-gray text-sm hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="text-cb-gray text-sm hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
