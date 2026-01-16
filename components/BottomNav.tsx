
import React from 'react';
import { Page } from '../types';
import { Icons } from '../constants';

interface NavProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const BottomNav: React.FC<NavProps> = ({ currentPage, onNavigate }) => {
  const tabs = [
    { id: Page.Boards, label: 'Cartelas', icon: Icons.Board },
    { id: Page.Bingo, label: 'Bingo', icon: Icons.Bingo },
    { id: Page.Rewards, label: 'Presentes', icon: Icons.Gift },
    { id: Page.History, label: 'Histórico', icon: Icons.History },
    { id: Page.Settings, label: 'Ajustes', icon: Icons.Settings },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-purple-100 flex justify-around items-center px-2 py-1 safe-area-pb z-50">
      {tabs.map((tab) => {
        const isActive = currentPage === tab.id;
        const Icon = tab.icon;
        return (
          <button
            key={tab.id}
            onClick={() => onNavigate(tab.id)}
            className={`flex flex-col items-center flex-1 py-1 space-y-1 transition-colors ${
              isActive ? 'text-purple-600' : 'text-purple-400'
            }`}
          >
            <Icon />
            <span className="text-[10px] font-medium">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNav;
