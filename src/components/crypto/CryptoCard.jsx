import { useNavigate } from 'react-router-dom';
import { formatPrice } from '../../data/cryptoData';
import MiniChart from './MiniChart';

// Card-style display for crypto assets
const CryptoCard = ({ asset }) => {
  const navigate = useNavigate();
  const isPositive = asset.change24h >= 0;

  return (
    <div
      onClick={() => navigate(`/asset/${asset.id}`)}
      className="bg-cb-dark-2 border border-cb-border rounded-2xl p-5 hover-lift cursor-pointer hover:border-gray-600 transition-all duration-200 group"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm"
            style={{ backgroundColor: asset.color }}
          >
            {asset.symbol.charAt(0)}
          </div>
          <div>
            <p className="font-semibold text-white text-sm group-hover:text-cb-blue transition-colors">
              {asset.name}
            </p>
            <p className="text-cb-gray text-xs">{asset.symbol}</p>
          </div>
        </div>
        <span className={`text-sm font-semibold ${isPositive ? 'text-cb-green' : 'text-cb-red'}`}>
          {isPositive ? '+' : ''}{asset.change24h.toFixed(2)}%
        </span>
      </div>

      {/* Mini chart */}
      <div className="mb-3">
        <MiniChart data={asset.priceHistory} isPositive={isPositive} />
      </div>

      {/* Price */}
      <p className="text-lg font-bold text-white">
        {formatPrice(asset.price)}
      </p>
    </div>
  );
};

export default CryptoCard;
