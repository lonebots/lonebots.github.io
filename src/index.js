import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './contexts/theme';
import App from './App';

import '@fontsource-variable/inter';
import './index.css';

if (sessionStorage.redirect) {
  const { redirect } = sessionStorage;
  sessionStorage.removeItem('redirect');
  const normalizedRedirect =
    redirect === '/' ? '/' : redirect.replace(/\/+$/, '');
  window.history.replaceState(null, '', normalizedRedirect);
}

const container = document.getElementById('root');
const root = createRoot(container);

root.render(
  <BrowserRouter>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </BrowserRouter>
);
