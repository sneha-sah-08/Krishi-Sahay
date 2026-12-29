import { create } from 'zustand';

export type Language = 'en' | 'hi' | 'kn';

interface AppState {
  language: Language;
  hasOnboarded: boolean;
  setLanguage: (lang: Language) => void;
  setOnboarded: (val: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  language: 'en',
  hasOnboarded: false,
  setLanguage: (language) => set({ language }),
  setOnboarded: (hasOnboarded) => set({ hasOnboarded }),
}));

export const translations: Record<Language, Record<string, string>> = {
  en: {
    tagline: 'Smart Farming Guidance, Instantly',
    start: 'Get Started',
    selectLanguage: 'Select Your Language',
    chat: 'Chat',
    camera: 'Scan Crop',
    schemes: 'Schemes',
    profile: 'Profile',
    typeMessage: 'Ask about your crops...',
    send: 'Send',
    uploadPhoto: 'Upload Crop Photo',
    analyze: 'Analyze Crop',
    searchSchemes: 'Search schemes & tips...',
    savedQueries: 'Saved Queries',
    preferredLanguage: 'Preferred Language',
    cropInterests: 'Crop Interests',
    welcome: 'Hello! I\'m KrishiSahay, your farming assistant. How can I help you today?',
    voiceListening: 'Listening...',
    confidence: 'Confidence',
    steps: 'Steps to Follow',
    suggestions: 'Related Questions',
  },
  hi: {
    tagline: 'स्मार्ट खेती मार्गदर्शन, तुरंत',
    start: 'शुरू करें',
    selectLanguage: 'अपनी भाषा चुनें',
    chat: 'चैट',
    camera: 'फसल स्कैन',
    schemes: 'योजनाएं',
    profile: 'प्रोफ़ाइल',
    typeMessage: 'अपनी फसल के बारे में पूछें...',
    send: 'भेजें',
    uploadPhoto: 'फसल की फ़ोटो अपलोड करें',
    analyze: 'फसल का विश्लेषण करें',
    searchSchemes: 'योजनाएं और सुझाव खोजें...',
    savedQueries: 'सहेजे गए प्रश्न',
    preferredLanguage: 'पसंदीदा भाषा',
    cropInterests: 'फसल रुचियाँ',
    welcome: 'नमस्ते! मैं कृषिसहाय हूं, आपका कृषि सहायक। मैं आज आपकी कैसे मदद कर सकता हूं?',
    voiceListening: 'सुन रहा हूं...',
    confidence: 'विश्वास',
    steps: 'अनुसरण करने के चरण',
    suggestions: 'संबंधित प्रश्न',
  },
  kn: {
    tagline: 'ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಮಾರ್ಗದರ್ಶನ, ತಕ್ಷಣ',
    start: 'ಪ್ರಾರಂಭಿಸಿ',
    selectLanguage: 'ನಿಮ್ಮ ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ',
    chat: 'ಚಾಟ್',
    camera: 'ಬೆಳೆ ಸ್ಕ್ಯಾನ್',
    schemes: 'ಯೋಜನೆಗಳು',
    profile: 'ಪ್ರೊಫೈಲ್',
    typeMessage: 'ನಿಮ್ಮ ಬೆಳೆಗಳ ಬಗ್ಗೆ ಕೇಳಿ...',
    send: 'ಕಳುಹಿಸಿ',
    uploadPhoto: 'ಬೆಳೆ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
    analyze: 'ಬೆಳೆ ವಿಶ್ಲೇಷಿಸಿ',
    searchSchemes: 'ಯೋಜನೆಗಳು ಮತ್ತು ಸಲಹೆಗಳನ್ನು ಹುಡುಕಿ...',
    savedQueries: 'ಉಳಿಸಿದ ಪ್ರಶ್ನೆಗಳು',
    preferredLanguage: 'ಆದ್ಯತೆ ಭಾಷೆ',
    cropInterests: 'ಬೆಳೆ ಆಸಕ್ತಿಗಳು',
    welcome: 'ನಮಸ್ಕಾರ! ನಾನು ಕೃಷಿಸಹಾಯ, ನಿಮ್ಮ ಕೃಷಿ ಸಹಾಯಕ. ನಾನು ಇಂದು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?',
    voiceListening: 'ಕೇಳುತ್ತಿದ್ದೇನೆ...',
    confidence: 'ನಂಬಿಕೆ',
    steps: 'ಅನುಸರಿಸಬೇಕಾದ ಹಂತಗಳು',
    suggestions: 'ಸಂಬಂಧಿತ ಪ್ರಶ್ನೆಗಳು',
  },
};

export function t(key: string, lang: Language): string {
  return translations[lang]?.[key] || translations.en[key] || key;
}
