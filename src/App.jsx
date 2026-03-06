import React, { useState, useEffect } from 'react';
import API_URL from './config';
import './App.css';

function App() {
  const [message, setMessage] = useState('Загружаем...');
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  // Проверка связи с бэкендом при загрузке
  useEffect(() => {
    // Проверка главной страницы бэкенда
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        console.log('Ответ от бэкенда:', data);
        setMessage(data.message);
      })
      .catch(err => {
        console.error('Ошибка связи с бэкендом:', err);
        setMessage('❌ Не удалось подключиться к бэкенду');
        setError(err.message);
      });

    // Загрузка данных с API
    fetch(`${API_URL}/api/data`)
      .then(res => res.json())
      .then(data => {
        console.log('Данные с API:', data);
        setData(data);
      })
      .catch(err => {
        console.error('Ошибка загрузки данных:', err);
      });
  }, []);

  // Функция для отправки данных
  const sendData = () => {
    fetch(`${API_URL}/api/data`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ test: 'Hello from frontend!' })
    })
    .then(res => res.json())
    .then(data => {
      console.log('Ответ на POST:', data);
      alert('Данные отправлены!');
    })
    .catch(err => {
      console.error('Ошибка отправки:', err);
    });
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🚀 Мой проект</h1>
        
        <div style={{ margin: '20px', padding: '20px', border: '1px solid #ccc' }}>
          <h2>Статус подключения к бэкенду:</h2>
          <p style={{ color: message.includes('❌') ? 'red' : 'green' }}>
            {message}
          </p>
          <p>API URL: <code>{API_URL}</code></p>
        </div>

        {error && (
          <div style={{ color: 'red', margin: '20px' }}>
            Ошибка: {error}
          </div>
        )}

        {data && (
          <div style={{ margin: '20px' }}>
            <h3>Данные с бэкенда:</h3>
            <pre>{JSON.stringify(data, null, 2)}</pre>
          </div>
        )}

        <button 
          onClick={sendData}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            margin: '20px',
            cursor: 'pointer'
          }}
        >
          Отправить тестовые данные
        </button>
      </header>
    </div>
  );
}

export default App;