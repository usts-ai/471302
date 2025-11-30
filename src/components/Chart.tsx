import React from 'react';
import { motion } from 'framer-motion';

interface ChartProps {
  data: {
    labels: string[];
    values: number[];
  };
}

const Chart: React.FC<ChartProps> = ({ data }) => {
  const maxValue = Math.max(...data.values);
  const chartHeight = 200;

  return (
    <div className="relative" style={{ height: `${chartHeight}px` }}>
      <svg className="w-full h-full" viewBox={`0 0 ${data.labels.length * 60} ${chartHeight}`}>
        {data.values.map((value, index) => {
          const barHeight = (value / maxValue) * (chartHeight - 40);
          const x = index * 60 + 20;
          const y = chartHeight - barHeight - 20;
          const width = 30;

          return (
            <g key={index}>
              <motion.rect
                initial={{ height: 0, y: chartHeight - 20 }}
                animate={{ height: barHeight, y }}
                transition={{ delay: index * 0.1, duration: 0.5, type: 'spring' }}
                x={x}
                y={y}
                width={width}
                height={barHeight}
                fill="url(#gradient)"
                rx="4"
                className="hover:opacity-80 transition-opacity cursor-pointer"
              />
              <text
                x={x + width / 2}
                y={chartHeight - 5}
                textAnchor="middle"
                className="fill-purple-200 text-xs font-medium"
              >
                {data.labels[index]}
              </text>
              <motion.text
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.1 + 0.3 }}
                x={x + width / 2}
                y={y - 5}
                textAnchor="middle"
                className="fill-white text-xs font-semibold"
              >
                {value}
              </motion.text>
            </g>
          );
        })}
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="1" />
            <stop offset="100%" stopColor="#9333ea" stopOpacity="1" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export default Chart;
