import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/shrikhand/latin-400.css';
import '@fontsource-variable/anek-latin/wdth.css';
import '@fontsource-variable/noto-nastaliq-urdu/wght.css';
import './base.css';
import App from './App.tsx';

const root = document.getElementById('root');
if (root) {
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
