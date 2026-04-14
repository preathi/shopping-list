import React, { createContext, useState, useEffect, useContext } from 'react';
import { translations } from '../utils/translations';

const LocaleContext = createContext();

export const useLocale = () => useContext(LocaleContext);

export const LocaleProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('shopping_lang') || 'en';
  });

  useEffect(() => {
    localStorage.setItem('shopping_lang', lang);
  }, [lang]);

  const toggleLang = () => setLang(prev => prev === 'en' ? 'ta' : 'en');
  const t = (key) => translations[lang][key] || key;

  return (
    <LocaleContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LocaleContext.Provider>
  );
};
