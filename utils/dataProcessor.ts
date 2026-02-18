import { CleanedRow, DatasetType, KPI, RawCsvRow, GroupedData, PieChartData } from '../types';

const parseNum = (val: string | number | undefined): number => {
  if (typeof val === 'number') return val;
  if (!val) return 0;
  // Handle various formats: "1.000,00" (ES) or "1000.00" (EN)
  const str = String(val).trim();
  
  // If it contains dots and commas, assume dot is thousand, comma is decimal (CL Standard)
  if (str.includes('.') && str.includes(',')) {
      return parseFloat(str.replace(/\./g, '').replace(',', '.')) || 0;
  }
  // If only comma, assume decimal
  if (str.includes(',')) {
      return parseFloat(str.replace(',', '.')) || 0;
  }
  // Standard parse
  return parseFloat(str) || 0;
};

export const processCsvData = (data: RawCsvRow[]): CleanedRow[] => {
  return data.map(row => {
    let rawTipo = row.tipo_venta ? row.tipo_venta.toUpperCase().trim() : '';
    let year = 2026;

    if (row.anio) {
      year = parseInt(String(row.anio));
    } else if (row.fecha) {
      // Robust year detection for format agnostic parsing (e.g., DD/MM/YYYY, YYYY-MM-DD)
      const dateStr = String(row.fecha);
      if (dateStr.includes('2025')) year = 2025;
      else if (dateStr.includes('2026')) year = 2026;
    }

    let datasetType: DatasetType = 'IGNORE';
    if (rawTipo === 'PPTO') {
      datasetType = (year === 2026) ? 'PPTO' : 'IGNORE';
    } else if (rawTipo === 'FACTURADA' || rawTipo === 'PRE-FACTURADA') {
      datasetType = (year === 2025) ? 'REAL25' : 'REAL26';
    }

    return {
      venta_neta: parseNum(row.venta_neta),
      venta_bruta: parseNum(row.venta_bruta),
      unidades: parseNum(row.unidades),
      contribucion: parseNum(row.contribucion),
      boleta_oc: row.boleta_oc || row.documento || "S/N",
      fecha: row.fecha ? String(row.fecha) : '',
      hora: typeof row.hora === 'string' ? parseInt(row.hora) : (row.hora || 0),
      canal: row.canal ? row.canal.toUpperCase().trim() : 'OTROS',
      nombre_cadena: row.nombre_cadena || 'S/N',
      nombre_cadena_sitio: row.nombre_cadena_sitio || 'S/N',
      nombre_tienda_sitio: row.nombre_tienda_sitio || 'S/N',
      genero: row.genero || 'S/I',
      clase: row.clase || 'S/I',
      coleccion: row.coleccion_actual || row.coleccion || 'S/I',
      marca: row.marca_homologada || row.marca || 'S/I',
      tipo_producto: row.tipo_producto || 'Otros',
      datasetType
    };
  });
};

export const calculateKPIs = (dataset: CleanedRow[]): KPI => {
  if (!dataset || dataset.length === 0)
    return {
      venta_neta: 0,
      venta_bruta: 0,
      unidades: 0,
      contribucion: 0,
      boletas: 0,
      ticket_promedio: 0,
      precio_promedio: 0,
      margen: 0,
      item_por_boleta: 0
    };

  const totalVentaNeta = dataset.reduce((sum, r) => sum + r.venta_neta, 0);
  const totalVentaBruta = dataset.reduce((sum, r) => sum + r.venta_bruta, 0);
  const totalUnidades = dataset.reduce((sum, r) => sum + r.unidades, 0);
  const totalContrib = dataset.reduce((sum, r) => sum + r.contribucion, 0);
  const boletasUnicas = new Set(dataset.map(r => r.boleta_oc)).size;

  return {
    // Bases acumulables
    venta_neta: totalVentaNeta,
    venta_bruta: totalVentaBruta,
    unidades: totalUnidades,
    contribucion: totalContrib,
    boletas: boletasUnicas,

    // KPIs calculados
    ticket_promedio: boletasUnicas ? totalVentaBruta / boletasUnicas : 0,
    precio_promedio: totalUnidades ? totalVentaBruta / totalUnidades : 0,
    margen: totalVentaNeta ? totalContrib / totalVentaNeta : 0,
    item_por_boleta: boletasUnicas ? totalUnidades / boletasUnicas : 0
  };
};

