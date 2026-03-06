// Конфигурация для связи с бэкендом

// Используем переменную окружения или localhost по умолчанию
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

console.log('🔧 API URL:', API_URL);

export default API_URL;