
// Información general de la app
export const APP = Object.freeze({
    NAME: 'MiApp',
    VERSION: '1.0.0',
    COPYRIGHT: `© ${new Date().getFullYear()} MiApp`,
});

// Rutas de la aplicación (cliente)
export const ROUTES = Object.freeze({
    HOME: '/',
    LOGIN: '/auth/login',
    REGISTER: '/register',
    DASHBOARD: '/dashboard',
    PROFILE: '/auth/me',
    SETTINGS: '/settings',
    NOT_FOUND: '/404',
});

// Endpoints de la API
export const API = Object.freeze({
    BASE_URL: 'http://localhost:8000',
    AUTH: '/auth',
    USERS: '/users',
    PRODUCTS: '/products',
});

// Claves para localStorage / sessionStorage
export const STORAGE_KEYS = Object.freeze({
    TOKEN: 'miapp_token',
    USER: 'miapp_user',
    THEME: 'miapp_theme',
});

// Configuración UI / formatos por defecto
export const UI = Object.freeze({
    DATE_FORMAT: 'YYYY-MM-DD',
    TIME_FORMAT: 'HH:mm',
    ITEMS_PER_PAGE: 10,
    DEFAULT_LOCALE: 'es-ES',
});

// Patrones y validaciones comunes
export const PATTERNS = Object.freeze({
    EMAIL: /^\S+@\S+\.\S+$/,
    PASSWORD_MIN: /.{8,}/, // mínimo 8 caracteres
    PHONE: /^\+?\d{7,15}$/,
});

// Roles de usuario
export const ROLES = Object.freeze({
    ADMIN: 'admin',
    USER: 'user',
    GUEST: 'guest',
});

// Utilidades relacionadas con constantes
export const buildApiUrl = (path = '') => {
    const base = API.BASE_URL.replace(/\/$/, '');
    if (!path) return base;
    return `${base}/${path.toString().replace(/^\//, '')}`;
};

export default {
    APP,
    ROUTES,
    API,
    STORAGE_KEYS,
    UI,
    PATTERNS,
    ROLES,
    buildApiUrl,
};