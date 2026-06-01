// import React from "react";
// import { useAuth } from "../hooks/useAuth";


// const Dashboard = () => {
//   const { user, loading } = useAuth();

//   if (loading) return <p>Cargando...</p>;
//   if (!user) return <p>No autorizado. Inicia sesión primero.</p>;

//   return (
//     <div className="p-4">
//       <h1 className="text-xl font-bold">Bienvenido, {user.name} 👋</h1>
//       <img
//         src={user.picture}
//         alt="Foto de perfil"
//         className="w-24 h-24 rounded-full mt-4"
//       />
//       <p className="text-gray-600 mt-2">{user.email}</p>
//     </div>
//   );
// };

// export default Dashboard;








import { FileText, Download, CheckCircle, Clock, Users, Star } from 'lucide-react';

const Dashboard = () => {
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

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Resumen de tu actividad en la plataforma</p>
        </div>

        {/* KPIs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {kpis.map((kpi, index) => {
            const IconComponent = kpi.icon;
            const colorClasses = {
              blue: 'bg-blue-50 text-blue-600',
              green: 'bg-green-50 text-green-600',
              purple: 'bg-purple-50 text-purple-600',
              orange: 'bg-orange-50 text-orange-600'
            };

            return (
              <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{kpi.title}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{kpi.value}</p>
                    <p className="text-xs text-gray-500 mt-1">{kpi.change}</p>
                  </div>
                  <div className={`p-3 rounded-full ${colorClasses[kpi.color]}`}>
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
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Actividad Reciente</h2>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <div>
                    <p className="text-sm text-gray-900">{activity.action}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Acciones Rápidas</h2>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <span className="text-sm font-medium text-gray-900">Nuevo Informe</span>
                <FileText size={16} className="text-gray-400" />
              </button>
              <button className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <span className="text-sm font-medium text-gray-900">Ver Plantillas</span>
                <Download size={16} className="text-gray-400" />
              </button>
              <button className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <span className="text-sm font-medium text-gray-900">Revisar Documento</span>
                <CheckCircle size={16} className="text-gray-400" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;