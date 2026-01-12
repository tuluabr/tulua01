
import React, { useState, useEffect } from 'react';
import { DNSHost, UserAccount } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import LoginModal from './components/LoginModal';
import DNSList from './components/DNSList';
import StatsOverview from './components/StatsOverview';
import DNSModal from './components/DNSModal';

const THEMES = {
  indigo: { 50: '#f5f3ff', 100: '#ede9fe', 200: '#ddd6fe', 500: '#8b5cf6', 600: '#7c3aed', 700: '#6d28d9' },
  blue: { 50: '#eff6ff', 100: '#dbeafe', 200: '#bfdbfe', 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8' },
  emerald: { 50: '#ecfdf5', 100: '#d1fae5', 200: '#a7f3d0', 500: '#10b981', 600: '#059669', 700: '#047857' },
  rose: { 50: '#fff1f2', 100: '#ffe4e6', 200: '#fecdd3', 500: '#f43f5e', 600: '#e11d48', 700: '#be123c' },
  amber: { 50: '#fffbeb', 100: '#fef3c7', 200: '#fde68a', 500: '#f59e0b', 600: '#d97706', 700: '#b45309' },
  violet: { 50: '#f5f3ff', 100: '#ede9fe', 200: '#ddd6fe', 500: '#8b5cf6', 600: '#7c3aed', 700: '#6d28d9' },
  slate: { 50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 500: '#64748b', 600: '#475569', 700: '#334155' }
};

const App: React.FC = () => {
  const [user, setUser] = useState<UserAccount | null>(null);
  const [hosts, setHosts] = useState<DNSHost[]>([]);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isDNSModalOpen, setIsDNSModalOpen] = useState(false);
  const [editingDNS, setEditingDNS] = useState<DNSHost | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [themeName, setThemeName] = useState<keyof typeof THEMES>('indigo');
  const [thresholdDays, setThresholdDays] = useState(30);

  useEffect(() => {
    const theme = THEMES[themeName];
    const root = document.documentElement;
    Object.entries(theme).forEach(([key, value]) => {
      root.style.setProperty(`--primary-${key}`, value as string);
    });
  }, [themeName]);

  const loadMockData = () => {
    const now = Date.now();
    const yearInMs = 365 * 24 * 60 * 60 * 1000;
    const thirtyDaysInMs = 30 * 24 * 60 * 60 * 1000;

    const mockHosts: DNSHost[] = [
      {
        id: '1',
        hostname: 'home-server.ddns.net',
        targetIp: '123.45.67.89',
        createdAt: now - (yearInMs - thirtyDaysInMs * 2),
        expiresAt: now + (thirtyDaysInMs * 2),
        lastRefreshed: now - (yearInMs - thirtyDaysInMs * 2),
        notes: 'Server nhà riêng'
      },
      {
        id: '2',
        hostname: 'myweb.hopto.org',
        targetIp: '98.76.54.32',
        createdAt: now - (yearInMs - 5000),
        expiresAt: now + 5000,
        lastRefreshed: now - (yearInMs - 5000),
        notes: 'Blog cá nhân'
      },
      {
        id: '3',
        hostname: 'dev-box.zapto.org',
        targetIp: '10.0.0.15',
        createdAt: now - (yearInMs / 2),
        expiresAt: now + (yearInMs / 2),
        lastRefreshed: now - (yearInMs / 2),
        notes: 'Môi trường test'
      }
    ];
    setHosts(mockHosts);
  };

  useEffect(() => {
    loadMockData();
  }, []);

  const handleConnect = (email: string) => {
    setLoading(true);
    setTimeout(() => {
      setUser({ email, status: 'connected' });
      setLoading(false);
      setIsLoginModalOpen(false);
    }, 1500);
  };

  const handleDisconnect = () => {
    setUser(null);
  };

  const handleRefreshDNS = (id: string) => {
    const yearInMs = 365 * 24 * 60 * 60 * 1000;
    setHosts(prev => prev.map(h => {
      if (h.id === id) {
        return {
          ...h,
          lastRefreshed: Date.now(),
          expiresAt: Date.now() + yearInMs
        };
      }
      return h;
    }));
  };

  const handleDeleteDNS = (id: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa Hostname này không?')) {
      setHosts(prev => prev.filter(h => h.id !== id));
    }
  };

  const handleSaveDNS = (dnsData: Partial<DNSHost>) => {
    const yearInMs = 365 * 24 * 60 * 60 * 1000;
    if (editingDNS) {
      setHosts(prev => prev.map(h => h.id === editingDNS.id ? { ...h, ...dnsData } : h));
    } else {
      const newDNS: DNSHost = {
        id: Math.random().toString(36).substr(2, 9),
        hostname: dnsData.hostname || '',
        targetIp: dnsData.targetIp || '',
        notes: dnsData.notes || '',
        createdAt: Date.now(),
        lastRefreshed: Date.now(),
        expiresAt: Date.now() + yearInMs,
      };
      setHosts(prev => [newDNS, ...prev]);
    }
    setIsDNSModalOpen(false);
    setEditingDNS(undefined);
  };

  const handleEditDNS = (host: DNSHost) => {
    setEditingDNS(host);
    setIsDNSModalOpen(true);
  };

  const handleUpdateNotes = (id: string, notes: string) => {
    setHosts(prev => prev.map(h => h.id === id ? { ...h, notes } : h));
  };

  const thresholdMs = thresholdDays * 24 * 60 * 60 * 1000;
  const expiringCount = hosts.filter(h => {
    return h.expiresAt - Date.now() < thresholdMs && h.expiresAt - Date.now() > 0;
  }).length;

  return (
    <div className="flex min-h-screen bg-slate-50 relative overflow-hidden">
      {/* Subtle Background Watermark */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden flex items-center justify-center select-none opacity-[0.03]">
        <span className="text-[20vw] font-black whitespace-nowrap -rotate-12 transform">
          Huỳnh kim Tú
        </span>
      </div>

      <Sidebar 
        user={user} 
        onDisconnect={handleDisconnect} 
        currentTheme={themeName} 
        onThemeChange={(t) => setThemeName(t as any)}
        thresholdDays={thresholdDays}
        onThresholdChange={setThresholdDays}
      />
      
      <main className="flex-1 flex flex-col transition-all duration-300 relative z-10">
        <Header 
          user={user} 
          onOpenLogin={() => setIsLoginModalOpen(true)} 
        />
        
        <div className="p-6 md:p-10 max-w-7xl mx-auto w-full space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-800">Quản lý DNS của tôi</h1>
              <p className="text-slate-500 mt-1">Theo dõi và gia hạn các tên miền động của bạn một cách dễ dàng.</p>
            </div>
            <div className="flex items-center gap-3">
              {expiringCount > 0 && (
                <div className="bg-amber-50 border border-amber-200 px-4 py-3 rounded-xl flex items-center gap-3 animate-pulse hidden xl:flex">
                  <i className="fa-solid fa-triangle-exclamation text-amber-500 text-xl"></i>
                  <span className="text-amber-800 font-medium">
                    {expiringCount} DNS sắp hết hạn!
                  </span>
                </div>
              )}
              <button 
                onClick={() => { setEditingDNS(undefined); setIsDNSModalOpen(true); }}
                className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-bold shadow-lg shadow-primary-200 flex items-center gap-2 transition-all active:scale-95"
              >
                <i className="fa-solid fa-plus"></i>
                <span>Thêm Hostname</span>
              </button>
            </div>
          </div>

          <StatsOverview hosts={hosts} thresholdDays={thresholdDays} />
          
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden relative">
            <DNSList 
              hosts={hosts} 
              onRefresh={handleRefreshDNS} 
              onDelete={handleDeleteDNS}
              onEdit={handleEditDNS}
              onUpdateNotes={handleUpdateNotes}
              isConnected={!!user} 
              thresholdDays={thresholdDays}
            />
          </div>
        </div>
      </main>

      {/* Floating Corner Watermark */}
      <div className="fixed bottom-4 right-6 pointer-events-none select-none z-[60] opacity-20 hover:opacity-40 transition-opacity">
        <p className="text-xs font-semibold text-slate-400 italic">
          Designed by <span className="text-slate-600 font-bold not-italic">Huỳnh kim Tú</span>
        </p>
      </div>

      {isLoginModalOpen && (
        <LoginModal 
          onClose={() => setIsLoginModalOpen(false)} 
          onConnect={handleConnect} 
          loading={loading}
        />
      )}

      {isDNSModalOpen && (
        <DNSModal 
          dns={editingDNS}
          onClose={() => { setIsDNSModalOpen(false); setEditingDNS(undefined); }}
          onSave={handleSaveDNS}
        />
      )}
    </div>
  );
};

export default App;
