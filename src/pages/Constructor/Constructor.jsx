import { useState } from 'react';
import { Eye, Save, Download, Plus, Trash2, Zap } from 'lucide-react';

const Constructor = () => {
  const [formData, setFormData] = useState({
    titulo: '',
    autor: '',
    institucion: '',
    resumen: '',
    palabrasClave: '',
    norma: 'APA 7ma Edición',
    secciones: []
  });

  const [nuevaSeccion, setNuevaSeccion] = useState({
    titulo: '',
    contenido: ''
  });

  const normas = ['APA 7ma Edición', 'ISO 690', 'Vancouver', 'MLA', 'Chicago'];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const agregarSeccion = () => {
    if (nuevaSeccion.titulo.trim()) {
      setFormData(prev => ({
        ...prev,
        secciones: [...prev.secciones, { ...nuevaSeccion, id: Date.now() }]
      }));
      setNuevaSeccion({ titulo: '', contenido: '' });
    }
  };

  const eliminarSeccion = (id) => {
    setFormData(prev => ({
      ...prev,
      secciones: prev.secciones.filter(sec => sec.id !== id)
    }));
  };

  const generarVistaPrevia = () => {
    return `
      <div style="font-family: 'Times New Roman', serif; line-height: 1.6; color: #ffffff;">
        <h1 style="text-align: center; margin-bottom: 20px; color: #ffffff;">${formData.titulo || 'Título del Informe'}</h1>
        <p style="text-align: center; margin-bottom: 30px;"><strong>${formData.autor || 'Nombre del Autor'}</strong></p>
        <p style="text-align: center; margin-bottom: 40px;">${formData.institucion || 'Nombre de la Institución'}</p>
        
        ${formData.resumen ? `
          <div style="margin-bottom: 30px;">
            <h2 style="color: #ffffff;">Resumen</h2>
            <p style="color: #d1d5db;">${formData.resumen}</p>
          </div>
        ` : ''}
        
        ${formData.palabrasClave ? `
          <div style="margin-bottom: 30px;">
            <p><strong style="color: #ffffff;">Palabras clave:</strong> <span style="color: #d1d5db;">${formData.palabrasClave}</span></p>
          </div>
        ` : ''}
        
        ${formData.secciones.map(seccion => `
          <div style="margin-bottom: 25px;">
            <h2 style="color: #ffffff;">${seccion.titulo}</h2>
            <p style="color: #d1d5db;">${seccion.contenido}</p>
          </div>
        `).join('')}
        
        <div style="margin-top: 40px; font-size: 0.9em;">
          <p style="color: #9ca3af;"><em>Formato: ${formData.norma}</em></p>
        </div>
      </div>
    `;
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <Zap className="text-blue-500" size={32} />
            <div>
              <h1 className="text-3xl font-bold text-white">Constructor de Informes</h1>
              <p className="text-gray-400 mt-2">
                Crea tu informe paso a paso con asistencia en tiempo real
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Formulario */}
          <div className="space-y-6">
            {/* Información Básica */}
            <div className="bg-gray-900 rounded-xl border border-gray-800 p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Información Básica</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Título del Informe
                  </label>
                  <input
                    type="text"
                    value={formData.titulo}
                    onChange={(e) => handleInputChange('titulo', e.target.value)}
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ingresa el título de tu informe"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Autor
                    </label>
                    <input
                      type="text"
                      value={formData.autor}
                      onChange={(e) => handleInputChange('autor', e.target.value)}
                      className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Tu nombre"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Institución
                    </label>
                    <input
                      type="text"
                      value={formData.institucion}
                      onChange={(e) => handleInputChange('institucion', e.target.value)}
                      className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Universidad o institución"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Norma Académica
                  </label>
                  <select
                    value={formData.norma}
                    onChange={(e) => handleInputChange('norma', e.target.value)}
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {normas.map(norma => (
                      <option key={norma} value={norma}>{norma}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Resumen
                  </label>
                  <textarea
                    value={formData.resumen}
                    onChange={(e) => handleInputChange('resumen', e.target.value)}
                    rows="3"
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Escribe un resumen ejecutivo de tu informe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Palabras Clave
                  </label>
                  <input
                    type="text"
                    value={formData.palabrasClave}
                    onChange={(e) => handleInputChange('palabrasClave', e.target.value)}
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Separadas por comas"
                  />
                </div>
              </div>
            </div>

            {/* Secciones del Informe */}
            <div className="bg-gray-900 rounded-xl border border-gray-800 p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Secciones del Informe</h2>
              
              {/* Agregar Nueva Sección */}
              <div className="space-y-3 mb-6 p-4 bg-gray-800 rounded-lg border border-gray-700">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Título de la Sección
                  </label>
                  <input
                    type="text"
                    value={nuevaSeccion.titulo}
                    onChange={(e) => setNuevaSeccion(prev => ({ ...prev, titulo: e.target.value }))}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ej: Introducción, Metodología, Resultados..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Contenido
                  </label>
                  <textarea
                    value={nuevaSeccion.contenido}
                    onChange={(e) => setNuevaSeccion(prev => ({ ...prev, contenido: e.target.value }))}
                    rows="3"
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Escribe el contenido de esta sección"
                  />
                </div>
                <button
                  onClick={agregarSeccion}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  <Plus size={16} />
                  <span>Agregar Sección</span>
                </button>
              </div>

              {/* Lista de Secciones */}
              <div className="space-y-3">
                {formData.secciones.map(seccion => (
                  <div key={seccion.id} className="flex items-start justify-between p-4 bg-gray-800 border border-gray-700 rounded-lg hover:border-gray-600 transition-colors">
                    <div className="flex-1">
                      <h4 className="font-medium text-white">{seccion.titulo}</h4>
                      <p className="text-sm text-gray-400 mt-1">{seccion.contenido}</p>
                    </div>
                    <button
                      onClick={() => eliminarSeccion(seccion.id)}
                      className="p-2 text-red-400 hover:bg-red-900/30 rounded-lg transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
                
                {formData.secciones.length === 0 && (
                  <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-700 rounded-lg">
                    <p>No hay secciones agregadas</p>
                    <p className="text-sm">Comienza agregando tu primera sección</p>
                  </div>
                )}
              </div>
            </div>

            {/* Acciones */}
            <div className="flex space-x-4">
              <button className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                <Save size={16} />
                <span>Guardar Borrador</span>
              </button>
              <button className="flex items-center space-x-2 px-6 py-3 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-800 hover:border-gray-500 transition-colors">
                <Download size={16} />
                <span>Exportar PDF</span>
              </button>
            </div>
          </div>

          {/* Vista Previa */}
          <div className="bg-gray-900 rounded-xl border border-gray-800 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white">Vista Previa</h2>
              <Eye className="text-gray-400" size={20} />
            </div>
            
            <div className="border border-gray-700 rounded-lg p-6 min-h-[500px] overflow-auto bg-gray-800">
              <div 
                className="prose max-w-none prose-invert"
                dangerouslySetInnerHTML={{ __html: generarVistaPrevia() }}
              />
            </div>

            <div className="mt-4 p-4 bg-blue-900/20 rounded-lg border border-blue-800">
              <p className="text-sm text-blue-400">
                <strong>Consejo:</strong> La vista previa se actualiza automáticamente mientras completas el formulario.
                Tu informe se formateará según las normas {formData.norma}.
              </p>
            </div>

            {/* Estadísticas */}
            <div className="mt-4 grid grid-cols-3 gap-4 text-center">
              <div className="bg-gray-800 rounded-lg p-3">
                <p className="text-2xl font-bold text-blue-400">{formData.secciones.length}</p>
                <p className="text-xs text-gray-400">Secciones</p>
              </div>
              <div className="bg-gray-800 rounded-lg p-3">
                <p className="text-2xl font-bold text-green-400">
                  {formData.titulo.length + formData.resumen.length + formData.secciones.reduce((acc, sec) => acc + sec.contenido.length, 0)}
                </p>
                <p className="text-xs text-gray-400">Caracteres</p>
              </div>
              <div className="bg-gray-800 rounded-lg p-3">
                <p className="text-2xl font-bold text-purple-400">{formData.norma}</p>
                <p className="text-xs text-gray-400">Norma</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Constructor;