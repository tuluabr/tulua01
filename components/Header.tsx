
import React from 'react';
import { UserAccount } from '../types';

interface HeaderProps {
  user: UserAccount | null;
  onOpenLogin: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onOpenLogin }) => {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 md:px-10 py-4 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-4 lg:hidden">
         <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white transition-colors">
            <i className="fa-solid fa-bolt"></i>
         </div>
      </div>

      <div className="flex-1 max-w-xl hidden md:block">
        <div className="relative group">
          <i className="fa-solid fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors"></i>
          <input 
            type="text" 
            placeholder="Tìm kiếm DNS..." 
            className="w-full pl-11 pr-4 py-2 bg-slate-100 border-none rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:bg-white transition-all outline-none text-slate-700"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-100 text-slate-500 transition-colors">
          <i className="fa-solid fa-bell"></i>
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 border-2 border-white rounded-full"></span>
        </button>
        
        {!user ? (
          <button 
            onClick={onOpenLogin}
            className="flex items-center gap-2 px-5 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-medium transition-all shadow-lg shadow-primary-100 active:scale-95"
          >
            <i className="fa-solid fa-link"></i>
            <span>Kết nối tài khoản</span>
          </button>
        ) : (
          <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-slate-800">No-IP User</p>
              <p className="text-xs text-slate-500">{user.email}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-slate-200 animate-pulse"></div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
