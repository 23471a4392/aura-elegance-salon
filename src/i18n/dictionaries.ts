export type SupportedLocale = 'en' | 'kn' | 'hi';

export const AURA_TRANSLATIONS: Record<SupportedLocale, Record<string, string>> = {
  en: {
    brand: 'Aura Elegance',
    tagline: 'Luxury Beauty Parlour & Clinical Aesthetics',
    book_now: 'Book Appointment',
    services: 'Treatments & Services',
    boutique: 'Luxury Boutique',
    invoices: 'Tax Invoices',
    logout: 'Sign Out',
    welcome_guest: 'Welcome to Aura Elegance Sanctuary',
  },
  kn: {
    brand: 'ಆರಾ ಎಲಿಗನ್ಸ್',
    tagline: 'ಲಕ್ಸರಿ ಬ್ಯೂಟಿ ಪಾರ್ಲರ್ ಮತ್ತು ಕ್ಲಿನಿಕಲ್ ಎಸ್ಥೆಟಿಕ್ಸ್',
    book_now: 'ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಬುಕ್ ಮಾಡಿ',
    services: 'ಸೇವೆಗಳು ಮತ್ತು ಚಿಕಿತ್ಸೆಗಳು',
    boutique: 'ಲಕ್ಸರಿ ಬ್ಯೂಟಿ ಬುಟೀಕ್',
    invoices: 'ತೆರಿಗೆ ಇನ್‌ವಾಯ್ಸ್‌ಗಳು',
    logout: 'ಲಾಗ್ ಔಟ್',
    welcome_guest: 'ಆರಾ ಎಲಿಗನ್ಸ್‌ಗೆ ಸ್ವಾಗತ',
  },
  hi: {
    brand: 'ऑरा एलिगेंस',
    tagline: 'लक्ज़री ब्यूटी पार्लर एवं क्लिनिकल एस्थेटिक्स',
    book_now: 'अपॉइंटमेंट बुक करें',
    services: 'सेवाएं एवं उपचार',
    boutique: 'लक्ज़री बुटीक',
    invoices: 'कर चालान',
    logout: 'साइन आउट',
    welcome_guest: 'ऑरा एलिगेंस सैंक्चुअरी में आपका स्वागत है',
  },
};

export function translateKey(locale: SupportedLocale, key: string): string {
  return AURA_TRANSLATIONS[locale]?.[key] ?? AURA_TRANSLATIONS.en[key] ?? key;
}

export function getSupportedLocales(): SupportedLocale[] {
  return ['en', 'kn', 'hi'];
}
