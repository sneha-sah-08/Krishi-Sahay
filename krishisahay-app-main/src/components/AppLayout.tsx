import { Outlet } from 'react-router-dom';
import BottomNav from '@/components/BottomNav';
import OfflineBanner from '@/components/OfflineBanner';

const AppLayout = () => {
  return (
    <div className="flex flex-col h-[100dvh] max-w-lg mx-auto bg-background relative overflow-hidden shadow-elevated">
      <OfflineBanner />
      <div className="flex-1 overflow-hidden flex flex-col">
        <Outlet />
      </div>
      <BottomNav />
    </div>
  );
};

export default AppLayout;
