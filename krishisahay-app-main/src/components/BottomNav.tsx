import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageCircle, Camera, BookOpen, User } from 'lucide-react';
import { useAppStore, t } from '@/lib/store';

const tabs = [
  { path: '/chat', icon: MessageCircle, labelKey: 'chat' },
  { path: '/scan', icon: Camera, labelKey: 'camera' },
  { path: '/schemes', icon: BookOpen, labelKey: 'schemes' },
  { path: '/profile', icon: User, labelKey: 'profile' },
];

const BottomNav = () => {
  const { language } = useAppStore();
  const location = useLocation();

  return (
    <nav className="bg-card border-t border-border safe-bottom">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = location.pathname === tab.path;
          return (
            <NavLink
              key={tab.path}
              to={tab.path}
              className="relative flex flex-col items-center py-2 px-4 min-w-[64px]"
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute -top-0.5 w-8 h-1 rounded-full bg-gradient-primary"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
              <Icon
                className={`w-5 h-5 transition-colors ${
                  isActive ? 'text-primary' : 'text-muted-foreground'
                }`}
              />
              <span
                className={`text-[10px] mt-0.5 font-bold transition-colors ${
                  isActive ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                {t(tab.labelKey, language)}
              </span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
