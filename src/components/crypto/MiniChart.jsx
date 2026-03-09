import { LineChart, Line, ResponsiveContainer } from 'recharts';

// Sparkline mini chart shown in asset rows
const MiniChart = ({ data, isPositive }) => {
  const color = isPositive ? '#05B169' : '#F45532';

  return (
    <ResponsiveContainer width="100%" height={40}>
      <LineChart data={data}>
        <Line
          type="monotone"
          dataKey="price"
          stroke={color}
          strokeWidth={1.5}
          dot={false}
          isAnimationActive={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default MiniChart;
