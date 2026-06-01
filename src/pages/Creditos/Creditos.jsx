import { useState } from 'react';
import { Coins, CreditCard, CheckCircle, AlertCircle, Copy, QrCode, Shield, Star } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

const Creditos = () => {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [copied, setCopied] = useState(false);
  const { user } = useAuth();

  const planes = [
    {
      id: 1,
      nombre: 'Plan Básico',
      creditos: 10,
      precio: 5,
      popular: false,
      beneficios: ['10 revisiones básicas', '5 plantillas premium', 'Soporte estándar']
    },
    {
      id: 2,
      nombre: 'Plan Avanzado',
      creditos: 40,
      precio: 15,
      popular: true,
      beneficios: ['40 revisiones completas', '20 plantillas premium', 'Soporte prioritario', 'Análisis avanzado']
    },
    {
      id: 3,
      nombre: 'Plan Premium',
      creditos: 100,
      precio: 30,
      popular: false,
      beneficios: ['100 revisiones ilimitadas', '50 plantillas premium', 'Soporte 24/7', 'Análisis avanzado', 'Exportación premium']
    }
  ];

  const infoYape = {
    numero: '999888777',
    nombre: 'Informes Listos SAC',
    qrImage: '/qr-yape.png' // Ajusta la ruta de tu QR
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePlanSelection = (plan) => {
    setSelectedPlan(plan);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-2 bg-blue-900/30 text-blue-400 px-4 py-2 rounded-full mb-4 border border-blue-800">
            <Coins size={20} />
            <span className="font-medium">Sistema de Créditos</span>
          </div>
          <h1 className="text-3xl font-bold text-white">Compra de Créditos</h1>
          <p className="text-gray-400 mt-2">
            Adquiere créditos para usar todas las funciones premium de la plataforma
          </p>
        </div>

        {/* Info de Créditos Actuales */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-yellow-900/30 rounded-full border border-yellow-800">
                <Coins className="text-yellow-500" size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Tus Créditos</h3>
                <p className="text-2xl font-bold text-yellow-500">15 créditos disponibles</p>
                <p className="text-sm text-gray-400">1 crédito = 1 revisión completa</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-400">Próxima recarga</p>
              <p className="text-white font-semibold">-</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Planes de Créditos */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Selecciona tu Plan</h2>
            <div className="space-y-4">
              {planes.map((plan) => (
                <div
                  key={plan.id}
                  onClick={() => handlePlanSelection(plan)}
                  className={`bg-gray-900 border rounded-xl p-6 cursor-pointer transition-all duration-200 hover:border-blue-500 ${
                    selectedPlan?.id === plan.id
                      ? 'border-blue-500 bg-blue-900/20'
                      : 'border-gray-800 hover:bg-gray-800'
                  } ${plan.popular ? 'ring-2 ring-yellow-500' : ''}`}
                >
                  {plan.popular && (
                    <div className="inline-flex items-center px-3 py-1 bg-yellow-600 text-white text-xs font-medium rounded-full mb-3">
                      <Star size={12} className="mr-1" />
                      Más Popular
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{plan.nombre}</h3>
                      <p className="text-2xl font-bold text-blue-400">{plan.creditos} créditos</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-green-400">S/ {plan.precio}</p>
                      <p className="text-sm text-gray-400">
                        S/ {(plan.precio / plan.creditos).toFixed(2)} por crédito
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-4">
                    {plan.beneficios.map((beneficio, index) => (
                      <li key={index} className="flex items-center space-x-2 text-sm text-gray-300">
                        <CheckCircle size={16} className="text-green-400 flex-shrink-0" />
                        <span>{beneficio}</span>
                      </li>
                    ))}
                  </ul>

                  <button className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                    Seleccionar Plan
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Información de Pago */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Método de Pago</h2>
            
            {selectedPlan ? (
              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                <div className="flex items-center space-x-3 mb-6">
                  <CreditCard className="text-green-400" size={24} />
                  <h3 className="text-xl font-semibold text-white">Pago con Yape</h3>
                </div>

                {/* Resumen del Plan */}
                <div className="bg-gray-800 rounded-lg p-4 mb-6 border border-gray-700">
                  <h4 className="font-semibold text-white mb-2">Resumen de compra:</h4>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">{selectedPlan.nombre}</span>
                    <span className="text-white font-semibold">S/ {selectedPlan.precio}</span>
                  </div>
                  <div className="flex justify-between items-center mt-1">
                    <span className="text-gray-400">{selectedPlan.creditos} créditos</span>
                    <span className="text-blue-400 font-semibold">{selectedPlan.creditos} rev.</span>
                  </div>
                </div>

                {/* Información Yape */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Número de Yape
                    </label>
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white font-mono">
                        {infoYape.numero}
                      </div>
                      <button
                        onClick={() => copyToClipboard(infoYape.numero)}
                        className="p-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors border border-gray-600"
                      >
                        {copied ? <CheckCircle size={20} className="text-green-400" /> : <Copy size={20} className="text-gray-300" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Nombre en Yape
                    </label>
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white">
                        {infoYape.nombre}
                      </div>
                      <button
                        onClick={() => copyToClipboard(infoYape.nombre)}
                        className="p-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors border border-gray-600"
                      >
                        {copied ? <CheckCircle size={20} className="text-green-400" /> : <Copy size={20} className="text-gray-300" />}
                      </button>
                    </div>
                  </div>

                  {/* QR Code */}
                  <div className="text-center border-2 border-dashed border-gray-700 rounded-2xl p-6">
                    <QrCode className="mx-auto text-gray-400 mb-2" size={48} />
                    <p className="text-gray-400 mb-4">Escanea el código QR con Yape</p>
                    <div className="bg-white p-4 rounded-lg inline-block">
                      {/* Aquí iría tu imagen QR */}
                      <div className="w-48 h-48 bg-gray-800 rounded flex items-center justify-center border border-gray-700">
                        <span className="text-gray-400">QR Code Image</span>
                      </div>
                    </div>
                  </div>

                  {/* Instrucciones IMPORTANTES */}
                  <div className="bg-yellow-900/20 border border-yellow-800 rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="text-yellow-400 mt-0.5 flex-shrink-0" size={20} />
                      <div>
                        <h4 className="font-semibold text-yellow-400 mb-2">¡IMPORTANTE!</h4>
                        <ul className="text-yellow-300 text-sm space-y-1">
                          <li>• Al hacer el pago, <strong>DEBES poner tu correo electrónico en los comentarios de Yape</strong></li>
                          <li>• Sin el correo en comentarios, no podremos identificar tu pago</li>
                          <li>• Los créditos se activan en un máximo de 24 horas después del pago</li>
                          <li>• Tu correo: <strong className="text-white">{user?.email || 'No identificado'}</strong></li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Seguridad */}
                  <div className="flex items-center space-x-2 text-sm text-gray-400">
                    <Shield size={16} className="text-green-400" />
                    <span>Pago 100% seguro • Soporte: soporte@informeslistos.com</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center">
                <CreditCard className="mx-auto text-gray-600 mb-4" size={48} />
                <h3 className="text-lg font-semibold text-gray-400 mb-2">
                  Selecciona un plan
                </h3>
                <p className="text-gray-500">
                  Elige uno de nuestros planes de créditos para ver las opciones de pago
                </p>
              </div>
            )}
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-12 bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <h2 className="text-2xl font-bold text-white mb-6">Preguntas Frecuentes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-white mb-2">¿Qué puedo hacer con los créditos?</h4>
              <p className="text-gray-400 text-sm">
                Cada crédito te permite realizar una revisión completa de un documento o descargar plantillas premium.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">¿Los créditos expiran?</h4>
              <p className="text-gray-400 text-sm">
                No, tus créditos no tienen fecha de expiración. Úsalos cuando los necesites.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">¿Qué pasa si no pongo mi correo en Yape?</h4>
              <p className="text-gray-400 text-sm">
                Sin tu correo en los comentarios, no podremos identificar tu pago y la activación se retrasará.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">¿Hay reembolsos?</h4>
              <p className="text-gray-400 text-sm">
                Los créditos comprados no son reembolsables, pero nunca expiran.
              </p>
            </div>
          </div>
        </div>

        {/* Información Adicional */}
        <div className="mt-8 bg-blue-900/20 border border-blue-800 rounded-2xl p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Coins className="text-blue-400" size={24} />
            <h3 className="text-lg font-semibold text-white">¿Cómo usar mis créditos?</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-gray-300">1 crédito = 1 revisión de documento</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-gray-300">2-5 créditos = Plantillas premium</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-gray-300">Los créditos no expiran</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Creditos;