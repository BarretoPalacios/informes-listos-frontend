import { useState } from 'react';
import { Download, Plus, Search, Filter, Star, Crown } from 'lucide-react';

const Plantillas = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedNorma, setSelectedNorma] = useState('');

  const plantillas = [
    {
      id: 1,
      nombre: 'Informe de Laboratorio - APA',
      descripcion: 'Plantilla para informes de laboratorio con normas APA 7ma edición',
      norma: 'APA',
      descargas: 154,
      precio: 'Gratis',
      tipo: 'default',
      premium: false
    },
    {
      id: 2,
      nombre: 'Artículo Científico - ISO',
      descripcion: 'Estructura para artículos científicos con normas ISO 690',
      norma: 'ISO',
      descargas: 89,
      precio: 'Gratis',
      tipo: 'default',
      premium: false
    },
    {
      id: 3,
      nombre: 'Revisión Bibliográfica - Vancouver',
      descripcion: 'Plantilla especializada para revisiones bibliográficas',
      norma: 'Vancouver',
      descargas: 67,
      precio: 'Gratis',
      tipo: 'default',
      premium: false
    },
    {
      id: 4,
      nombre: 'Tesis Doctoral - APA Premium',
      descripcion: 'Plantilla completa para tesis doctorales con formato profesional',
      norma: 'APA',
      descargas: 42,
      precio: '5 créditos',
      tipo: 'premium',
      premium: true
    },
    {
      id: 5,
      nombre: 'Proyecto de Investigación - ISO',
      descripcion: 'Estructura detallada para proyectos de investigación avanzada',
      norma: 'ISO',
      descargas: 31,
      precio: '3 créditos',
      tipo: 'premium',
      premium: true
    },
    {
      id: 6,
      nombre: 'Ensayo Académico - MLA',
      descripcion: 'Formato especializado para ensayos y trabajos literarios',
      norma: 'MLA',
      descargas: 78,
      precio: '2 créditos',
      tipo: 'premium',
      premium: true
    }
  ];

  const normas = ['Todas', 'APA', 'ISO', 'Vancouver', 'MLA', 'Chicago'];

  const getNormaColor = (norma) => {
    const colors = {
      'APA': 'bg-blue-900/30 text-blue-400 border-blue-800',
      'ISO': 'bg-green-900/30 text-green-400 border-green-800',
      'Vancouver': 'bg-purple-900/30 text-purple-400 border-purple-800',
      'MLA': 'bg-orange-900/30 text-orange-400 border-orange-800',
      'Chicago': 'bg-red-900/30 text-red-400 border-red-800'
    };
    return colors[norma] || 'bg-gray-800 text-gray-400 border-gray-700';
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">Plantillas</h1>
          <p className="text-gray-400 mt-2">
            Descarga plantillas predefinidas o crea las tuyas propias
          </p>
        </div>

        {/* Filtros y Búsqueda */}
        <div className="bg-black border border-gray-800 rounded-lg p-6  mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Barra de búsqueda */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Buscar plantillas..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Filtro por norma */}
            <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0">
              {normas.map((norma) => (
                <button
                  key={norma}
                  onClick={() => setSelectedNorma(norma === 'Todas' ? '' : norma)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors border ${
                    (selectedNorma === norma || (norma === 'Todas' && !selectedNorma))
                      ? 'bg-blue-600 text-white border-blue-500'
                      : 'bg-gray-800 text-gray-300 border-gray-700 hover:bg-gray-700 hover:border-gray-600'
                  }`}
                >
                  {norma}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Grid de Plantillas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {plantillas.map((plantilla) => (
            <div 
              key={plantilla.id} 
              className="bg-black border border-gray-800 rounded-lg p-4  overflow-hidden hover:border-gray-600 transition-all duration-200 hover:transform hover:scale-[1.02] group"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getNormaColor(plantilla.norma)}`}>
                      {plantilla.norma}
                    </span>
                    {plantilla.premium && (
                      <Crown size={14} className="text-yellow-500" />
                    )}
                  </div>
                  <span className="text-sm text-gray-400 flex items-center space-x-1">
                    <Download size={14} />
                    <span>{plantilla.descargas}</span>
                  </span>
                </div>
                
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
                  {plantilla.nombre}
                </h3>
                <p className="text-gray-400 text-sm mb-4">
                  {plantilla.descripcion}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className={`text-lg font-bold ${
                    plantilla.precio === 'Gratis' 
                      ? 'text-green-400' 
                      : 'text-yellow-400'
                  }`}>
                    {plantilla.precio}
                  </span>
                  <button className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    plantilla.premium
                      ? 'bg-yellow-600 text-white hover:bg-yellow-700'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}>
                    <Download size={16} />
                    <span>{plantilla.premium ? 'Comprar' : 'Descargar'}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Crear Plantilla Personalizada */}
        <div className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-800">
              <Plus className="text-blue-400" size={32} />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-3">
              Crea tu propia plantilla
            </h3>
            <p className="text-gray-400 mb-6 max-w-md mx-auto text-lg">
              Personaliza una plantilla según tus necesidades específicas y guárdala para usar en futuros informes
            </p>
            <button className="px-8 py-4 border-2 border-blue-600 text-blue-400 rounded-xl hover:bg-blue-900/30 hover:border-blue-500 transition-all duration-200 font-semibold text-lg">
              Crear Plantilla Personalizada
            </button>
          </div>
        </div>

        {/* Información de Créditos */}
        <div className="mt-8 bg-gray-900 border border-gray-800 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-yellow-900/30 rounded-full border border-yellow-800">
                <Star className="text-yellow-500" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">¿Necesitas más créditos?</h3>
                <p className="text-gray-400">Desbloquea plantillas premium con créditos</p>
              </div>
            </div>
            <button className="px-6 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors font-medium">
              Comprar Créditos
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Plantillas;