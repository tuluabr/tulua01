
import React, { useState, useEffect, useMemo } from 'react';
import { DNSHost } from '../types';

interface DNSListProps {
  hosts: DNSHost[];
  onRefresh: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (host: DNSHost) => void;
  onUpdateNotes: (id: string, notes: string) => void;
  isConnected: boolean;
  thresholdDays: number;
}

const CountdownTimer: React.FC<{ expiresAt: number, thresholdDays: number }> = ({ expiresAt, thresholdDays }) => {
  const [timeLeft, setTimeLeft] = useState(expiresAt - Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(expiresAt - Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, [expiresAt]);

  if (timeLeft <= 0) return <span className="text-rose-500 font-bold uppercase text-xs">Đã hết hạn</span>;

  const days = Math.floor(timeLeft / (24 * 60 * 60 * 1000));
  const hours = Math.floor((timeLeft % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
  const minutes = Math.floor((timeLeft % (60 * 60 * 1000)) / (60 * 1000));
  const seconds = Math.floor((timeLeft % (60 * 1000)) / 1000);

  const isLow = days < thresholdDays;

  return (
    <div className={`flex items-center gap-1 font-mono text-sm ${isLow ? 'text-red-600 font-bold' : 'text-slate-600'}`}>
      <span className={`${isLow ? 'bg-red-50' : 'bg-slate-100'} px-1.5 py-0.5 rounded transition-colors`}>{days}d</span>
      <span className={isLow ? 'text-red-300' : 'text-slate-400'}>:</span>
      <span className={`${isLow ? 'bg-red-50' : 'bg-slate-100'} px-1.5 py-0.5 rounded transition-colors`}>{hours}h</span>
      <span className={isLow ? 'text-red-300' : 'text-slate-400'}>:</span>
      <span className={`${isLow ? 'bg-red-50' : 'bg-slate-100'} px-1.5 py-0.5 rounded transition-colors`}>{minutes}m</span>
      <span className={isLow ? 'text-red-300' : 'text-slate-400'}>:</span>
      <span className={`${isLow ? 'bg-red-50' : 'bg-slate-100'} px-1.5 py-0.5 rounded transition-colors`}>{seconds}s</span>
    </div>
  );
};

type TabType = 'all' | 'expiring' | 'expired';

const DNSList: React.FC<DNSListProps> = ({ hosts, onRefresh, onDelete, onEdit, onUpdateNotes, isConnected, thresholdDays }) => {
  const [refreshingId, setRefreshingId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>('all');

  const handleRefreshClick = (id: string) => {
    setRefreshingId(id);
    setTimeout(() => {
      onRefresh(id);
      setRefreshingId(null);
    }, 1000);
  };

  const thresholdMs = thresholdDays * 24 * 60 * 60 * 1000;
  const now = Date.now();

  const filteredHosts = useMemo(() => {
    switch (activeTab) {
      case 'expiring':
        return hosts.filter(h => {
          const diff = h.expiresAt - now;
          return diff < thresholdMs && diff > 0;
        });
      case 'expired':
        return hosts.filter(h => h.expiresAt <= now);
      default:
        return hosts;
    }
  }, [hosts, activeTab, thresholdMs, now]);

  const stats = useMemo(() => ({
    all: hosts.length,
    expiring: hosts.filter(h => {
      const diff = h.expiresAt - now;
      return diff < thresholdMs && diff > 0;
    }).length,
    expired: hosts.filter(h => h.expiresAt <= now).length,
  }), [hosts, thresholdMs, now]);

  if (hosts.length === 0) {
    return (
      <div className="p-20 text-center">
        <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
          <i className="fa-solid fa-folder-open text-3xl"></i>
        </div>
        <p className="text-slate-500 font-medium">Chưa có Hostname nào được tạo.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-8 px-6 border-b border-slate-100">
        {[
          { id: 'all', label: 'Tất cả DNS', count: stats.all },
          { id: 'expiring', label: 'Sắp hết hạn', count: stats.expiring, color: 'text-amber-500' },
          { id: 'expired', label: 'Đã hết hạn', count: stats.expired, color: 'text-rose-500' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as TabType)}
            className={`py-4 text-sm font-semibold transition-all relative flex items-center gap-2 ${
              activeTab === tab.id 
                ? 'text-primary-600' 
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            {tab.label}
            {tab.count > 0 && (
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full bg-slate-100 ${tab.color || 'text-slate-500'}`}>
                {tab.count}
              </span>
            )}
            {activeTab === tab.id && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600 rounded-full"></div>
            )}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50/50 text-slate-500 text-xs font-bold uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4">Hostname</th>
              <th className="px-6 py-4">Địa chỉ IP Target</th>
              <th className="px-6 py-4">Ghi chú</th>
              <th className="px-6 py-4">Thời gian còn lại</th>
              <th className="px-6 py-4">Trạng thái</th>
              <th className="px-6 py-4 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredHosts.length > 0 ? (
              filteredHosts.map((host) => {
                const timeDiff = host.expiresAt - now;
                const isNearExpiry = timeDiff < thresholdMs && timeDiff > 0;
                const isExpired = timeDiff <= 0;

                return (
                  <tr key={host.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary-50 text-primary-500 flex items-center justify-center transition-colors">
                          <i className="fa-solid fa-link"></i>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-800">{host.hostname}</p>
                          <p className="text-[10px] text-slate-400">Tạo: {new Date(host.createdAt).toLocaleDateString('vi-VN')}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-slate-600 font-mono bg-slate-100 px-2 py-1 rounded">
                        {host.targetIp}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <input 
                        type="text"
                        defaultValue={host.notes || ''}
                        onBlur={(e) => onUpdateNotes(host.id, e.target.value)}
                        placeholder="Ghi chú..."
                        className="w-full bg-transparent border-b border-transparent hover:border-primary-200 focus:border-primary-500 focus:bg-white px-2 py-1 text-sm outline-none transition-all rounded"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <CountdownTimer expiresAt={host.expiresAt} thresholdDays={thresholdDays} />
                    </td>
                    <td className="px-6 py-4">
                      {isExpired ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-100 text-rose-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                          Hết hạn
                        </span>
                      ) : isNearExpiry ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                          Sắp hết hạn
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                          Ổn định
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => onEdit(host)}
                          className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all"
                          title="Chỉnh sửa"
                        >
                          <i className="fa-solid fa-pen-to-square"></i>
                        </button>
                        <button 
                          onClick={() => onDelete(host.id)}
                          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                          title="Xóa"
                        >
                          <i className="fa-solid fa-trash-can"></i>
                        </button>
                        <button 
                          disabled={!isConnected || refreshingId === host.id}
                          onClick={() => handleRefreshClick(host.id)}
                          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                            !isConnected 
                              ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                              : refreshingId === host.id
                                ? 'bg-primary-50 text-primary-400'
                                : 'bg-primary-600 hover:bg-primary-700 text-white shadow-sm'
                          }`}
                        >
                          <i className={`fa-solid fa-arrows-rotate ${refreshingId === host.id ? 'animate-spin' : ''}`}></i>
                          <span>Làm mới</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={6} className="px-6 py-20 text-center text-slate-400 text-sm">
                  Không có bản ghi nào trong mục này.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {!isConnected && (
        <div className="bg-slate-50 py-4 px-6 text-center border-t border-slate-100">
          <p className="text-sm text-slate-500">
            <i className="fa-solid fa-circle-info mr-2 text-primary-500 transition-colors"></i>
            Bạn cần <strong>Kết nối tài khoản</strong> để thực hiện thao tác làm mới DNS.
          </p>
        </div>
      )}
    </div>
  );
};

export default DNSList;
