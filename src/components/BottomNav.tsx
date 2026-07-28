import React from 'react';
import { ClipboardCheck, CalendarRange, Calculator } from 'lucide-react';

export type ActiveTab = 'checklist' | 'itinerary' | 'expenses';

interface BottomNavProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    {
      id: 'checklist' as ActiveTab,
      label: '行前準備',
      icon: ClipboardCheck,
    },
    {
      id: 'itinerary' as ActiveTab,
      label: '行程日誌',
      icon: CalendarRange,
    },
    {
      id: 'expenses' as ActiveTab,
      label: '多人記帳',
      icon: Calculator,
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-lg border-t border-[#E8E2D5] px-4 py-2 pb-safe">
      <div className="max-w-md mx-auto flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center py-1 px-4 rounded-2xl transition-all duration-200 active:scale-95 ${
                isActive
                  ? 'text-[#FF7E29] bg-[#FF7E29]/10 font-bold'
                  : 'text-[#8A7E72] hover:text-[#3D352E] font-medium'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 transition-transform ${isActive ? 'scale-110 text-[#FF7E29]' : ''}`} />
                {isActive && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#FF7E29] rounded-full animate-ping" />
                )}
              </div>
              <span className="text-[11px] mt-1 tracking-tight">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
