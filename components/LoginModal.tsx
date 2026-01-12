
import React, { useState } from 'react';

interface LoginModalProps {
  onClose: () => void;
  onConnect: (email: string) => void;
  loading: boolean;
}

const LoginModal: React.FC<LoginModalProps> = ({ onClose, onConnect, loading }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      onConnect(email);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <div className="w-12 h-12 bg-primary-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary-100 transition-colors">
              <i className="fa-solid fa-shield-halved text-2xl"></i>
            </div>
            <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-400">
              <i className="fa-solid fa-times"></i>
            </button>
          </div>

          <h2 className="text-2xl font-bold text-slate-800 mb-2">Kết nối No-IP</h2>
          <p className="text-slate-500 mb-8">Nhập thông tin tài khoản No-IP.com của bạn để đồng bộ danh sách DNS.</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email tài khoản</label>
              <input 
                required
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Mật khẩu</label>
              <input 
                required
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 outline-none transition-all"
              />
            </div>

            <div className="flex items-center gap-2 py-2">
              <input type="checkbox" id="remember" className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500 transition-colors" />
              <label htmlFor="remember" className="text-sm text-slate-500">Ghi nhớ phiên đăng nhập này</label>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-semibold shadow-lg shadow-primary-100 transition-all flex items-center justify-center gap-3 disabled:opacity-70"
            >
              {loading ? (
                <>
                  <i className="fa-solid fa-circle-notch animate-spin"></i>
                  <span>Đang xác thực...</span>
                </>
              ) : (
                <>
                  <i className="fa-solid fa-plug-circle-check"></i>
                  <span>Kết nối ngay</span>
                </>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-xs text-slate-400">
            Dữ liệu được bảo mật và mã hóa. Chúng tôi không lưu trữ mật khẩu của bạn.
            <br />
            <a href="#" className="text-primary-500 hover:underline mt-1 inline-block transition-colors">Chính sách bảo mật</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
