import { useState } from 'react';
import { User, Bell, Shield, CreditCard, Save, Crown, CheckCircle } from 'lucide-react';

const Configuraciones = () => {
  const [activeTab, setActiveTab] = useState('cuenta');
  
  const [configuraciones, setConfiguraciones] = useState({
    cuenta: {
      nombre: 'Juan Pérez',
      email: 'juan.perez@universidad.edu',
      universidad: 'Universidad Nacional',
      carrera: 'Ingeniería de Sistemas'
    },
    notificaciones: {
      emailRevisiones: true,
      emailNovedades: false,
      pushInformes: true,
      pushRecordatorios: false
    },
    privacidad: {
      perfilPublico: false,
      compartirEstadisticas: true,
      datosAnaliticos: true
    }
  });

  const tabs = [
    { id: 'cuenta', name: 'Cuenta', icon: User },
    { id: 'notificaciones', name: 'Notificaciones', icon: Bell },
    { id: 'privacidad', name: 'Privacidad y Seguridad', icon: Shield },
    { id: 'premium', name: 'Suscripción Premium', icon: Crown }
  ];

  const handleInputChange = (section, field, value) => {
    setConfiguraciones(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const guardarConfiguraciones = () => {
    // Aquí iría la lógica para guardar en el backend
    console.log('Guardando configuraciones:', configuraciones);
    // Mostrar mensaje de éxito
  };

  const renderContenido = () => {
    switch (activeTab) {
      case 'cuenta':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-white">Información Personal</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Nombre Completo
                </label>
                <input
                  type="text"
                  value={configuraciones.cuenta.nombre}
                  onChange={(e) => handleInputChange('cuenta', 'nombre', e.target.value)}
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Correo Electrónico
                </label>
                <input
                  type="email"
                  value={configuraciones.cuenta.email}
                  onChange={(e) => handleInputChange('cuenta', 'email', e.target.value)}
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Universidad
                </label>
                <input
                  type="text"
                  value={configuraciones.cuenta.universidad}
                  onChange={(e) => handleInputChange('cuenta', 'universidad', e.target.value)}
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Carrera
                </label>
                <input
                  type="text"
                  value={configuraciones.cuenta.carrera}
                  onChange={(e) => handleInputChange('cuenta', 'carrera', e.target.value)}
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        );

      case 'notificaciones':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-white">Preferencias de Notificación</h3>
            <div className="space-y-4">
              {Object.entries(configuraciones.notificaciones).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between p-4 bg-gray-800 border border-gray-700 rounded-lg hover:border-gray-600 transition-colors">
                  <div>
                    <p className="font-medium text-white">
                      {key === 'emailRevisiones' && 'Revisiones completadas'}
                      {key === 'emailNovedades' && 'Novedades y actualizaciones'}
                      {key === 'pushInformes' && 'Recordatorios de informes'}
                      {key === 'pushRecordatorios' && 'Recordatorios de entrega'}
                    </p>
                    <p className="text-sm text-gray-400">
                      {key.includes('email') ? 'Recibir por correo electrónico' : 'Recibir notificaciones push'}
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={value}
                      onChange={(e) => handleInputChange('notificaciones', key, e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        );

      case 'privacidad':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-white">Privacidad y Seguridad</h3>
            <div className="space-y-4">
              {Object.entries(configuraciones.privacidad).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between p-4 bg-gray-800 border border-gray-700 rounded-lg hover:border-gray-600 transition-colors">
                  <div>
                    <p className="font-medium text-white">
                      {key === 'perfilPublico' && 'Perfil público'}
                      {key === 'compartirEstadisticas' && 'Compartir estadísticas anónimas'}
                      {key === 'datosAnaliticos' && 'Datos analíticos para mejora'}
                    </p>
                    <p className="text-sm text-gray-400">
                      {key === 'perfilPublico' && 'Permitir que otros usuarios vean tu perfil'}
                      {key === 'compartirEstadisticas' && 'Ayúdanos a mejorar compartiendo datos de uso anónimos'}
                      {key === 'datosAnaliticos' && 'Recopilar datos para mejorar la experiencia'}
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={value}
                      onChange={(e) => handleInputChange('privacidad', key, e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        );

      case 'premium':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-white">Suscripción Premium</h3>
            <div className="bg-gradient-to-br from-yellow-900/20 to-orange-900/20 border border-yellow-800 rounded-xl p-8">
              <div className="text-center">
                <Crown className="mx-auto text-yellow-500 mb-4" size={48} />
                <h4 className="text-2xl font-bold text-white mb-3">Mejora tu Experiencia</h4>
                <p className="text-gray-400 mb-6 text-lg">
                  Desbloquea todas las funciones premium y lleva tus informes al siguiente nivel
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                  {[
                    'Revisor ilimitado',
                    'Plantillas premium',
                    'Soporte prioritario',
                    'Exportación avanzada',
                    'Sin anuncios',
                    'Cloud storage'
                  ].map((beneficio, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-black/30 rounded-lg border border-gray-700">
                      <CheckCircle size={16} className="text-green-400 flex-shrink-0" />
                      <span className="text-sm text-gray-300">{beneficio}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-black/40 rounded-xl p-6 mb-6 border border-gray-700">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-2xl font-bold text-yellow-400">S/ 9.99</p>
                      <p className="text-gray-400">por mes</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-white">+40 créditos</p>
                      <p className="text-gray-400">mensuales incluidos</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-400 text-center">
                    Cancela cuando quieras • 7 días de prueba gratuita
                  </p>
                </div>

                <button className="w-full py-4 bg-yellow-600 text-white rounded-xl hover:bg-yellow-700 transition-colors font-semibold text-lg">
                  Obtener Premium - S/ 9.99/mes
                </button>
              </div>
            </div>

            {/* Comparación de Planes */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mt-6">
              <h4 className="text-lg font-semibold text-white mb-4">Comparación de Planes</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                  <h5 className="font-semibold text-white mb-3">Plan Gratuito</h5>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li>• 5 revisiones mensuales</li>
                    <li>• Plantillas básicas</li>
                    <li>• Soporte por email</li>
                    <li>• Anuncios ocasionales</li>
                  </ul>
                </div>
                <div className="bg-yellow-900/20 rounded-lg p-4 border border-yellow-800">
                  <h5 className="font-semibold text-white mb-3">Plan Premium</h5>
                  <ul className="space-y-2 text-sm text-yellow-300">
                    <li>• Revisiones ilimitadas</li>
                    <li>• +100 plantillas premium</li>
                    <li>• Soporte prioritario 24/7</li>
                    <li>• Sin anuncios</li>
                    <li>• 40 créditos mensuales</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">Configuraciones</h1>
          <p className="text-gray-400 mt-2">
            Gestiona tu cuenta y preferencias de la plataforma
          </p>
        </div>

        <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            {/* Tabs Lateral */}
            <div className="lg:w-64 border-b lg:border-b-0 lg:border-r border-gray-800">
              <div className="p-4 space-y-1">
                {tabs.map((tab) => {
                  const IconComponent = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors border ${
                        activeTab === tab.id
                          ? 'bg-blue-900/30 text-blue-400 border-blue-800'
                          : 'text-gray-400 hover:bg-gray-800 hover:text-white border-transparent hover:border-gray-700'
                      }`}
                    >
                      <IconComponent size={20} />
                      <span className="font-medium">{tab.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Contenido */}
            <div className="flex-1 p-6">
              {renderContenido()}
              
              {/* Botón Guardar */}
              {activeTab !== 'premium' && (
                <div className="mt-8 pt-6 border-t border-gray-800">
                  <button
                    onClick={guardarConfiguraciones}
                    className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    <Save size={16} />
                    <span>Guardar Cambios</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Configuraciones;