import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './fonts.css';
import './index.css';
import './pages.css';
import './contact.css';
import App from './App';

const root = document.getElementById('root');
if (!root) throw new Error('Website root is missing.');
const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
if (root.querySelector('main')) hydrateRoot(root, app);
else createRoot(root).render(app);
