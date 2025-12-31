
import React from 'react';
import { Bell, Search, UserCircle } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

interface HeaderProps {
  activeTab: string;
  userRole: string;
}

const Header: React.FC<HeaderProps> = ({ activeTab, userRole }) => {
  const currentLabel = NAV_ITEMS.find(i => i.id === activeTab)?.label || 'الرئيسية';

  return (
    <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-bold text-slate-800">{currentLabel}</h2>
        <div className="hidden md:flex bg-slate-100 rounded-full px-4 py-2 w-64 items-center gap-2">
          <Search size={18} className="text-slate-400" />
          <input 
            type="text" 
            placeholder="بحث سريع..." 
            className="bg-transparent border-none outline-none text-sm w-full"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
          <Bell size={22} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
        </button>
        
        <div className="flex items-center gap-3 pl-2 border-r border-slate-200">
          <div className="text-left md:text-right">
            <p className="text-sm font-bold text-slate-800">خالد العبدالله</p>
            <p className="text-xs text-emerald-600 font-medium">{userRole}</p>
          </div>
          <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center overflow-hidden">
             <img src="https://picsum.photos/seed/user/100/100" alt="Avatar" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
