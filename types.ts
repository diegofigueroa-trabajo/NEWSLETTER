export interface RawCsvRow {
  tipo_venta?: string;
  anio?: string;
  fecha?: string;
  venta_neta?: string | number;
  venta_bruta?: string | number;
  unidades?: string | number;
  contribucion?: string | number;
  boleta_oc?: string;
  documento?: string;
  hora?: string | number;
  canal?: string;
  nombre_cadena?: string;
  nombre_cadena_sitio?: string;
  nombre_tienda_sitio?: string;
  genero?: string;
  clase?: string;
  coleccion_actual?: string;
  coleccion?: string;
  marca_homologada?: string;
  marca?: string;
  tipo_producto?: string;
}

export type DatasetType = 'REAL26' | 'REAL25' | 'PPTO' | 'IGNORE';

export interface CleanedRow {
  venta_neta: number;
  venta_bruta: number;
  unidades: number;
  contribucion: number;
  boleta_oc: string;
  fecha: string;
  hora: number;
  canal: string;
  nombre_cadena: string;
  nombre_cadena_sitio: string;
  nombre_tienda_sitio: string;
  genero: string;
  clase: string;
  coleccion: string;
  marca: string;
  tipo_producto: string;
  datasetType: DatasetType;
}

export interface KPI {
  // Bases acumulables
  venta_neta: number;
  venta_bruta: number;
  unidades: number;
  contribucion: number;
  boletas: number;

  // Indicadores calculados
  ticket_promedio: number;
  precio_promedio: number;
  margen: number;
  item_por_boleta: number;
}


export interface GroupedData {
  keys: string[];
  kpis26: KPI;
  kpis25: KPI;
  kpisPPTO: KPI;
}

export interface PieChartData {
  name: string;
  value: number;
}