import { useState } from 'react';
import { Upload, FileText, CheckCircle, AlertCircle, Download, Crown, Coins } from 'lucide-react';

const Revisor = () => {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState(null);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedFile(file);
      // Simular análisis
      setIsAnalyzing(true);
      setTimeout(() => {
        setIsAnalyzing(false);
        setResults({
          errores: [
            { tipo: 'Cita', descripcion: 'Falta año en cita de página 3', severidad: 'media' },
            { tipo: 'Referencia', descripcion: 'Formato incorrecto en referencia #5', severidad: 'alta' },
            { tipo: 'Formato', descripcion: 'Interlineado incorrecto', severidad: 'baja' }
          ],
          puntuacion: 78,
          sugerencias: [
            'Revisar formato de citas en páginas 3-5',
            'Actualizar referencias según APA 7ma edición',
            'Verificar márgenes y espaciado'
          ]
        });
      }, 3000);
    }
  };

  const formatosAceptados = ['.docx', '.pdf', '.doc'];

  const getSeverityColor = (severidad) => {
    const colors = {
      alta: 'bg-red-900/30 text-red-400 border-red-800',
      media: 'bg-yellow-900/30 text-yellow-400 border-yellow-800',
      baja: 'bg-blue-900/30 text-blue-400 border-blue-800'
    };
    return colors[severidad] || 'bg-gray-800 text-gray-400 border-gray-700';
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Premium */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-2 bg-yellow-900/30 text-yellow-400 px-4 py-2 rounded-full mb-4 border border-yellow-800">
            <Crown size={20} />
            <span className="font-medium">Característica Premium</span>
          </div>
          <h1 className="text-3xl font-bold text-white">Revisor de Informes</h1>
          <p className="text-gray-400 mt-2">
            Sube tu documento y recibe correcciones automáticas según las normas académicas
          </p>
        </div>

        {/* Info de Créditos */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Coins className="text-yellow-500" size={20} />
              <div>
                <p className="text-sm font-medium text-white">Créditos disponibles: <span className="text-yellow-500">15</span></p>
                <p className="text-xs text-gray-400">1 crédito por revisión</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors text-sm font-medium">
              Comprar Créditos
            </button>
          </div>
        </div>

        {/* Área de Upload */}
        <div className="bg-gray-900 rounded-xl border border-gray-800 p-8 mb-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-800">
              <Upload className="text-blue-400" size={32} />
            </div>
            
            <h3 className="text-xl font-semibold text-white mb-2">
              Sube tu documento
            </h3>
            <p className="text-gray-400 mb-6">
              Formatos aceptados: {formatosAceptados.join(', ')}
            </p>

            <label className="cursor-pointer">
              <input
                type="file"
                accept=".docx,.pdf,.doc"
                onChange={handleFileUpload}
                className="hidden"
              />
              <div className="border-2 border-dashed border-gray-700 rounded-xl p-8 hover:border-blue-500 transition-colors group">
                {uploadedFile ? (
                  <div className="flex items-center justify-center space-x-3">
                    <FileText className="text-green-400" size={24} />
                    <div className="text-left">
                      <p className="font-medium text-white">{uploadedFile.name}</p>
                      <p className="text-sm text-gray-400">
                        {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="group-hover:text-blue-400 transition-colors">
                    <p className="text-gray-400 mb-2 group-hover:text-blue-400">Haz clic para seleccionar un archivo</p>
                    <p className="text-sm text-gray-500 group-hover:text-blue-400">o arrastra y suelta aquí</p>
                  </div>
                )}
              </div>
            </label>

            {isAnalyzing && (
              <div className="mt-6">
                <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                <p className="text-gray-400">Analizando documento...</p>
              </div>
            )}
          </div>
        </div>

        {/* Resultados del Análisis */}
        {results && (
          <div className="space-y-6">
            {/* Puntuación General */}
            <div className="bg-gray-900 rounded-xl border border-gray-800 p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Puntuación General</h3>
              <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center border border-gray-700">
                      <span className="text-2xl font-bold text-white">{results.puntuacion}%</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-gray-400">
                      {results.puntuacion >= 80 ? '🎉 Excelente trabajo!' : 
                       results.puntuacion >= 60 ? '👍 Buen trabajo, pero hay mejoras' : 
                       '⚠️ Necesita revisión importante'}
                    </p>
                  </div>
                </div>
                <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Download size={16} />
                  <span>Descargar Reporte</span>
                </button>
              </div>
            </div>

            {/* Errores Encontrados */}
            <div className="bg-gray-900 rounded-xl border border-gray-800 p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Errores Encontrados</h3>
              <div className="space-y-3">
                {results.errores.map((error, index) => (
                  <div key={index} className="flex items-start space-x-3 p-4 bg-gray-800 rounded-lg border border-gray-700 hover:border-gray-600 transition-colors">
                    <AlertCircle size={20} className="text-red-400 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium text-white">{error.tipo}</span>
                        <span className={`px-2 py-1 text-xs rounded-full border ${getSeverityColor(error.severidad)}`}>
                          {error.severidad}
                        </span>
                      </div>
                      <p className="text-sm text-gray-300">{error.descripcion}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sugerencias */}
            <div className="bg-gray-900 rounded-xl border border-gray-800 p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Sugerencias de Mejora</h3>
              <div className="space-y-3">
                {results.sugerencias.map((sugerencia, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-green-900/20 rounded-lg border border-green-800">
                    <CheckCircle size={16} className="text-green-400 flex-shrink-0" />
                    <span className="text-gray-300">{sugerencia}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Información Premium */}
        {!results && !isAnalyzing && (
          <div className="bg-gradient-to-r from-yellow-900/20 to-orange-900/20 border border-yellow-800 rounded-xl p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Crown className="text-yellow-500" size={24} />
              <h3 className="text-lg font-semibold text-white">Beneficios Premium</h3>
            </div>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-center space-x-2">
                <CheckCircle size={16} className="text-green-400" />
                <span>Revisión ilimitada de documentos</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle size={16} className="text-green-400" />
                <span>Correcciones en tiempo real</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle size={16} className="text-green-400" />
                <span>Soporte para múltiples normas académicas</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle size={16} className="text-green-400" />
                <span>Reportes detallados con sugerencias</span>
              </li>
            </ul>
            
            <div className="mt-4 p-3 bg-black/30 rounded-lg border border-gray-700">
              <p className="text-sm text-yellow-400 text-center">
                💡 <strong>Tip:</strong> Cada revisión consume 1 crédito. Asegúrate de tener créditos suficientes.
              </p>
            </div>
          </div>
        )}

        {/* Información de Normas Soportadas */}
        <div className="mt-8 bg-gray-900 border border-gray-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Normas Académicas Soportadas</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['APA 7ma', 'ISO 690', 'Vancouver', 'MLA', 'Chicago', 'IEEE', 'Harvard', 'Turabian'].map((norma, index) => (
              <div key={index} className="flex items-center space-x-2 p-2 bg-gray-800 rounded-lg">
                <CheckCircle size={14} className="text-green-400" />
                <span className="text-sm text-gray-300">{norma}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Revisor;