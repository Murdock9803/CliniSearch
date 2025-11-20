import { Home, Bot, ListChecks, BarChart3, Settings, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface LeftNavProps {
  activeScreen: 'home' | 'analytics';
  onNavigate: (screen: 'home' | 'analytics') => void;
}

export function LeftNav({ activeScreen, onNavigate }: LeftNavProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'agents', icon: Bot, label: 'Agents' },
    { id: 'tasks', icon: ListChecks, label: 'Tasks' },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <>
      {/* Mobile Menu Toggle */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="fixed top-4 left-4 z-50 w-10 h-10 rounded-lg glass-strong lg:hidden flex items-center justify-center"
      >
        {isMobileMenuOpen ? (
          <X className="w-5 h-5 text-white" />
        ) : (
          <Menu className="w-5 h-5 text-white" />
        )}
      </button>

      {/* Overlay for mobile */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Navigation */}
      <div
        className={`w-20 glass-strong h-screen fixed left-0 top-0 flex flex-col items-center py-6 gap-2 z-40 transition-transform duration-300 ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = 
            (item.id === 'home' && activeScreen === 'home') || 
            (item.id === 'analytics' && activeScreen === 'analytics');
          
          return (
            <button
              key={item.id}
              onClick={() => {
                if (item.id === 'home' || item.id === 'analytics') {
                  onNavigate(item.id);
                  setIsMobileMenuOpen(false);
                }
              }}
              className={`w-14 h-14 rounded-xl flex flex-col items-center justify-center gap-1 transition-all duration-200 ${
                isActive 
                  ? 'bg-[#151515] bg-opacity-10' 
                  : 'hover:bg-[#151515] hover:bg-opacity-5 hover:scale-105'
              }`}
            >
              <Icon 
                className={`w-5 h-5 transition-colors ${isActive ? 'text-[#00E5C1]' : 'text-[#B8C5D3]'}`} 
              />
              <span className={`text-[10px] transition-colors ${isActive ? 'text-[#00E5C1]' : 'text-[#B8C5D3]'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}