import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  ScanSearch, 
  Settings, 
  Users,
  Zap,
  LogOut,
  User,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Crown,
  CreditCard,
  Coins
} from 'lucide-react';
import { useAuth } from '../../../hooks/useAuth';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  const NAV_ITEMS = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Plantillas', path: '/plantillas', icon: FileText },
    { name: 'Revisor', path: '/revisor', icon: ScanSearch, premium: true },
    { name: 'Constructor', path: '/constructor', icon: Settings },
    { name: 'Créditos', path: '/creditos', icon: Coins },
    { name: 'Configuraciones', path: '/configuraciones', icon: Settings },
    { name: 'Comunidad', path: '/comunidad', icon: Users },
  ];

  const handleLogout = async () => {
    try {
      // Tu lógica de logout aquí
      console.log('Cerrando sesión...');
      navigate('/');
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  const handleMobileLinkClick = () => {
    setIsMobileOpen(false);
  };

  return (
    <>
      {/* Botón móvil */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-black rounded-lg shadow-lg border border-gray-800"
      >
        <Menu size={24} className="text-white" />
      </button>

      {/* Overlay móvil */}
      {isMobileOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-80 z-40"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50
        transform transition-transform duration-300 ease-in-out
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        ${isOpen ? 'w-64' : 'w-20'}
        bg-black border-r border-gray-800 flex flex-col
      `}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-800">
          <div className={`flex items-center space-x-3 ${!isOpen && 'justify-center w-full'}`}>
            <Zap className="h-8 w-8 text-blue-500 flex-shrink-0" />
            {isOpen && (
              <span className="text-xl font-bold text-white whitespace-nowrap">
                Informes Listos
              </span>
            )}
          </div>
          
          {/* Botón toggle para desktop */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="hidden lg:flex p-1 rounded-lg hover:bg-gray-800 transition-colors"
          >
            {isOpen ? 
              <ChevronLeft size={20} className="text-gray-400" /> : 
              <ChevronRight size={20} className="text-gray-400" />
            }
          </button>

          {/* Botón cerrar para móvil */}
          <button
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden p-1 rounded-lg hover:bg-gray-800 transition-colors"
          >
            <X size={20} className="text-gray-400" />
          </button>
        </div>

        {/* User Info con Créditos */}
        <div className={`p-4 border-b border-gray-800 ${!isOpen && 'flex justify-center'}`}>
          <div className={`flex items-center space-x-3 ${!isOpen && 'flex-col space-y-2'}`}>
            <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center flex-shrink-0">
              <User size={20} className="text-blue-500" />
            </div>
            {isOpen && (
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-white truncate">
                  {user?.name || 'Usuario'}
                </p>
                <p className="text-xs text-gray-400 truncate">
                  {user?.email || 'usuario@email.com'}
                </p>
                <div className="flex items-center space-x-1 mt-1">
                  <Coins size={12} className="text-yellow-500" />
                  <span className="text-xs text-yellow-500 font-semibold">15 créditos</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          <div className="space-y-1 px-3">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={handleMobileLinkClick}
                  className={`
                    flex items-center rounded-lg px-3 py-3 text-sm font-medium transition-colors relative group
                    ${isActive 
                      ? 'bg-blue-900/30 text-blue-400 border border-blue-800' 
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white border border-transparent'
                    }
                    ${!isOpen && 'justify-center'}
                  `}
                >
                  <Icon size={20} className="flex-shrink-0" />
                  
                  {isOpen && (
                    <>
                      <span className="ml-3 flex-1 whitespace-nowrap">{item.name}</span>
                      {item.premium && (
                        <Crown size={16} className="text-yellow-500 flex-shrink-0" />
                      )}
                    </>
                  )}

                  {/* Tooltip para estado colapsado */}
                  {!isOpen && (
                    <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap border border-gray-700">
                      {item.name}
                      {item.premium && ' (Premium)'}
                    </div>
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Footer */}
        <div className={`p-4 border-t border-gray-800 ${!isOpen && 'flex justify-center'}`}>
          <button
            onClick={handleLogout}
            className={`
              flex items-center w-full rounded-lg px-3 py-2 text-sm font-medium text-gray-400 
              hover:bg-gray-800 hover:text-white transition-colors border border-transparent hover:border-gray-700
              ${!isOpen && 'justify-center'}
            `}
          >
            <LogOut size={20} className="flex-shrink-0" />
            {isOpen && <span className="ml-3">Cerrar Sesión</span>}
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;