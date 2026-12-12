// English / Tamil on one URL. The page is prerendered in English (what search
// engines index); a visitor's saved choice is applied after the page loads,
// as on the previous site. Astryx's own built-in labels get Tamil overrides.
import {createContext, useCallback, useContext, useEffect, useMemo, useState} from 'react';
import {InternationalizationProvider} from '@astryxdesign/core/i18n';
import {translations} from './content/translations.js';

const LANG_KEY = 'ar-chennai-lang'; // same key as the previous site
const LangContext = createContext(null);

// Tamil for the Astryx strings this page shows (skip link, mobile menu, form).
const astryxTamil = {
  '@astryx.appShell.skipToContent': 'முதன்மை உள்ளடக்கத்திற்குச் செல்ல',
  '@astryx.appShell.mobileNavigation': 'மொபைல் வழிசெலுத்தல்',
  '@astryx.mobileNav.toggle.open': 'வழிசெலுத்தலைத் திற',
  '@astryx.mobileNav.closeNavigation': 'வழிசெலுத்தலை மூடு',
  '@astryx.mobileNav.navigation': 'வழிசெலுத்தல்',
  '@astryx.topNav.landmarkLabel': 'முதன்மை வழிசெலுத்தல்',
  '@astryx.field.required': 'அவசியம்',
  '@astryx.field.optional': 'விருப்பம்',
  '@astryx.field.errorFallback': 'தவறான மதிப்பு',
};

export function LanguageProvider({children}) {
  const [lang, setLangState] = useState('en');

  useEffect(() => {
    let saved = null;
    try {
      saved = localStorage.getItem(LANG_KEY);
    } catch {
      /* storage unavailable */
    }
    if (saved === 'ta') setLangState('ta');
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      /* storage unavailable */
    }
  }, []);

  const t = useCallback(
    (key, vars) => {
      let text = translations[lang]?.[key] ?? translations.en[key] ?? key;
      if (vars) text = text.replace(/\{(\w+)\}/g, (_, name) => (vars[name] ?? '').toString());
      return text;
    },
    [lang],
  );

  const value = useMemo(() => ({lang, setLang, t}), [lang, setLang, t]);
  return (
    <LangContext.Provider value={value}>
      <InternationalizationProvider locale={lang} overrides={{ta: astryxTamil}}>
        {children}
      </InternationalizationProvider>
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
