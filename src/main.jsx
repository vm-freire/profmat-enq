import React from 'react';
import { createRoot } from 'react-dom/client';
import 'katex/dist/katex.min.css';
import './styles.css';
import App from './App.jsx';
import { Analytics } from '@vercel/analytics/react';
import { CLAUDE } from './lib/features.js';
// Contagem de visitas da Vercel só na versão da turma.
createRoot(document.getElementById('root')).render(<>{<App />}{!CLAUDE && <Analytics />}</>);
