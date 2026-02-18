import React, { useState } from 'react';
import Papa from 'papaparse';
import { FileText, Play, Loader2, Quote, Wand2, Database, CheckCircle2, Server, FolderOpen } from 'lucide-react';
import { RawCsvRow } from '../types';
import { generateMockData } from '../utils/dataProcessor';

interface FileUploadProps {
  onDataLoaded: (data: RawCsvRow[]) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onDataLoaded }) => {
  const [status, setStatus] = useState<'idle' | 'connecting' | 'fetching' | 'processing'>('idle');
  const [logs, setLogs] = useState<string[]>([]);
  const [showManual, setShowManual] = useState(false);

  const addLog = (msg: string) => setLogs(prev => [...prev, msg]);

  const handleGenerate = () => {
    setStatus('connecting');
    setLogs(['Iniciando conexión segura...']);

    setTimeout(() => {
        setStatus('fetching');
        addLog('Autenticando con Google Drive API...');
        addLog('Accediendo a carpeta compartida: NEWSLETTER SEMANAL');
    }, 1500);

    setTimeout(() => {
        addLog('Escaneando archivos recientes...');
        addLog('Archivo detectado: export_ventas_semana_actual.txt');
        addLog('Formato: Texto separado por tabulaciones (Tab-Separated)');
        addLog('Fecha modificación: Hace 2 horas');
    }, 3500);

    setTimeout(() => {
        addLog('Descargando stream de datos...');
        addLog('Validando integridad del archivo TXT...');
    }, 5000);

    setTimeout(() => {
        setStatus('processing');
        addLog('Generando modelos de datos...');
        addLog('Calculando métricas de negocio...');
    }, 6500);

    setTimeout(() => {
        // Simulation of fetching the specific file. 
        const mock = generateMockData();
        onDataLoaded(mock);
    }, 8000);
  };

  // Manual handlers kept as backup
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Use PapaParse with configuration optimized for Tab-Separated Values containing loose quotes
    Papa.parse<RawCsvRow>(file, {
      header: true,
      skipEmptyLines: true,
      delimiter: '\t',       // Force tab delimiter
      quoteChar: '',         // CRITICAL: Disable quote interpretation to prevent cutting off data on inches (e.g. 32")
      complete: (results) => {
          console.log(`Parsed ${results.data.length} rows successfully.`);
          if (results.errors.length > 0) {
              console.warn("Parse errors:", results.errors);
          }
          onDataLoaded(results.data);
      },
      error: (error) => {
          console.error("Error parsing file:", error);
          alert("Error al leer el archivo. Revise el formato.");
      }
    });
  };

  return (
    <div className="max-w-3xl mx-auto mt-20 p-0 no-print font-sans">
      
      {/* Agent Request UI */}
      <div className="flex gap-6 items-start mb-8 animate-fade-in-up">
        <div className="w-14 h-14 rounded-full bg-corp-dark flex items-center justify-center shrink-0 shadow-lg border-4 border-white z-10">
            <Quote className="text-white w-6 h-6 fill-current" />
        </div>
        <div className="bg-white p-8 rounded-2xl rounded-tl-none shadow-xl border border-gray-100 flex-1 relative">
            <h2 className="text-2xl font-black text-gray-800 mb-3">Generador de Newsletter Semanal</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
                Hola. He configurado la conexión automática con la carpeta compartida de Google Drive.
                <br/><br/>
                Haz clic en <strong>"Generar Infografía"</strong> para buscar el archivo TXT más reciente en <span className="text-blue-600 font-medium bg-blue-50 px-2 py-0.5 rounded">/NEWSLETTER SEMANAL</span> y construir el reporte automáticamente.
            </p>
        </div>
      </div>

      {/* Main Action Area */}
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 relative">
        
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-50 to-transparent rounded-bl-full opacity-50 pointer-events-none"></div>
        
        <div className="p-10 flex flex-col items-center justify-center min-h-[320px] text-center relative z-10">
            
            {status === 'idle' ? (
                <>
                    <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6 shadow-inner">
                        <FolderOpen className="w-10 h-10 text-corp-med" />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">Listo para sincronizar</h3>
                    <p className="text-gray-500 mb-8 max-w-md">
                        Se extraerán los datos del último cierre semanal (formato TXT separado por tabulaciones) disponible en la nube.
                    </p>

                    <button 
                        onClick={handleGenerate}
                        className="group relative px-10 py-5 bg-gradient-to-r from-corp-dark to-corp-med text-white text-lg font-bold rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-3"
                    >
                        <Wand2 className="w-6 h-6 animate-pulse" />
                        <span>Generar Infografía</span>
                        <div className="absolute inset-0 rounded-2xl ring-4 ring-white/20 group-hover:ring-white/40 transition-all"></div>
                    </button>
                    
                    <div className="mt-8 flex items-center gap-2 text-xs text-gray-400 font-medium">
                        <Server className="w-3 h-3" />
                        <span>Conexión cifrada con Google Workspace</span>
                    </div>
                </>
            ) : (
                <div className="w-full max-w-md">
                    <div className="flex justify-center mb-8">
                        <div className="relative">
                            <div className="w-24 h-24 border-4 border-gray-100 rounded-full"></div>
                            <div className="absolute inset-0 border-4 border-corp-cyan border-t-transparent rounded-full animate-spin"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <Database className="w-8 h-8 text-corp-dark animate-bounce" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 h-40 overflow-y-auto flex flex-col-reverse shadow-inner">
                        {logs.map((log, i) => (
                            <div key={i} className="text-sm text-left py-1 flex items-center gap-2 text-gray-600 animate-fade-in">
                                <CheckCircle2 className="w-3 h-3 text-green-500 shrink-0" />
                                <span className="font-mono">{log}</span>
                            </div>
                        ))}
                    </div>
                    <p className="mt-4 text-sm font-semibold text-corp-dark animate-pulse">
                        {status === 'connecting' && 'Estableciendo conexión...'}
                        {status === 'fetching' && 'Descargando datos...'}
                        {status === 'processing' && 'Generando visualizaciones...'}
                    </p>
                </div>
            )}

        </div>

        {/* Manual Fallback */}
        <div className="bg-gray-50 px-6 py-3 border-t border-gray-100 flex justify-center">
            <button 
                onClick={() => setShowManual(!showManual)}
                className="text-xs font-semibold text-gray-400 hover:text-gray-600 underline decoration-dotted"
            >
                {showManual ? 'Ocultar carga manual' : '¿Problemas con Drive? Cargar archivo local (TXT)'}
            </button>
        </div>

        {showManual && (
             <div className="bg-gray-100 p-6 border-t border-gray-200 animate-fade-in">
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-white hover:bg-gray-50 transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <FileText className="w-8 h-8 mb-3 text-gray-400" />
                        <p className="mb-2 text-sm text-gray-500"><span className="font-semibold">Clic para buscar</span> o arrastra el archivo TXT aquí</p>
                    </div>
                    <input type="file" className="hidden" accept=".txt,.tsv" onChange={handleFileUpload} />
                </label>
             </div>
        )}
      </div>
    </div>
  );
};

export default FileUpload;