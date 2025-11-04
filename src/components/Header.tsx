
import React from 'react';
import {
  ChevronDownIcon,
  HesperLogoIcon,
  AgentIcon,
  CodeIcon,
  AnalyticsIcon,
  MemoryIcon,
  AccessIcon,
  MonetizationIcon,
  ShareIcon,
  UserAvatarIcon,
  ToolsIcon,
} from './icons';
import { ActiveTab, AppView } from '../App';

type HeaderProps = {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  currentView: AppView;
  setView: (view: AppView) => void;
};

const NavItem: React.FC<{
  icon: React.ElementType;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon: Icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-colors ${
      isActive ? 'bg-zinc-700 text-white' : 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200'
    }`}
  >
    <Icon className="h-4 w-4" />
    <span>{label}</span>
  </button>
);

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, currentView, setView }) => {
  const navItems: { id: ActiveTab; icon: React.ElementType; label: string }[] = [
    { id: 'agent', icon: AgentIcon, label: 'Agent' },
    { id: 'code', icon: CodeIcon, label: 'Code' },
    { id: 'analytics', icon: AnalyticsIcon, label: 'Analytics' },
    { id: 'memory', icon: MemoryIcon, label: 'Memory' },
    { id: 'access', icon: AccessIcon, label: 'Access' },
    { id: 'monetization', icon: MonetizationIcon, label: 'Monetization' },
  ];

  return (
    <header className="flex items-center justify-between h-14 px-4 border-b border-zinc-800 flex-shrink-0 bg-[#161616]">
      {/* Left Section */}
      <div className="flex items-center gap-4 text-sm w-1/4">
        <div className="flex items-center gap-2">
          <HesperLogoIcon className="h-5 w-5" />
          <span className="font-bold text-white">Hesper</span>
          <ChevronDownIcon className="h-4 w-4 text-zinc-400" />
        </div>
        <button
            onClick={() => setView(currentView === 'builder' ? 'tools' : 'builder')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-colors ${
                currentView === 'tools' ? 'bg-zinc-700 text-white' : 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200'
            }`}
            title={currentView === 'builder' ? 'Go to Tools' : 'Go to Builder'}
            >
            <ToolsIcon className="h-4 w-4" />
            <span>Tools</span>
        </button>
      </div>

      {/* Center Navigation */}
      <div className="flex-1 flex justify-center">
         {currentView === 'builder' && (
            <div className="flex items-center bg-zinc-900 border border-zinc-700 rounded-lg p-1 space-x-1">
            {navItems.map((item) => (
                <NavItem
                key={item.id}
                icon={item.icon}
                label={item.label}
                isActive={activeTab === item.id}
                onClick={() => setActiveTab(item.id)}
                />
            ))}
            </div>
         )}
      </div>
      
      {/* Right Section */}
      <div className="w-1/4 flex items-center justify-end gap-2">
        <button className="flex items-center gap-2 px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded-md text-sm text-zinc-200 transition-colors">
            <ShareIcon className="h-4 w-4" />
            <span>Share</span>
        </button>
        <button className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 rounded-md text-sm text-white font-medium transition-colors">
            Publish
        </button>
         <button className="p-2 bg-zinc-900 border border-zinc-700 rounded-md hover:bg-zinc-800">
            <UserAvatarIcon className="h-5 w-5 text-zinc-400" />
        </button>
      </div>
    </header>
  );
};

export default Header;
