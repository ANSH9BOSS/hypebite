import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { LiveCatalogProvider } from './lib/liveCatalog.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <LiveCatalogProvider>
      <App />
    </LiveCatalogProvider>
  </ErrorBoundary>
);
