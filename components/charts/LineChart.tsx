import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { CleanedRow } from '../../types';
import { fmtMoney } from '../../utils/formatter';

interface HourlyLineChartProps {
  data: CleanedRow[];
}

const HourlyLineChart: React.FC<HourlyLineChartProps> = ({ data }) => {

  const hours = Array.from({ length: 24 }, (_, i) => i);

  const chartData = hours.map(h => {
    const brick =
      data
        .filter(d => d.hora === h && d.canal === 'BRICK & LIFE')
        .reduce((sum, r) => sum + r.venta_neta, 0) / 1000;

    const ecom =
      data
        .filter(d => d.hora === h && d.canal === 'ECOMMERCE')
        .reduce((sum, r) => sum + r.venta_neta, 0) / 1000;

    const mkt =
      data
        .filter(d => d.hora === h && d.canal === 'MARKETPLACE')
        .reduce((sum, r) => sum + r.venta_neta, 0) / 1000;

    return {
      hour: h,
      brick,
      ecom,
      mkt
    };
  });

  /* 🔥 Formateador miles con punto */
  const formatThousands = (num: number) => {
    return num
      .toFixed(0)
      .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  /* 🔥 Dot personalizado con label elegante */
  const renderBrickDot = (props: any) => {
  const { cx, cy, value, payload } = props;

  if (!value || value <= 0) return null;
  if (payload.hour < 10 || payload.hour > 20) return null;

  return (
    <g>
      {/* Punto */}
      <circle cx={cx} cy={cy} r={3} fill="#118DFF" />

      {/* Texto más pequeño y fino */}
      <text
        x={cx}
        y={cy - 12}
        textAnchor="middle"
        fontSize={8}
        fontWeight={700}
        fill="#000000"
        stroke="white"
        strokeOpacity={0.65}
        strokeWidth={2}
        paintOrder="stroke"
      >
        ${formatThousands(value)}
      </text>
    </g>
  );
};
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={chartData}
        margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          vertical={false}
          stroke="#e5e7eb"
        />

        <XAxis
          dataKey="hour"
          tick={{ fontSize: 10 }}
          interval={0}
          label={{
            value: 'Hora del día',
            position: 'insideBottom',
            offset: -5,
            fontSize: 10
          }}
        />

        <YAxis
          tick={{ fontSize: 10 }}
          tickFormatter={(val) => `$${val}`}
        />

        <Tooltip
          formatter={(val: number) => fmtMoney(val * 1000)}
          labelFormatter={(label) => `${label}:00 hrs`}
          contentStyle={{
            borderRadius: '8px',
            border: '1px solid #eee'
          }}
        />

        <Legend
          verticalAlign="bottom"
          height={50}
          wrapperStyle={{
            fontSize: '10px',
            fontWeight: 700,
            paddingTop: '25px'
          }}
        />

        {/* 🔵 BRICK & LIFE */}
        <Line
          type="monotone"
          dataKey="brick"
          name="BRICK & LIFE"
          stroke="#118DFF"
          strokeWidth={3}
          dot={renderBrickDot}
          activeDot={{ r: 5 }}
        />

        {/* 🟢 ECOMMERCE */}
        <Line
          type="monotone"
          dataKey="ecom"
          name="ECOMMERCE"
          stroke="#00CBCC"
          strokeWidth={3}
          dot={{ r: 2 }}
          activeDot={{ r: 5 }}
        />

        {/* 🔵 MARKETPLACE */}
        <Line
          type="monotone"
          dataKey="mkt"
          name="MARKETPLACE"
          stroke="#12239E"
          strokeWidth={3}
          dot={{ r: 2 }}
          activeDot={{ r: 5 }}
        />

      </LineChart>
    </ResponsiveContainer>
  );
};

export default HourlyLineChart;

