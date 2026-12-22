import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/global.css';
import './styles/components.css';
import { CareerProvider } from './context/CareerContext';
import { ToastProvider } from './components/ui/ToastProvider';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CareerProvider>
      <ToastProvider>
        <App />
      </ToastProvider>
    </CareerProvider>
  </StrictMode>
);
