import { FileText, Download, CheckCircle, Clock, Users, Star, Zap } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

const Dashboard = () => {
  const { user, loading } = useAuth();

  const kpis = [
    {
      title: 'Informes Creados',
      value: '12',
      icon: FileText,
      color: 'blue',
      change: '+2 esta semana'
    },
    {
      title: 'Plantillas Descargadas',
      value: '8',
      icon: Download,
      color: 'green',
      change: '+1 esta semana'
    },
    {
      title: 'Informes Revisados',
      value: '5',
      icon: CheckCircle,
      color: 'purple',
      change: '100% correctos'
    },
    {
      title: 'Tiempo Ahorrado',
      value: '15h',
      icon: Clock,
      color: 'orange',
      change: '≈ 2h por informe'
    }
  ];

  const recentActivity = [
    { action: 'Creaste el informe "Análisis de Mercado"', time: 'Hace 2 horas' },
    { action: 'Descargaste plantilla APA', time: 'Hace 1 día' },
    { action: 'Revisaste informe con normas ISO', time: 'Hace 2 días' }
  ];

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-gray-400">Cargando...</p>
      </div>
    </div>
  );

  if (!user) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <p className="text-gray-400">No autorizado. Inicia sesión primero.</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header con información del usuario */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Dashboard</h1>
              <p className="text-gray-400 mt-2">Resumen de tu actividad en la plataforma</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-400">Bienvenido</p>
                <p className="font-semibold text-white">{user.name}</p>
              </div>
              <img
                src={user.picture}
                alt="Foto de perfil"
                className="w-12 h-12 rounded-full border-2 border-gray-700"
              />
            </div>
          </div>
        </div>

        {/* KPIs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {kpis.map((kpi, index) => {
            const IconComponent = kpi.icon;
            const colorClasses = {
              blue: 'bg-blue-900/30 text-blue-400 border-blue-800',
              green: 'bg-green-900/30 text-green-400 border-green-800',
              purple: 'bg-purple-900/30 text-purple-400 border-purple-800',
              orange: 'bg-orange-900/30 text-orange-400 border-orange-800'
            };

            return (
              <div 
                key={index} 
                className="bg-black border border-gray-800 rounded-lg p-6 hover:border-gray-700 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-400">{kpi.title}</p>
                    <p className="text-2xl font-bold text-white mt-1">{kpi.value}</p>
                    <p className="text-xs text-gray-500 mt-1">{kpi.change}</p>
                  </div>
                  <div className={`p-3 rounded-full border ${colorClasses[kpi.color]}`}>
                    <IconComponent size={24} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent Activity & Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <div className="bg-black border border-gray-800 rounded-lg p-6 hover:border-gray-700 transition-colors p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Zap className="text-blue-500" size={20} />
              <h2 className="text-lg font-semibold text-white">Actividad Reciente</h2>
            </div>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-800/50 hover:bg-gray-800 transition-colors">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div className="flex-1">
                    <p className="text-sm text-white">{activity.action}</p>
                    <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-black border border-gray-800 rounded-lg p-6 hover:border-gray-700 transition-colors">
            <div className="flex items-center space-x-2 mb-4">
              <Star className="text-yellow-500" size={20} />
              <h2 className="text-lg font-semibold text-white">Acciones Rápidas</h2>
            </div>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-between bg-black border border-gray-800 rounded-lg p-4 hover:border-gray-700 transition-colors hover:bg-gray-700 hover:border-gray-600 transition-all duration-200 group">
                <span className="text-sm font-medium text-white group-hover:text-blue-400">Nuevo Informe</span>
                <FileText size={16} className="text-gray-400 group-hover:text-blue-400" />
              </button>
              <button className="w-full flex items-center justify-between bg-black border border-gray-800 rounded-lg p-4 hover:border-gray-700 transition-colors hover:bg-gray-700 hover:border-gray-600 transition-all duration-200 group">
                <span className="text-sm font-medium text-white group-hover:text-green-400">Ver Plantillas</span>
                <Download size={16} className="text-gray-400 group-hover:text-green-400" />
              </button>
              <button className="w-full flex items-center justify-between bg-black border border-gray-800 rounded-lg p-4 hover:border-gray-700 transition-colors hover:bg-gray-700 hover:border-gray-600 transition-all duration-200 group">
                <span className="text-sm font-medium text-white group-hover:text-purple-400">Revisar Documento</span>
                <CheckCircle size={16} className="text-gray-400 group-hover:text-purple-400" />
              </button>
            </div>
          </div>
        </div>

        {/* Stats adicionales */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-lg p-6 text-center">
            <Users className="mx-auto text-blue-400 mb-2" size={24} />
            <p className="text-2xl font-bold text-white">89%</p>
            <p className="text-sm text-gray-400">Eficiencia en informes</p>
          </div>
          <div className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-lg p-6 text-center">
            <FileText className="mx-auto text-green-400 mb-2" size={24} />
            <p className="text-2xl font-bold text-white">24</p>
            <p className="text-sm text-gray-400">Plantillas guardadas</p>
          </div>
          <div className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-lg p-6 text-center">
            <Star className="mx-auto text-yellow-400 mb-2" size={24} />
            <p className="text-2xl font-bold text-white">4.8</p>
            <p className="text-sm text-gray-400">Calificación promedio</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;