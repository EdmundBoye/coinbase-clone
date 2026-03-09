import { useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { formatPrice } from '../../data/cryptoData';

const timeRanges = ['1D', '1W', '1M', '3M', '1Y', 'ALL'];

// Custom tooltip component for the chart
const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-cb-dark-3 border border-cb-border rounded-xl px-3 py-2 shadow-xl">
        <p className="text-white font-semibold text-sm">{formatPrice(payload[0].value)}</p>
        <p className="text-cb-gray text-xs">{payload[0].payload.date}</p>
      </div>
    );
  }
  return null;
};

const PriceChart = ({ asset }) => {
  const [activeRange, setActiveRange] = useState('1M');
  const isPositive = asset.change24h >= 0;
  const color = isPositive ? '#05B169' : '#F45532';

  // Slice data based on time range
  const getChartData = () => {
    const history = asset.priceHistory;
    const ranges = {
      '1D': 1,
      '1W': 7,
      '1M': 30,
      '3M': 30, // Using available data
      '1Y': 30,
      'ALL': 30,
    };
    return history.slice(-ranges[activeRange]);
  };

  const chartData = getChartData();

  return (
    <div className="w-full">
      {/* Time range selector */}
      <div className="flex items-center gap-1 mb-6">
        {timeRanges.map(range => (
          <button
            key={range}
            onClick={() => setActiveRange(range)}
            className={`px-3 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 ${
              activeRange === range
                ? 'bg-cb-blue text-white'
                : 'text-cb-gray-light hover:text-white hover:bg-white/5'
            }`}
          >
            {range}
          </button>
        ))}
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={chartData} margin={{ top: 5, right: 0, left: 0, bottom: 5 }}>
          <defs>
            <linearGradient id={`gradient-${asset.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.15} />
              <stop offset="95%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#2C2F36" vertical={false} />
          <XAxis
            dataKey="date"
            tick={{ fill: '#98A1B2', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            tick={{ fill: '#98A1B2', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(value) => {
              if (value >= 1000) return `$${(value / 1000).toFixed(0)}k`;
              if (value < 1) return `$${value.toFixed(4)}`;
              return `$${value.toFixed(0)}`;
            }}
            width={70}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="price"
            stroke={color}
            strokeWidth={2}
            fill={`url(#gradient-${asset.id})`}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PriceChart;
