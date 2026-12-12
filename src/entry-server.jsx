// Build-time entry: renders the page to an HTML string (English) for index.html.
import {StrictMode} from 'react';
import {renderToString} from 'react-dom/server';
import Root from './Root.jsx';
import NotFound from './NotFound.jsx';

export function render() {
  return renderToString(
    <StrictMode>
      <Root />
    </StrictMode>,
  );
}

export function render404() {
  return renderToString(<NotFound />);
}
