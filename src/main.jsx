import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Importamos los estilos de AOS
import 'aos/dist/aos.css'; 
// Importamos la librería
import AOS from 'aos';

// Inicializamos AOS al cargar la página
AOS.init({
  duration: 1000, // Duración de la animación (1 segundo)
  once: true,     // La animación solo ocurre una vez
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)