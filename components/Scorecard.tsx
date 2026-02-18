import React from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { fmtMoney, fmtPercent, fmtDecimal2 } from '../utils/formatter';

interface ScorecardProps {
  title: string;
  value: number;
  format?: 'money' | 'percent' | 'decimal';
  color?: string;
  comparisons: {
    label: string;
    current: number;
    baseline: number;
    type: 'pct' | 'diff';
  }[];
}

const Scorecard: React.FC<ScorecardProps> = ({
  title,
  value,
  format = 'money',
  color = '#12239E',
  comparisons
}) => {

  const formattedValue =
    format === 'money'
      ? fmtMoney(value)
      : format === 'percent'
      ? fmtPercent(value)
      : fmtDecimal2(value);

  // Padding inferior dinámico
  const bottomPadding = comparisons.length === 1 ? 'pb-3' : 'pb-1';

  // 🔥 Detectar si es Venta o Margen
  const isVentaOMargen =
    title.toUpperCase().includes('VENTA') ||
    title.toUpperCase().includes('MARGEN');

  return (
    <div
      className="rounded-[18px] h-[92px] px-1 py-2 flex flex-col items-center text-center transition-transform duration-300"
      style={{
        background: '#ffffff',
        border: '3px solid #4472C4',
        boxShadow: '0 4px 6px rgba(0,0,0,0.18)'
      }}
    >
      {/* Top Section */}
      <div className="w-full flex flex-col items-center mt-0.5">
        <p className="text-[0.65rem] font-bold uppercase text-[#666] tracking-wider mb-2 truncate w-full">
          {title}
        </p>

        <div
          className="text-[1.25rem] font-black leading-none truncate w-full"
          style={{ color }}
        >
          {formattedValue}
        </div>
      </div>

      {/* Bottom Section */}
      <div
        className={`flex flex-col gap-1 w-full items-center mt-auto ${bottomPadding}`}
        style={{
          marginTop: isVentaOMargen ? '8px' : undefined
        }}
      >
        {comparisons.map((comp, idx) => {
          let val = 0;

          if (comp.type === 'pct') {
            val =
              comp.baseline === 0
                ? comp.current > 0
                  ? 100
                  : 0
                : ((comp.current - comp.baseline) / comp.baseline) * 100;
          } else {
            val = (comp.current - comp.baseline) * 100;
          }

          const isPositive = val > 0;
          const isNegative = val < 0;

          const displayVal =
            Math.abs(val).toLocaleString('es-CL', {
              minimumFractionDigits: 1,
              maximumFractionDigits: 1
            }) + (comp.type === 'pct' ? '%' : ' pp');

          const colorStyle = isPositive
            ? '#15803d'
            : isNegative
            ? '#dc2626'
            : '#eab308';

          return (
            <div
              key={idx}
              className="flex items-center justify-center gap-1 text-[0.65rem] font-bold px-[6px] py-[0px] rounded-[20px] max-w-full"
            >
              <span
                style={{ color: colorStyle }}
                className="flex items-center whitespace-nowrap"
              >
                {isPositive && <ArrowUp className="w-2 h-2 mr-0.5" />}
                {isNegative && <ArrowDown className="w-2 h-2 mr-0.5" />}
                {displayVal}
              </span>

              <span className="text-gray-400 text-[0.6rem] truncate">
                {comp.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Scorecard;
