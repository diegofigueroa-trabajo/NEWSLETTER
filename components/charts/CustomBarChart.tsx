import React from 'react';
import { CleanedRow } from '../../types';
import { fmtMoney, fmtInt } from '../../utils/formatter';

interface CustomBarChartProps {
  data: CleanedRow[];
}

const CustomBarChart: React.FC<CustomBarChartProps> = ({ data }) => {

  const groups: Record<string, { venta: number; unidades: number }> = {};
  data.forEach(r => {
    if (!groups[r.canal]) groups[r.canal] = { venta: 0, unidades: 0 };
    groups[r.canal].venta += r.venta_neta;
    groups[r.canal].unidades += r.unidades;
  });

  const sorted = Object.entries(groups).sort((a, b) => b[1].venta - a[1].venta);
  if (sorted.length === 0) return <div>Sin datos</div>;

  const maxVal = sorted[0][1].venta;

  const getBarColor = (label: string) => {
    switch (label) {
      case 'BRICK & LIFE': return '#12239E';
      case 'ECOMMERCE': return '#02769B';
      case 'MARKETPLACE': return '#00CBCC';
      default: return '#999999';
    }
  };

  return (
    <div className="w-full h-full overflow-visible">

      {/* 🔹 Columna original restaurada */}
      <div className="grid grid-cols-[72px_1fr_max-content] gap-x-2 gap-y-8 w-full items-center">

        {sorted.map(([label, d]) => {

          const pct = (d.venta / maxVal) * 100;
          const color = getBarColor(label);

          return (
            <React.Fragment key={label}>

              {/* Label */}
              <div className="text-left font-extrabold text-[0.65rem] text-[#333] uppercase whitespace-nowrap">
                {label}
              </div>

              {/* Barra */}
              <div className="w-full relative h-[30px] flex items-center overflow-visible">

                <div
                  className="relative h-[30px] min-w-[18px]"
                  style={{ width: `${pct}%` }}
                >

                  {/* Cara frontal con bisel fino */}
                  <div
                    className="absolute inset-0 z-30 rounded-sm"
                    style={{
                      backgroundColor: color,
                      backgroundImage:
                        'linear-gradient(180deg, rgba(255,255,255,0.18), rgba(255,255,255,0.04) 45%, rgba(0,0,0,0.18) 100%)',
                      boxShadow:
                        'inset 0 -0.5px 1px rgba(200,200,200,0.35)'
                    }}
                  />

                  {/* Cara superior */}
                  <div
                    className="absolute -top-[6px] left-0 h-[6px] w-full origin-bottom-left z-20 rounded-t-sm"
                    style={{
                      transform: 'skewX(-35deg)',
                      backgroundColor: color,
                      backgroundImage:
                        'linear-gradient(180deg, rgba(255,255,255,0.35), rgba(255,255,255,0.1))'
                    }}
                  />

                  {/* Cara lateral */}
                  <div
                    className="absolute top-0 -right-[5px] w-[5px] h-full origin-top-left z-10 rounded-r-sm"
                    style={{
                      transform: 'skewY(-45deg)',
                      backgroundColor: color,
                      backgroundImage:
                        'linear-gradient(90deg, rgba(0,0,0,0.15), rgba(0,0,0,0.05))'
                    }}
                  />

                </div>
              </div>

              {/* Valores */}
              <div className="flex flex-col justify-center text-right min-w-[72px] leading-tight pl-2">
                <span className="font-black text-[0.65rem] text-[#12239E]">
                  {fmtMoney(d.venta / 1000)}
                </span>
                <span className="font-semibold text-[0.55rem] text-[#666]">
                  {fmtInt(d.unidades)} Un.
                </span>
              </div>

            </React.Fragment>
          );
        })}

      </div>
    </div>
  );
};

export default CustomBarChart;



