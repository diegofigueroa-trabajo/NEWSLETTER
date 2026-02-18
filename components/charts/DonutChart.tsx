import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { fmtMoney } from '../../utils/formatter';

interface PieChartData {
  name: string;
  value: number;
}

interface DonutChartProps {
  data: PieChartData[];
  variant?: 'genero' | 'categoria' | 'ranking';
}

const PALETTE = [
  '#12239E',
  '#02769B',
  '#00CBCC',
  '#3FCDFF',
  '#5B9BD5'
];

const lightenColor = (color: string, percent: number): string => {
  const num = parseInt(color.replace("#", ""), 16);
  const amt = Math.round(2.55 * percent);
  const R = (num >> 16) + amt;
  const G = ((num >> 8) & 0x00FF) + amt;
  const B = (num & 0x0000FF) + amt;

  return "#" + (
    0x1000000 +
    (R < 255 ? (R < 1 ? 0 : R) : 255) * 0x10000 +
    (G < 255 ? (G < 1 ? 0 : G) : 255) * 0x100 +
    (B < 255 ? (B < 1 ? 0 : B) : 255)
  ).toString(16).slice(1);
};

const darkenColor = (color: string, percent: number): string => {
  return lightenColor(color, -percent);
};

const renderCustomizedLabel = (props: any) => {
  const { cx, cy, midAngle, outerRadius, payload, value, percent } = props;
  if (percent < 0.005) return null;

  const RADIAN = Math.PI / 180;
  const radius = outerRadius * 1.15;

  let x = cx + radius * Math.cos(-midAngle * RADIAN);
  let y = cy + radius * Math.sin(-midAngle * RADIAN);

  const width = 80;
  const height = 26;

  const textName = payload.name || '';
  const normalizedName = textName.toUpperCase();

  if (normalizedName.includes('NIÑA') || normalizedName.includes('NINA')) {
      y -= 35;
      x += 5;
  }
  if (normalizedName.includes('NIÑO') || normalizedName.includes('NINO')) {
      y += 10;
  }

  return (
    <g transform={`translate(${x},${y})`} style={{ pointerEvents: 'none' }}>
      <rect
        x={-width / 2 + 2}
        y={-height / 2 + 2}
        width={width}
        height={height}
        rx={6}
        fill="rgba(0,0,0,0.18)"
      />

      <rect
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        rx={6}
        fill="#ffffff"
        stroke="#e5e7eb"
        strokeWidth={1}
      />

      <text
        x={0}
        y={-5}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="#1f2937"
        style={{
          fontSize: '7px',
          fontWeight: 800,
          fontFamily: 'Montserrat, sans-serif',
          textTransform: 'uppercase'
        }}
      >
        {textName.length > 14 ? textName.substring(0, 12) + '..' : textName}
      </text>

      <text
        x={0}
        y={6}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="#000000"
        style={{
          fontSize: '8px',
          fontWeight: 700,
          fontFamily: 'Montserrat, sans-serif'
        }}
      >
        {fmtMoney(value)}
      </text>
    </g>
  );
};

const DonutChart: React.FC<DonutChartProps> = ({ data, variant = 'ranking' }) => {

  const sortedData = data
    .map(d => ({ ...d, value: d.value / 1000 }))
    .sort((a, b) => b.value - a.value);

  const chartId = useMemo(() => Math.random().toString(36).substr(2, 9), []);

  const getColor = (name: string, index: number) => {
    const normalized = name.toUpperCase();

    if (variant === 'genero') {
      if (normalized.includes('HOMBRE')) return '#12239E';
      if (normalized.includes('MUJER')) return '#02769B';
      if (normalized.includes('UNISEX')) return '#00CBCC';
      if (normalized.includes('NIÑO') || normalized.includes('NINO')) return '#3FCDFF';
      if (normalized.includes('NIÑA') || normalized.includes('NINA')) return '#5B9BD5';
      return '#3FCDFF';
    }

    if (variant === 'categoria') {
      if (normalized.includes('CALZADO')) return '#12239E';
      if (normalized.includes('VESTUARIO')) return '#02769B';
      if (normalized.includes('ACCESORIOS')) return '#00CBCC';
      return '#3FCDFF';
    }

    return PALETTE[index] || '#5B9BD5';
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart margin={{ top: 5, right: 10, bottom: 10, left: 10 }}>
        <defs>
          {sortedData.map((entry, index) => {
            const baseColor = getColor(entry.name, index);
            const lighter = lightenColor(baseColor, 12);
            const darker = darkenColor(baseColor, 22);

            return (
              <radialGradient
                key={`grad-${chartId}-${index}`}
                id={`grad-${chartId}-${index}`}
                cx="50%"
                cy="42%"
                r="85%"
              >
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.015" />
                <stop offset="45%" stopColor={lighter} />
                <stop offset="88%" stopColor={baseColor} />
                <stop offset="100%" stopColor={darker} />
              </radialGradient>
            );
          })}

          <filter id={`shadow-${chartId}`} x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="rgba(0,0,0,0.25)" />
          </filter>
        </defs>

        <Pie
          data={sortedData}
          cx="50%"
          cy="50%"
          innerRadius="34%"
          outerRadius="74%"
          paddingAngle={3}
          dataKey="value"
          nameKey="name"
          stroke="rgba(255,255,255,0.9)"
          strokeWidth={1.5}
          cornerRadius={6}
          label={renderCustomizedLabel}
          labelLine={false}
          isAnimationActive={false}
          filter={`url(#shadow-${chartId})`}
        >
          {sortedData.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={`url(#grad-${chartId}-${index})`}
            />
          ))}
        </Pie>

        <Tooltip
          formatter={(value: number) => fmtMoney(value)}
          contentStyle={{
            borderRadius: '10px',
            border: '1px solid #ddd',
            boxShadow: '0 6px 18px rgba(0,0,0,0.15)'
          }}
          itemStyle={{ color: '#12239E', fontWeight: 700 }}
        />

      </PieChart>
    </ResponsiveContainer>
  );
};

export default DonutChart;
