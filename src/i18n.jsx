import React, { createContext, useContext, useMemo, useState } from 'react';

const translations = {
  tr: {
    logo: 'LOGO',
    home: 'Ana Sayfa',
    football: 'Futbol',
    basketball: 'Basketbol',
    americanFootball: 'Amerikan Futbolu',
    latestHeadlines: 'Son Haberler',
    topStories: 'Öne Çıkan Haberler',
    standings: 'Puan Durumu',
    selectLeague: 'Branş Seç',
    language: 'Dil',
    turkish: 'Türkçe',
    english: 'İngilizce',
    position: 'Sıra',
    team: 'Takım',
    played: 'O',
    win: 'G',
    draw: 'B',
    loss: 'M',
    goalsFor: 'A',
    goalsAgainst: 'Y',
    goalDiff: 'AV',
    points: 'P',
    news: 'Haberler',
    live: 'CANLI',
    theme: 'Tema',
    light: 'Aydınlık',
    dark: 'Karanlık',
    addNews: 'Haber Ekle',
    newsPlaceholder: 'Haber başlığı...',
    edit: 'Düzenle',
    delete: 'Sil',
    prev: 'Geri',
    next: 'İleri'
  },
  en: {
    logo: 'LOGO',
    home: 'Home',
    football: 'Football',
    basketball: 'Basketball',
    americanFootball: 'American Football',
    latestHeadlines: 'Latest News',
    topStories: 'Top Stories',
    standings: 'Standings',
    selectLeague: 'Select Sport',
    language: 'Language',
    turkish: 'Turkish',
    english: 'English',
    position: 'Pos',
    team: 'Team',
    played: 'P',
    win: 'W',
    draw: 'D',
    loss: 'L',
    goalsFor: 'GF',
    goalsAgainst: 'GA',
    goalDiff: 'GD',
    points: 'Pts',
    news: 'News',
    live: 'LIVE',
    theme: 'Theme',
    light: 'Light',
    dark: 'Dark',
    addNews: 'Add News',
    newsPlaceholder: 'News title...',
    edit: 'Edit',
    delete: 'Delete',
    prev: 'Prev',
    next: 'Next'
  }
};

const I18nContext = createContext({ language: 'tr', setLanguage: () => {}, t: (k) => k });

export function I18nProvider({ children }) {
  const [language, setLanguage] = useState('tr');
  const t = useMemo(() => {
    return (key) => translations[language][key] ?? key;
  }, [language]);

  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}

export const availableLanguages = [
  { code: 'tr', label: translations.tr.turkish },
  { code: 'en', label: translations.en.english },
]; 