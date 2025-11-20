import { useState } from 'react';
import { TopNav } from './components/TopNav';
import { LeftNav } from './components/LeftNav';
import { HomeWorkspace } from './components/HomeWorkspace';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<'home' | 'analytics'>('home');

  return (
    <div className="min-h-screen bg-[#0F1C2E]">
      <TopNav />
      <LeftNav activeScreen={activeScreen} onNavigate={setActiveScreen} />
      
      {activeScreen === 'home' ? <HomeWorkspace /> : <AnalyticsDashboard />}
    </div>
  );
}
