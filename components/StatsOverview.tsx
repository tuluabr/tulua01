
import React from 'react';
import { DNSHost } from '../types';

interface StatsOverviewProps {
  hosts: DNSHost[];
  thresholdDays: number;
}

const StatsOverview: React.FC<StatsOverviewProps> = ({ hosts, thresholdDays }) => {
  const thresholdMs = thresholdDays * 24 * 60 * 60 * 1000;
  const now = Date.now();
  
  const total = hosts.length;
  const expiringCount = hosts.filter(h => {
    const diff = h.expiresAt - now;
    return diff < thresholdMs && diff > 0;
  }).length;
  const expiredCount = hosts.filter(h => h.expiresAt < now).length;
  const activeCount = total - expiringCount - expiredCount;

  const stats = [
    { label: 'Tổng số Hostname', value: total, icon: 'fa-globe', bgColor: 'bg-primary-50', textColor: 'text-primary-600' },
    { label: 'Đang hoạt động', value: activeCount, icon: 'fa-check-circle', bgColor: 'bg-emerald-50', textColor: 'text-emerald-600' },
    { label: `Sắp hết hạn (${thresholdDays}d)`, value: expiringCount, icon: 'fa-clock', bgColor: 'bg-amber-50', textColor: 'text-amber-600' },
    { label: 'Đã quá hạn', value: expiredCount, icon: 'fa-exclamation-circle', bgColor: 'bg-rose-50', textColor: 'text-rose-600' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, idx) => (
        <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-5">
          <div className={`w-14 h-14 rounded-2xl ${stat.bgColor} ${stat.textColor} flex items-center justify-center text-2xl transition-colors`}>
            <i className={`fa-solid ${stat.icon}`}></i>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">{stat.label}</p>
            <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsOverview;
