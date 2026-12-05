import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

// Si la app vive dentro de un <iframe>, comunica su altura a la página madre
// para que el iframe se ajuste sin barras de scroll (ver INSTRUCCIONES_HOSTINGER.md).
if (window.parent !== window) {
  const post = () =>
    window.parent.postMessage({ type: 'nihon-advisor-height', height: document.documentElement.scrollHeight }, '*');
  new ResizeObserver(post).observe(document.body);
  window.addEventListener('load', post);
}
