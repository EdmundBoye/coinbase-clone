import { useNavigate } from 'react-router-dom';
import { formatPrice, formatMarketCap } from '../../data/cryptoData';
import MiniChart from './MiniChart';

// Single row in the crypto asset table
const CryptoRow = ({ asset, rank }) => {
  const navigate = useNavigate();
  const isPositive = asset.change24h >= 0;

  return (
    <tr
      onClick={() => navigate(`/asset/${asset.id}`)}
      className="border-b border-cb-border hover:bg-white/5 cursor-pointer transition-colors group"
    >
      {/* Rank */}
      <td className="py-4 pl-4 pr-2 text-sm text-cb-gray w-12">
        {rank}
      </td>

      {/* Asset info */}
      <td className="py-4 px-3">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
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
      </td>

      {/* Price */}
      <td className="py-4 px-3 text-right">
        <span className="font-semibold text-white text-sm">
          {formatPrice(asset.price)}
        </span>
      </td>

      {/* 24h change */}
      <td className="py-4 px-3 text-right">
        <span className={`text-sm font-semibold ${isPositive ? 'text-cb-green' : 'text-cb-red'}`}>
          {isPositive ? '+' : ''}{asset.change24h.toFixed(2)}%
        </span>
      </td>

      {/* Market Cap - hidden on mobile */}
      <td className="py-4 px-3 text-right hidden md:table-cell">
        <span className="text-sm text-cb-gray-light">
          {formatMarketCap(asset.marketCap)}
        </span>
      </td>

      {/* Mini chart - hidden on small screens */}
      <td className="py-4 px-3 hidden lg:table-cell">
        <div className="w-28 ml-auto">
          <MiniChart data={asset.priceHistory} isPositive={isPositive} />
        </div>
      </td>

      {/* Buy button */}
      <td className="py-4 px-4 text-right">
        <button
          onClick={(e) => {
            e.stopPropagation();
          }}
          className="bg-cb-blue/10 text-cb-blue hover:bg-cb-blue hover:text-white text-xs font-semibold px-4 py-1.5 rounded-full transition-all duration-200 whitespace-nowrap"
        >
          Buy
        </button>
      </td>
    </tr>
  );
};

export default CryptoRow;
