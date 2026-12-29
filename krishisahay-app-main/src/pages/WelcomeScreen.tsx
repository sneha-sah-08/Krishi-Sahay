import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAppStore, t, type Language } from '@/lib/store';
import logo from '@/assets/logo.png';
import farmBg from '@/assets/farm-bg.png';
import { Check } from 'lucide-react';

const languages: { code: Language; label: string; native: string }[] = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
];

const WelcomeScreen = () => {
  const navigate = useNavigate();
  const { language, setLanguage, setOnboarded } = useAppStore();

  const handleStart = () => {
    setOnboarded(true);
    navigate('/chat');
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Background image */}
      <div className="absolute inset-0 opacity-15">
        <img src={farmBg} alt="" className="w-full h-full object-cover" />
      </div>

      <div className="relative z-10 flex flex-col items-center px-6 w-full max-w-md mx-auto">
        {/* Logo */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.2 }}
          className="mb-4"
        >
          <img src={logo} alt="KrishiSahay Logo" className="w-28 h-28 drop-shadow-lg" />
        </motion.div>

        {/* App Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-4xl font-extrabold text-gradient-primary mb-2 tracking-tight"
        >
          KrishiSahay
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="text-muted-foreground text-lg font-medium mb-10 text-center"
        >
          {t('tagline', language)}
        </motion.p>

        {/* Language Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="w-full mb-8"
        >
          <p className="text-sm font-semibold text-muted-foreground mb-3 text-center uppercase tracking-wider">
            {t('selectLanguage', language)}
          </p>
          <div className="flex gap-3">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`flex-1 py-3.5 px-3 rounded-xl text-center transition-all duration-300 font-semibold text-sm border-2 ${
                  language === lang.code
                    ? 'bg-gradient-primary text-primary-foreground border-transparent shadow-elevated scale-105'
                    : 'bg-card text-foreground border-border hover:border-primary/30 shadow-soft'
                }`}
              >
                <span className="block text-base">{lang.native}</span>
                <span className={`block text-xs mt-0.5 ${language === lang.code ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                  {lang.label}
                </span>
                {language === lang.code && (
                  <motion.div layoutId="langCheck" className="flex justify-center mt-1">
                    <Check className="w-4 h-4" />
                  </motion.div>
                )}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Start Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.5 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleStart}
          className="w-full py-4 rounded-2xl bg-gradient-primary text-primary-foreground font-bold text-lg shadow-elevated active:shadow-soft transition-shadow"
        >
          {t('start', language)} →
        </motion.button>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="mt-8 text-xs text-muted-foreground text-center"
        >
          Powered by AI • Built for Indian Farmers 🌾
        </motion.p>
      </div>
    </div>
  );
};

export default WelcomeScreen;
