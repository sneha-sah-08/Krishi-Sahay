import { motion } from 'framer-motion';
import { User, Globe, Leaf, MessageCircle, ChevronRight, Heart } from 'lucide-react';
import { useAppStore, t } from '@/lib/store';
import logo from '@/assets/logo.png';

const savedQueries = [
  'How to prevent rice blast?',
  'Best fertilizer for wheat crop',
  'Yellow leaves on tomato plant',
];

const cropInterests = ['Rice', 'Wheat', 'Tomato', 'Sugarcane', 'Cotton'];

const ProfileScreen = () => {
  const { language, setLanguage } = useAppStore();

  const languageLabels = { en: 'English', hi: 'हिन्दी', kn: 'ಕನ್ನಡ' };

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="bg-gradient-primary px-4 py-3 shadow-card">
        <h1 className="text-primary-foreground font-bold text-lg">{t('profile', language)}</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-5 max-w-md mx-auto w-full">
        {/* Avatar card */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl border border-border p-5 shadow-card flex items-center gap-4"
        >
          <div className="w-14 h-14 rounded-full bg-gradient-primary flex items-center justify-center">
            <User className="w-7 h-7 text-primary-foreground" />
          </div>
          <div>
            <h2 className="font-bold text-foreground text-lg">Farmer</h2>
            <p className="text-muted-foreground text-sm">KrishiSahay User</p>
          </div>
        </motion.div>

        {/* Language */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card rounded-2xl border border-border p-4 shadow-soft"
        >
          <div className="flex items-center gap-2 mb-3">
            <Globe className="w-4 h-4 text-primary" />
            <h3 className="font-bold text-foreground text-sm">{t('preferredLanguage', language)}</h3>
          </div>
          <div className="flex gap-2">
            {(['en', 'hi', 'kn'] as const).map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  language === lang
                    ? 'bg-gradient-primary text-primary-foreground shadow-soft'
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                {languageLabels[lang]}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Crop Interests */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-card rounded-2xl border border-border p-4 shadow-soft"
        >
          <div className="flex items-center gap-2 mb-3">
            <Leaf className="w-4 h-4 text-primary" />
            <h3 className="font-bold text-foreground text-sm">{t('cropInterests', language)}</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {cropInterests.map((crop) => (
              <span
                key={crop}
                className="px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground text-xs font-bold border border-border"
              >
                {crop}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Saved Queries */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-2xl border border-border p-4 shadow-soft"
        >
          <div className="flex items-center gap-2 mb-3">
            <MessageCircle className="w-4 h-4 text-primary" />
            <h3 className="font-bold text-foreground text-sm">{t('savedQueries', language)}</h3>
          </div>
          <div className="space-y-2">
            {savedQueries.map((query, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-2.5 px-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
              >
                <p className="text-sm text-foreground font-medium">{query}</p>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Footer */}
        <div className="flex flex-col items-center gap-2 py-4">
          <img src={logo} alt="KrishiSahay" className="w-10 h-10 opacity-50" />
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-destructive" /> for Indian Farmers
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfileScreen;