export const prepareComparativeData = (data26: CleanedRow[], data25: CleanedRow[], dataPPTO: CleanedRow[], groupKeys: (keyof CleanedRow)[]): GroupedData[] => {
  const groups: Record<string, { keys: any[], data26: CleanedRow[], data25: CleanedRow[], dataPPTO: CleanedRow[] }> = {};
  const getKey = (r: CleanedRow) => groupKeys.map(k => r[k]).join('|||');

  data26.forEach(r => {
    const k = getKey(r);
    if (!groups[k]) groups[k] = { keys: groupKeys.map(key => r[key]), data26: [], data25: [], dataPPTO: [] };
    groups[k].data26.push(r);
  });
  data25.forEach(r => {
    const k = getKey(r);
    if (groups[k]) groups[k].data25.push(r);
  });
  dataPPTO.forEach(r => {
    const k = getKey(r);
    if (groups[k]) groups[k].dataPPTO.push(r);
  });

  return Object.values(groups).map(g => ({
    keys: g.keys,
    kpis26: calculateKPIs(g.data26),
    kpis25: calculateKPIs(g.data25),
    kpisPPTO: calculateKPIs(g.dataPPTO)
  }));
};

export const groupByForChart = (dataset: CleanedRow[], key: keyof CleanedRow): PieChartData[] => {
  const groups: Record<string, number> = {};
  dataset.forEach(r => {
    const k = String(r[key]);
    if (!groups[k]) groups[k] = 0;
    groups[k] += r.venta_neta;
  });
  return Object.entries(groups)
    .map(([k, v]) => ({ name: k, value: v }))
    .sort((a, b) => b.value - a.value);
};

export const generateMockData = (): RawCsvRow[] => {
  const data: RawCsvRow[] = [];
  const stores = [
      { name: 'Costanera Center', chain: 'MALL', channel: 'BRICK & LIFE' },
      { name: 'Parque Arauco', chain: 'MALL', channel: 'BRICK & LIFE' },
      { name: 'Alto Las Condes', chain: 'MALL', channel: 'BRICK & LIFE' },
      { name: 'Plaza Vespucio', chain: 'MALL', channel: 'BRICK & LIFE' },
      { name: 'Outlet Maipu', chain: 'OUTLET', channel: 'BRICK & LIFE' },
      { name: 'Forus.cl', chain: 'WEB', channel: 'ECOMMERCE' },
      { name: 'Dafiti', chain: 'MKT', channel: 'MARKETPLACE' },
      { name: 'MercadoLibre', chain: 'MKT', channel: 'MARKETPLACE' },
  ];
  
  const products = ['Zapatillas', 'Poleras', 'Pantalones', 'Accesorios', 'Chaquetas'];
  const collections = ['Verano 2026', 'Escolar', 'Avance Invierno', 'Continuidad'];
  const classes = ['HOMBRE', 'MUJER', 'NIÑO', 'UNISEX'];
  const scenarios = [
      { year: '2026', type: 'FACTURADA', multiplier: 1.05 },
      { year: '2026', type: 'PPTO', multiplier: 1.12 },
      { year: '2025', type: 'FACTURADA', multiplier: 1.0 }
  ];

  scenarios.forEach(sc => {
      stores.forEach(st => {
          for(let i=0; i<30; i++) {
              const price = Math.floor(Math.random() * 40000) + 15000;
              const units = Math.floor(Math.random() * 2) + 1;
              const total = price * units * sc.multiplier;
              
              data.push({
                  tipo_venta: sc.type,
                  anio: sc.year,
                  fecha: `15/02/${sc.year}`, // Mock date for header calculation
                  venta_neta: total,
                  venta_bruta: total * 1.19,
                  unidades: units,
                  contribucion: total * 0.55,
                  boleta_oc: `BOL-${sc.year}-${Math.random().toString(36).substr(2,5)}`,
                  hora: Math.floor(Math.random() * 24),
                  canal: st.channel,
                  nombre_cadena: st.chain,
                  nombre_cadena_sitio: st.name,
                  nombre_tienda_sitio: st.name,
                  genero: classes[Math.floor(Math.random()*classes.length)],
                  clase: classes[Math.floor(Math.random()*classes.length)],
                  coleccion: collections[Math.floor(Math.random()*collections.length)],
                  tipo_producto: products[Math.floor(Math.random()*products.length)],
                  marca_homologada: 'FORUS BRAND'
              });
          }
      });
  });
  return data;
}