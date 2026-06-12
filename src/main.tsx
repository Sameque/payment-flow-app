import { StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { QueryProvider } from '@/app/providers/QueryProvider';
import { LoadingState } from '@/app/components/common/LoadingState';
import './index.css';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <QueryProvider>
        <Suspense fallback={<LoadingState message="Loading page..." />}>
          <App />
        </Suspense>
      </QueryProvider>
    </BrowserRouter>
  </StrictMode>,
);
