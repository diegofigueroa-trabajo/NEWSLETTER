import React from 'react';
import { CleanedRow, KPI } from '../types';
import { groupByForChart } from '../utils/dataProcessor';

interface ExecutiveSummaryProps {
  data26: CleanedRow[];
  kpis26: KPI;
  kpisPPTO: KPI;
}

const ExecutiveSummary: React.FC<ExecutiveSummaryProps> = ({ data26, kpis26, kpisPPTO }) => {
  const colData = groupByForChart(data26, 'coleccion');
  const topCol = colData.length > 0 ? colData[0].name : 'de temporada';
  const gapPPTO = kpisPPTO.venta_neta > 0 ? ((kpis26.venta_neta - kpisPPTO.venta_neta) / kpisPPTO.venta_neta) : 0;
  const ipt26 = kpis26.item_por_boleta;

  let intro = "La semana analizada revela un comportamiento mixto en el desempeño general.";
  let salesAction = "";
  let specificTactic = "";
  let channelFocus = "";

  if (gapPPTO < 0) {
    salesAction = "Con la venta situándose por debajo del presupuesto, la prioridad inmediata es la activación de tráfico calificado.";
    specificTactic = "Ejecutar acciones tácticas de 'Flash Sale' durante el fin de semana en Ecommerce para recuperar volumen sin sacrificar margen estructural.";
    channelFocus = "En BRICK & LIFE, reforzar el entrenamiento en venta sugestiva para maximizar la conversión del tráfico existente.";
  } else {
    salesAction = "Con la venta superando las metas presupuestarias, el foco estratégico se desplaza hacia la optimización de la rentabilidad.";
    specificTactic = "Reducir la profundidad promocional en productos 'Core' y 'Best Sellers' para blindar el margen bruto.";
    channelFocus = "Aprovechar el buen momento de BRICK & LIFE para introducir mix de mayor valor y testear elasticidad de precios.";
  }

  const iptAction = ipt26 < 1.8 
    ? "Para elevar el Item por Boleta, implementar mecánicas de 'Bundle' (2x, 3x) en categorías complementarias."
    : "Capitalizar el buen Item por Boleta potenciando el upselling hacia productos de mayor ticket promedio.";

  return (
    <div className="text-gray-800 text-[13px] leading-snug text-justify">
      <p className="mb-3">
        {intro} {salesAction}
      </p>

      <p className="mb-3 font-semibold text-corp-dark text-[13px]">
        Como experto en retail, propongo las siguientes acciones:
      </p>

      <ul className="list-disc pl-4 space-y-1">
        <li>
          <strong>Estrategia de Ventas:</strong> {specificTactic} Esto permitirá corregir la desviación detectada y alinear el resultado con el forecast mensual.
        </li>
        <li>
          <strong>Eficiencia de Inventario:</strong> {iptAction} Focalizar exhibición en la colección <strong>"{topCol}"</strong> para acelerar la rotación de stock estacional.
        </li>
        <li>
          <strong>Gestión de Canales:</strong> {channelFocus} En Marketplace, asegurar disponibilidad de stock en el Top 10 de productos.
        </li>
        <li>
          <strong>Fidelización:</strong> Activar campañas de CRM segmentadas a clientes con alta frecuencia de compra, ofreciendo beneficios exclusivos para sostener la recurrencia.
        </li>
      </ul>
    </div>
  );
};

export default ExecutiveSummary;
