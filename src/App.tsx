import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { BottomNav, ActiveTab } from './components/BottomNav';
import { ChecklistView } from './components/ChecklistView';
import { ItineraryView } from './components/ItineraryView';
import { ExpensesView } from './components/ExpensesView';
import { ChevronUp } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('itinerary');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 250) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#3D352E] font-sans selection:bg-[#FF7E29]/20 selection:text-[#FF7E29]">
      {/* Top sticky header */}
      <Header />

      {/* Main Content Area */}
      <main className="px-4 pt-3 pb-24">
        {activeTab === 'checklist' && <ChecklistView />}
        {activeTab === 'itinerary' && <ItineraryView />}
        {activeTab === 'expenses' && <ExpensesView />}
      </main>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          aria-label="一鍵置頂"
          className="fixed bottom-20 right-4 z-40 bg-[#FF7E29] hover:bg-[#E56A15] text-white p-3 rounded-full shadow-lg shadow-[#FF7E29]/30 transition-all duration-300 active:scale-90 flex items-center justify-center animate-in fade-in slide-in-from-bottom-3"
        >
          <ChevronUp className="w-5 h-5 stroke-[2.5]" />
        </button>
      )}

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
