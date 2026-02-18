import React from 'react';
import { GroupedData } from '../types';
import { fmtMoney, fmtDecimal2, fmtPercent } from '../utils/formatter';
import { ArrowUp, ArrowDown } from 'lucide-react';

interface MatrixTableProps {
  title: string;
  data: GroupedData[];
  headers: string[];
}

const VarianceCell: React.FC<{ val: number, type: 'pct' | 'diff' }> = ({ val, type }) => {
  const isPositive = val > 0;
  const isNegative = val < 0;
  const colorClass = isPositive ? 'text-green-700' : isNegative ? 'text-red-600' : 'text-yellow-600';
  const suffix = type === 'pct' ? '%' : '';
  const displayVal =
    Math.abs(val).toLocaleString('es-CL', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    }) + suffix;

  return (
    <div className={`flex items-center justify-center font-semibold ${colorClass}`}>
      {isPositive && <ArrowUp className="w-3 h-3 mr-0.5" />}
      {isNegative && <ArrowDown className="w-3 h-3 mr-0.5" />}
      {displayVal}
    </div>
  );
};

const MatrixTable: React.FC<MatrixTableProps> = ({ title, data, headers }) => {
  return (
    <div className="border border-gray-200 rounded-lg shadow-sm mb-8 break-inside-avoid">
      
      {/* Título */}
      <div className="bg-corp-dark text-white px-4 py-2 font-bold uppercase text-sm">
        {title}
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-xs bg-white">

          <thead>

            {/* Fila principal */}
            <tr className="bg-gray-50 text-black uppercase text-[0.65rem] font-bold tracking-wide">

   {headers.map((h) => (
  <th
    key={h}
    rowSpan={2}
    className="
      px-3 py-2 
      text-left 
      border-r border-gray-300
      border-b border-gray-300
      align-middle
      bg-gray-50
      font-bold
      text-black
      sticky left-0
      z-20
    "
  >
    {h}
  </th>
))}



              <th colSpan={3} className="px-2 py-2 border-r border-gray-200 border-b border-gray-300 text-center">Venta (M$)</th>
              <th colSpan={2} className="px-2 py-2 border-r border-gray-200 border-b border-gray-300 text-center">Ticket Prom.</th>
              <th colSpan={2} className="px-2 py-2 border-r border-gray-200 border-b border-gray-300 text-center">Item/Bol</th>
              <th colSpan={3} className="px-2 py-2 border-r border-gray-200 border-b border-gray-300 text-center">Margen</th>
            </tr>

            {/* Subencabezado */}
            
            <tr className="bg-gray-50 text-black text-[0.65rem] font-semibold border-b border-gray-300">
              <th className="px-2 py-1 border-l border-gray-200 text-center">Real</th>
              <th className="px-2 py-1 text-center">vs PPTO</th>
              <th className="px-2 py-1 border-r border-gray-200 text-center">vs AA</th>

              <th className="px-2 py-1 text-center">Real</th>
              <th className="px-2 py-1 border-r border-gray-200 text-center">vs AA</th>

              

              <th className="px-2 py-1 text-center">Real</th>
              <th className="px-2 py-1 border-r border-gray-200 text-center">vs AA</th>

              <th className="px-2 py-1 text-center">Real</th>
              <th className="px-2 py-1 text-center">vs PPTO</th>
              <th className="px-2 py-1 text-center">vs AA</th>
            </tr>

          </thead>

         <tbody>
  {data.map((row, idx) => {
    const { kpis26, kpis25, kpisPPTO } = row;

    const calcVar = (c: number, p: number) => {
  if (!p) return 0;   // si no hay presupuesto, no mostrar 100%
  return ((c - p) / p) * 100;
};


    const calcDiff = (c: number, p: number) =>
      (c - p) * 100;

   const isTotalRow = row.keys[0]?.toUpperCase().includes('TOTAL');
const isMarketplaceMatrix = title.toUpperCase().includes('MARKETPLACE');

    return (

                <tr
  key={idx}
  className={`
    text-[0.65rem] whitespace-nowrap border-b border-gray-200 transition-colors
    ${row.keys[0]?.startsWith('TOTAL')
      ? 'bg-[#EAF3FA] font-bold'
      : 'hover:bg-blue-50'}
  `}
>
                  {!row.keys[0]?.startsWith('TOTAL') ? (
  row.keys.map((k, i) => (
    <td
      key={i}
      className={`
        px-3 py-2
        text-left
        border-r border-gray-200
        align-middle
        bg-gray-50
        font-bold
        text-black
        sticky left-0 z-20
      `}
    >
      {k}
    </td>
  ))
) : (
  <td
    colSpan={headers.length}
    className="
      px-3 py-2
      text-center
      font-bold
      text-black
      bg-[#EAF3FA]
      border-r border-gray-200
    "
  >
    {row.keys[0]}
  </td>
)}


                  <td className="px-2 py-1.5 text-right font-bold text-corp-dark">
                    {fmtMoney(kpis26.venta_neta / 1000)}
                  </td>
                  <td className="px-2 py-1.5 text-center">
  {isMarketplaceMatrix && !isTotalRow ? (
    <span className="text-black font-semibold">--</span>
  ) : (
    <VarianceCell
      val={calcVar(kpis26.venta_neta, kpisPPTO.venta_neta)}
      type="pct"
    />
  )}
</td>
                  <td className="px-2 py-1.5 text-center border-r border-gray-100">
                    <VarianceCell
                      val={calcVar(kpis26.venta_neta, kpis25.venta_neta)}
                      type="pct"
                    />
                  </td>

                  <td className="px-2 py-1.5 text-right">
                    {fmtMoney(kpis26.ticket_promedio)}
                  </td>
                  <td className="px-2 py-1.5 text-center border-r border-gray-100">
                    <VarianceCell
                      val={calcVar(kpis26.ticket_promedio, kpis25.ticket_promedio)}
                      type="pct"
                    />
                  </td>

                  
                  

                  <td className="px-2 py-1.5 text-right">
                    {fmtDecimal2(kpis26.item_por_boleta)}
                  </td>
                  <td className="px-2 py-1.5 text-center border-r border-gray-100">
                    <VarianceCell
                      val={calcVar(kpis26.item_por_boleta, kpis25.item_por_boleta)}
                      type="pct"
                    />
                  </td>

                  <td className="px-2 py-1.5 text-right font-semibold">
                    {fmtPercent(kpis26.margen)}
                  </td>
                  <td className="px-2 py-1.5 text-center">
  {isMarketplaceMatrix && !isTotalRow ? (
    <span className="text-black font-semibold">--</span>
  ) : (
    <VarianceCell
      val={calcDiff(kpis26.margen, kpisPPTO.margen)}
      type="diff"
    />
  )}
</td>

                  <td className="px-2 py-1.5 text-center">
                    <VarianceCell
                      val={calcDiff(kpis26.margen, kpis25.margen)}
                      type="diff"
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>

        </table>
      </div>
    </div>
  );
};

export default MatrixTable;
