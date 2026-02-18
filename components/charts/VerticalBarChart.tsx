import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LabelList
} from 'recharts';
import { CleanedRow } from '../../types';
import { fmtMoney } from '../../utils/formatter';

interface VerticalBarChartProps {
  data26: CleanedRow[];
  data25: CleanedRow[];
}

const VerticalBarChart: React.FC<VerticalBarChartProps> = ({ data26, data25 }) => {

  // 🔥 Agrupación incluyendo unidades
  const groups: Record<string, {
    v26: number;
    v25: number;
    u26: number;
    u25: number;
  }> = {};

  data26.forEach(r => {
    const tipo = (r.tipo_producto || 'SIN CATEGORIA').trim().toUpperCase();
    if (!groups[tipo]) {
      groups[tipo] = { v26: 0, v25: 0, u26: 0, u25: 0 };
    }
    groups[tipo].v26 += r.venta_neta;
    groups[tipo].u26 += r.unidades || 0;
  });

  data25.forEach(r => {
    const tipo = (r.tipo_producto || 'SIN CATEGORIA').trim().toUpperCase();
    if (!groups[tipo]) {
      groups[tipo] = { v26: 0, v25: 0, u26: 0, u25: 0 };
    }
    groups[tipo].v25 += r.venta_neta;
    groups[tipo].u25 += r.unidades || 0;
  });

  const chartData = Object.entries(groups)
    .sort((a, b) => b[1].v26 - a[1].v26)
    .slice(0, 10)
    .map(([key, val]) => ({
      name: key,
      '2026': val.v26 / 1000,
      '2025': val.v25 / 1000,
      u2026: val.u26,
      u2025: val.u25
    }));

  // 🔥 Separador de miles para unidades
  const formatUnits = (value: number) =>
    new Intl.NumberFormat('es-CL').format(value);

  // 🔥 Label personalizado por barra
  const renderLabel2026 = (props: any) => {
  const { x, y, width, value, index } = props;

  if (value == null) return null;

  const unidades = chartData[index]?.u2026 ?? 0;

  return (
    <g>
      <text
        x={x + width / 2}
        y={y - 14}
        textAnchor="middle"
        fontSize={11}
        fontWeight={700}
        fill="#111827"
      >
        {fmtMoney(value * 1000)}
      </text>
      <text
        x={x + width / 2}
        y={y - 2}
        textAnchor="middle"
        fontSize={10}
        fill="#6B7280"
      >
        {unidades.toLocaleString('es-CL')} u
      </text>
    </g>
  );
};

const renderLabel2025 = (props: any) => {
  const { x, y, width, value, index } = props;

  if (value == null) return null;

  const unidades = chartData[index]?.u2025 ?? 0;

  return (
    <g>
      <text
        x={x + width / 2}
        y={y - 14}
        textAnchor="middle"
        fontSize={11}
        fontWeight={700}
        fill="#111827"
      >
        {fmtMoney(value * 1000)}
      </text>
      <text
        x={x + width / 2}
        y={y - 2}
        textAnchor="middle"
        fontSize={10}
        fill="#6B7280"
      >
        {unidades.toLocaleString('es-CL')} u
      </text>
    </g>
  );
};

  // 🔥 Custom tick dinámico
  const renderCustomTick = (props: any) => {
    const { x, y, payload } = props;
    const words = payload.value.split(" ");

    if (words.length === 1) {
      return (
        <g transform={`translate(${x},${y + 15})`}>
          <text
            textAnchor="middle"
            fill="#374151"
            fontSize={9}
            fontWeight={600}
          >
            {payload.value}
          </text>
        </g>
      );
    }

    const mid = Math.ceil(words.length / 2);
    const firstLine = words.slice(0, mid).join(" ");
    const secondLine = words.slice(mid).join(" ");

    return (
      <g transform={`translate(${x},${y + 15}) rotate(-45)`}>
        <text
          textAnchor="end"
          fill="#374151"
          fontSize={9}
          fontWeight={600}
        >
          <tspan x="0" dy="0">{firstLine}</tspan>
          <tspan x="0" dy="14">{secondLine}</tspan>
        </text>
      </g>
    );
  };

  return (
    <ResponsiveContainer width={800} height={620}>
      <BarChart
        data={chartData}
        margin={{ top: 20, right: 80, left: 0, bottom: 190 }}
        barCategoryGap="130%"
        barGap={2}
      >

        <XAxis
          dataKey="name"
          interval={0}
          height={90}
          tick={renderCustomTick}
        />

        <YAxis
          hide
          domain={[0, 'dataMax']}
        />

        <Tooltip
          formatter={(val: number) => fmtMoney(val * 1000)}
          cursor={{ fill: '#EEF2FF' }}
          contentStyle={{
            borderRadius: '12px',
            border: 'none',
            boxShadow: '0 6px 18px rgba(0,0,0,0.12)',
            fontSize: '13px'
          }}
        />

        <Legend
          verticalAlign="bottom"
          align="center"
          iconType="circle"
          wrapperStyle={{
            fontSize: '13px',
            fontWeight: 600,
            paddingTop: 20
          }}
        />

        <Bar
  dataKey="2026"
  fill="#12239E"
  radius={[8, 8, 0, 0]}
  barSize={30}
>
  <LabelList content={renderLabel2026} />
</Bar>

<Bar
  dataKey="2025"
  fill="#00CBCC"
  radius={[8, 8, 0, 0]}
  barSize={30}
>
  <LabelList content={renderLabel2025} />
</Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default VerticalBarChart;

