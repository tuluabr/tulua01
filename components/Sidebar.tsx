
import React from 'react';
import { UserAccount } from '../types';

interface SidebarProps {
  user: UserAccount | null;
  onDisconnect: () => void;
  currentTheme: string;
  onThemeChange: (theme: string) => void;
  thresholdDays: number;
  onThresholdChange: (days: number) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  user, 
  onDisconnect, 
  currentTheme, 
  onThemeChange,
  thresholdDays,
  onThresholdChange
}) => {
  const menuItems = [
    { name: 'Bảng điều khiển', icon: 'fa-chart-pie', active: true },
    { name: 'Danh sách DNS', icon: 'fa-list-ul' },
    { name: 'Lịch sử gia hạn', icon: 'fa-history' },
    { name: 'Cấu hình', icon: 'fa-cog' },
    { name: 'Trợ giúp', icon: 'fa-question-circle' },
  ];

  const themeColors = [
    { name: 'indigo', hex: '#6366f1' },
    { name: 'blue', hex: '#3b82f6' },
    { name: 'emerald', hex: '#10b981' },
    { name: 'rose', hex: '#f43f5e' },
    { name: 'amber', hex: '#f59e0b' },
    { name: 'slate', hex: '#475569' },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-slate-200 h-screen sticky top-0 overflow-y-auto">
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary-100 transition-colors">
            <i className="fa-solid fa-bolt text-xl"></i>
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent transition-colors">
            No-IP Pro
          </span>
        </div>
      </div>

      <nav className="flex-1 px-4 py-2 space-y-1">
        {menuItems.map((item, idx) => (
          <button
            key={idx}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              item.active 
                ? 'bg-primary-50 text-primary-600 font-semibold' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
            }`}
          >
            <i className={`fa-solid ${item.icon} w-5 text-center`}></i>
            <span>{item.name}</span>
          </button>
        ))}

        <div className="mt-8 px-4 py-4 bg-slate-50 rounded-2xl space-y-4">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Thông báo hết hạn</p>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Ngưỡng báo</span>
                <span className="text-primary-600">{thresholdDays} ngày</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="90" 
                value={thresholdDays} 
                onChange={(e) => onThresholdChange(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
              />
              <p className="text-[9px] text-slate-400 leading-tight">
                Cảnh báo sẽ xuất hiện khi thời gian còn lại ít hơn {thresholdDays} ngày.
              </p>
            </div>
          </div>

          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Màu chủ đề</p>
            <div className="grid grid-cols-4 gap-2">
              {themeColors.map((t) => (
                <button
                  key={t.name}
                  onClick={() => onThemeChange(t.name)}
                  title={t.name}
                  className={`w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center ${
                    currentTheme === t.name ? 'border-slate-800 scale-110' : 'border-transparent hover:scale-105'
                  }`}
                  style={{ backgroundColor: t.hex }}
                >
                  {currentTheme === t.name && (
                    <i className="fa-solid fa-check text-[10px] text-white"></i>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {user && (
        <div className="p-4 border-t border-slate-100">
          <div className="bg-slate-50 rounded-xl p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-bold text-xs uppercase transition-colors">
                {user.email.charAt(0)}
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-xs font-semibold text-slate-800 truncate">{user.email}</p>
                <p className="text-[10px] text-green-500 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  Đã kết nối
                </p>
              </div>
            </div>
            <button 
              onClick={onDisconnect}
              className="w-full py-2 text-xs font-medium text-red-500 hover:bg-red-50 rounded-lg transition-colors border border-red-100"
            >
              Đăng xuất
            </button>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
