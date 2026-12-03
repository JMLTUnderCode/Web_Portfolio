import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { LanguageProvider } from './i18n';

/** Punto de entrada: monta la aplicación y provee el contexto global de idioma. */
createRoot(document.getElementById('root') as HTMLElement).render(
    <StrictMode>
        <LanguageProvider>
            <App />
        </LanguageProvider>
    </StrictMode>
);
