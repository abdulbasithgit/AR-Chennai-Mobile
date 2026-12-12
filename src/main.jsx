// Browser entry: attach React to the prerendered HTML (no re-render from scratch).
import {StrictMode} from 'react';
import {hydrateRoot, createRoot} from 'react-dom/client';
import Root from './Root.jsx';

const container = document.getElementById('root');
const app = (
  <StrictMode>
    <Root />
  </StrictMode>
);
// `npm run dev` serves the empty template, so render there; the build hydrates.
if (container.firstElementChild) hydrateRoot(container, app);
else createRoot(container).render(app);
