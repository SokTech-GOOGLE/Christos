
import React from 'react';
import { 
  BookOpen, 
  Gift, 
  Heart, 
  Image as ImageIcon, 
  MessageCircle, 
  History, 
  Sun, 
  Music, 
  User, 
  Flame,
  Star,
  Zap
} from 'lucide-react';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
  isChristmas?: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, onClick, isChristmas }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
      active 
        ? 'bg-purple-700 text-white shadow-lg' 
        : 'text-gray-600 hover:bg-purple-50 hover:text-purple-700'
    } ${isChristmas ? 'border-r-4 border-red-500' : ''}`}
  >
    <span className={`${active ? 'text-white' : 'text-purple-500 group-hover:text-purple-700'}`}>
      {icon}
    </span>
    <span className="font-medium">{label}</span>
    {isChristmas && <Star size={14} className="ml-auto text-yellow-500 animate-pulse" />}
  </button>
);

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: any) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeTab, setActiveTab }) => {
  const items = [
    { id: 'daily-manna', label: 'Daily Manna', icon: <Sun size={20} /> },
    { id: 'jesus-teachings', label: "Jesus's Teachings", icon: <Zap size={20} /> },
    { id: 'christmas-story', label: 'Nativity Treasury', icon: <Gift size={20} />, isChristmas: true },
    { id: 'search', label: 'Scripture Search', icon: <BookOpen size={20} /> },
    { id: 'carol-theology', label: 'Carol Meanings', icon: <Music size={20} />, isChristmas: true },
    { id: 'prayer-gen', label: 'Grace & Prayer', icon: <Heart size={20} /> },
    { id: 'verse-visualizer', label: 'Verse Visualizer', icon: <ImageIcon size={20} /> },
    { id: 'theological-chat', label: 'Christos Guide', icon: <MessageCircle size={20} /> },
    { id: 'prophecy-tracker', label: 'Prophecy Map', icon: <History size={20} /> },
    { id: 'biblical-profiles', label: 'Holy Saints', icon: <User size={20} /> },
    { id: 'parable-explainer', label: 'Parable Wisdom', icon: <Flame size={20} /> },
  ];

  return (
    <nav className="w-64 bg-white border-r border-gray-100 flex flex-col h-screen fixed left-0 top-0 overflow-y-auto z-10 shadow-sm">
      <div className="p-6">
        <div className="flex items-center space-x-2 mb-8">
          <div className="w-10 h-10 bg-gradient-to-tr from-purple-700 to-red-500 rounded-lg flex items-center justify-center shadow-md">
            <span className="text-white font-serif font-bold text-xl">C</span>
          </div>
          <h1 className="text-xl font-bold text-gray-800 font-serif tracking-tight">Christos</h1>
        </div>
        
        <div className="space-y-1">
          {items.map((item) => (
            <NavItem
              key={item.id}
              icon={item.icon}
              label={item.label}
              active={activeTab === item.id}
              onClick={() => setActiveTab(item.id)}
              isChristmas={item.isChristmas}
            />
          ))}
        </div>
      </div>
      
      <div className="mt-auto p-6 bg-purple-50 m-4 rounded-2xl border border-purple-100">
        <p className="text-xs text-purple-600 font-bold uppercase tracking-widest mb-2">Morning Verse</p>
        <p className="text-sm text-gray-700 italic font-serif leading-relaxed">"For God so loved the world..."</p>
        <p className="text-[10px] text-gray-400 mt-2 font-bold tracking-tighter">KING JAMES BIBLE</p>
      </div>
    </nav>
  );
};
