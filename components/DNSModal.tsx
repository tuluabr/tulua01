
import React, { useState, useEffect } from 'react';
import { DNSHost } from '../types';

interface DNSModalProps {
  dns?: DNSHost;
  onClose: () => void;
  onSave: (dnsData: Partial<DNSHost>) => void;
}

const DNSModal: React.FC<DNSModalProps> = ({ dns, onClose, onSave }) => {
  const [hostname, setHostname] = useState(dns?.hostname || '');
  const [targetIp, setTargetIp] = useState(dns?.targetIp || '');
  const [notes, setNotes] = useState(dns?.notes || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (hostname && targetIp) {
      onSave({ hostname, targetIp, notes });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <div className="w-12 h-12 bg-primary-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary-100">
              <i className={`fa-solid ${dns ? 'fa-pen-to-square' : 'fa-plus'} text-2xl`}></i>
            </div>
            <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-400">
              <i className="fa-solid fa-times"></i>
            </button>
          </div>

          <h2 className="text-2xl font-bold text-slate-800 mb-2">
            {dns ? 'Chỉnh sửa Hostname' : 'Thêm Hostname mới'}
          </h2>
          <p className="text-slate-500 mb-8">
            {dns ? 'Cập nhật thông tin cấu hình cho DNS hiện tại.' : 'Tạo một điểm truy cập DNS động mới.'}
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Hostname</label>
                <div className="relative">
                  <i className="fa-solid fa-globe absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
                  <input 
                    required
                    type="text" 
                    value={hostname}
                    onChange={(e) => setHostname(e.target.value)}
                    placeholder="my-server.ddns.net"
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Địa chỉ IP Target</label>
                <div className="relative">
                  <i className="fa-solid fa-network-wired absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
                  <input 
                    required
                    type="text" 
                    value={targetIp}
                    onChange={(e) => setTargetIp(e.target.value)}
                    placeholder="123.45.67.89"
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Ghi chú (Tùy chọn)</label>
                <textarea 
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ví dụ: Server dự án A, Camera nhà riêng..."
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all resize-none h-24"
                />
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button 
                type="button"
                onClick={onClose}
                className="flex-1 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold transition-all"
              >
                Hủy bỏ
              </button>
              <button 
                type="submit"
                className="flex-[2] py-3.5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-bold shadow-lg shadow-primary-100 transition-all flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-check"></i>
                <span>{dns ? 'Cập nhật' : 'Lưu Hostname'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DNSModal;
