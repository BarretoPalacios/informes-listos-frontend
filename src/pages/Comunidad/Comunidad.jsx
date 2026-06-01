import { ExternalLink, MessageCircle, Users, Star, TrendingUp, Heart, Zap } from 'lucide-react';

const Comunidad = () => {
  const redesSociales = [
    {
      nombre: 'TikTok',
      icono: '🎵',
      usuario: '@informeslistos',
      seguidores: '15.2K',
      descripcion: 'Tips rápidos y ejemplos de informes',
      url: 'https://tiktok.com/@informeslistos',
      color: 'bg-gray-900 hover:bg-gray-800 border-gray-700'
    },
    {
      nombre: 'Instagram',
      icono: '📷',
      usuario: '@informeslistos',
      seguidores: '8.7K',
      descripcion: 'Historias y ejemplos visuales',
      url: 'https://instagram.com/informeslistos',
      color: 'bg-pink-900 hover:bg-pink-800 border-pink-700'
    },
  ];

  const metricas = [
    { numero: '100+', etiqueta: 'Estudiantes' },
    { numero: '500+', etiqueta: 'Informes Revisados' },
    { numero: '10+', etiqueta: 'Plantillas' },
    { numero: '95%', etiqueta: 'Satisfacción' }
  ];

  const testimonios = [
    {
      nombre: 'María González',
      carrera: 'Psicología',
      texto: 'Gracias a Informes Listos pude mejorar mis trabajos y ahorrar horas de formato.',
      calificacion: 5
    },
    {
      nombre: 'Carlos Rodríguez',
      carrera: 'Ingeniería',
      texto: 'El revisor APA me salvó en mi tesis. ¡100% recomendado!',
      calificacion: 5
    }
  ];

  const renderEstrellas = (calificacion) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        className={i < calificacion ? "text-yellow-400 fill-current" : "text-gray-600"}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-blue-900/30 text-blue-400 px-4 py-2 rounded-full mb-4 border border-blue-800">
            <Users size={20} />
            <span className="font-medium">Comunidad Estudiantil</span>
          </div>
          <h1 className="text-3xl font-bold text-white">Comunidad</h1>
          <p className="text-gray-400 mt-2 max-w-2xl mx-auto">
            Únete a nuestra comunidad de estudiantes y comparte experiencias, tips y recursos
          </p>
        </div>

        {/* Métricas */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {metricas.map((metrica, index) => (
            <div key={index} className="bg-gray-900 rounded-xl border border-gray-800 p-6 text-center hover:border-gray-700 transition-colors">
              <p className="text-2xl font-bold text-white mb-1">{metrica.numero}</p>
              <p className="text-sm text-gray-400">{metrica.etiqueta}</p>
            </div>
          ))}
        </div>

        {/* Redes Sociales - TikTok Destacado */}
        <div className="mb-12">
          <div className="flex items-center space-x-2 mb-6">
            <TrendingUp className="text-blue-500" size={24} />
            <h2 className="text-2xl font-bold text-white">Síguenos en Redes</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {redesSociales.map((red, index) => (
              <div key={index} className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden hover:border-gray-700 transition-all duration-200 hover:transform hover:scale-[1.02]">
                <div className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <span className="text-2xl">{red.icono}</span>
                    <div>
                      <h3 className="font-semibold text-white">{red.nombre}</h3>
                      <p className="text-sm text-gray-400">{red.usuario}</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-300 mb-4 text-sm">{red.descripcion}</p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-gray-400 flex items-center space-x-1">
                      <Users size={16} />
                      <span>{red.seguidores} seguidores</span>
                    </span>
                  </div>
                  
                  <a
                    href={red.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full flex items-center justify-center space-x-2 px-4 py-3 ${red.color} text-white rounded-lg transition-colors border font-medium`}
                  >
                    <span>Seguir en {red.nombre}</span>
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonios */}
        <div className="mb-12">
          <div className="flex items-center space-x-2 mb-6">
            <MessageCircle className="text-green-500" size={24} />
            <h2 className="text-2xl font-bold text-white">Lo que dicen nuestros usuarios</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonios.map((testimonio, index) => (
              <div key={index} className="bg-gray-900 rounded-xl border border-gray-800 p-6 hover:border-gray-700 transition-colors">
                <div className="flex items-center space-x-1 mb-3">
                  {renderEstrellas(testimonio.calificacion)}
                </div>
                <p className="text-gray-300 mb-4 italic">"{testimonio.texto}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-white">{testimonio.nombre}</p>
                    <p className="text-sm text-gray-400">{testimonio.carrera}</p>
                  </div>
                  <Heart className="text-red-500" size={20} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Comunidad */}
        <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-8 text-white text-center border border-gray-800 mb-8">
          <div className="max-w-2xl mx-auto">
            <Zap className="mx-auto text-yellow-500 mb-4" size={48} />
            <h3 className="text-2xl font-bold text-white mb-4">Únete a la Comunidad</h3>
            <p className="text-gray-300 mb-6 text-lg">
              Comparte tus experiencias, ayuda a otros estudiantes y recibe tips exclusivos
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://chat.whatsapp.com/F7pmcuK0ZYa2LStw2S20J5?mode=wwt" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
              >
                <MessageCircle size={20} />
                <span>Grupo de WhatsApp</span>
              </a>
            </div>
            <p className="text-gray-400 text-sm mt-4">
              👥 +50 estudiantes activos • 💬 Tips diarios • 🆓 Contenido exclusivo
            </p>
          </div>
        </div>

        {/* Beneficios de la Comunidad */}
        <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6">
          <h3 className="text-xl font-bold text-white mb-6 text-center">¿Por qué unirte a nuestra comunidad?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-3 border border-blue-800">
                <Users className="text-blue-400" size={24} />
              </div>
              <h4 className="font-semibold text-white mb-2">Networking</h4>
              <p className="text-gray-400 text-sm">
                Conecta con estudiantes de diferentes universidades y carreras
              </p>
            </div>
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-3 border border-green-800">
                <Star className="text-green-400" size={24} />
              </div>
              <h4 className="font-semibold text-white mb-2">Tips Exclusivos</h4>
              <p className="text-gray-400 text-sm">
                Recibe consejos y estrategias para mejorar tus informes académicos
              </p>
            </div>
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-3 border border-purple-800">
                <TrendingUp className="text-purple-400" size={24} />
              </div>
              <h4 className="font-semibold text-white mb-2">Soporte Entre Pares</h4>
              <p className="text-gray-400 text-sm">
                Resuelve dudas y comparte experiencias con otros estudiantes
              </p>
            </div>
          </div>
        </div>

        {/* Stats de la Comunidad */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="bg-gray-800 rounded-lg p-4">
            <p className="text-2xl font-bold text-blue-400">50+</p>
            <p className="text-xs text-gray-400">Miembros activos</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <p className="text-2xl font-bold text-green-400">100+</p>
            <p className="text-xs text-gray-400">Tips compartidos</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <p className="text-2xl font-bold text-yellow-400">24/7</p>
            <p className="text-xs text-gray-400">Comunidad activa</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <p className="text-2xl font-bold text-purple-400">10+</p>
            <p className="text-xs text-gray-400">Universidades</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Comunidad;