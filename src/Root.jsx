// Shared root for the prerender (entry-server.jsx) and the browser (main.jsx).
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import './styles.css';
import {Theme} from '@astryxdesign/core/theme';
import {themes, defaultThemeSlug, themeModes} from './astryx-themes.js';
import {LanguageProvider} from './i18n.jsx';
import App from './App.jsx';

export default function Root() {
  return (
    <Theme theme={themes[defaultThemeSlug]} mode={themeModes[defaultThemeSlug] ?? 'system'}>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </Theme>
  );
}
