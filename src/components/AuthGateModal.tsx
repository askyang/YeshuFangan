import React, { useEffect, useState } from 'react';
import { Eye, EyeOff, Loader2, Lock, ShieldCheck, User, X } from 'lucide-react';
import { useAuth, type AuthUser } from '../context/AuthContext';

interface AuthGateModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: (user: AuthUser) => void;
  purpose?: 'download' | 'login';
}

export const AuthGateModal: React.FC<AuthGateModalProps> = ({
  open,
  onClose,
  onSuccess,
  purpose = 'download',
}) => {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setPassword('');
      setErrorMsg(null);
      setShowPassword(false);
    }
  }, [open]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    const trimmedUser = username.trim();
    if (!trimmedUser || !password) {
      setErrorMsg('请输入用户名（手机号）和密码。');
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);
    try {
      const authedUser = await login(trimmedUser, password);
      onSuccess(authedUser);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : '登录验证失败，请检查用户名与密码。');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1B2246]/55 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="下载授权登录"
    >
      <div className="bg-white rounded-xl border border-[#DCE4F5] shadow-2xl w-full max-w-[430px] overflow-hidden">
        {/* Top Digitwin Gradient Accent */}
        <div className="h-1 w-full bg-digitwin-gradient" />

        {/* Header */}
        <div className="px-6 py-4 bg-[#F7F9FE] border-b border-[#E2E8F6] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#3559E0] text-white flex items-center justify-center shrink-0 shadow-2xs">
              <ShieldCheck className="w-4.5 h-4.5" />
            </div>
            <div>
              <h3 className="text-[15px] font-bold text-[#262E5C]">
                {purpose === 'download' ? '授权登录 · 验证下载权限' : '账号登录'}
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                仅超级管理员开通账号的用户可导出 PPT / PDF 文档
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={submitting ? undefined : onClose}
            disabled={submitting}
            className="p-1.5 rounded text-slate-400 hover:text-[#262E5C] hover:bg-white disabled:opacity-40 cursor-pointer"
            aria-label="关闭登录窗口"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="auth-username" className="block text-xs font-semibold text-[#262E5C]">
              用户名（手机号）
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="auth-username"
                type="text"
                autoComplete="username"
                autoFocus
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="请输入已开通的手机号或用户名"
                className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-[#D4E0FA] bg-white text-[#22284E] placeholder:text-slate-400 focus:outline-none focus:border-[#3559E0] focus:ring-2 focus:ring-[#3559E0]/15"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="auth-password" className="block text-xs font-semibold text-[#262E5C]">
              登录密码
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="auth-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="请输入登录密码"
                className="w-full pl-9 pr-10 py-2 text-sm rounded-lg border border-[#D4E0FA] bg-white text-[#22284E] placeholder:text-slate-400 focus:outline-none focus:border-[#3559E0] focus:ring-2 focus:ring-[#3559E0]/15"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-[#262E5C] cursor-pointer"
                aria-label={showPassword ? '隐藏密码' : '显示密码'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {errorMsg && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700 leading-relaxed">
              {errorMsg}
            </div>
          )}

          <div className="rounded-lg bg-[#F7F9FE] border border-[#E2E8F6] px-3 py-2 text-[11px] text-slate-600 leading-relaxed">
            未开通账号暂不支持下载。如需开通下载权限，请联系超级管理员（周正杨）在后台新增授权账号。
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="px-4 py-2 rounded-lg border border-[#D8E2F8] bg-white hover:bg-[#F7F9FE] text-xs font-semibold text-slate-600 cursor-pointer disabled:opacity-40"
            >
              取消
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#3559E0] hover:bg-[#2A48B8] text-white text-xs font-semibold shadow-xs cursor-pointer disabled:opacity-50"
            >
              {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>{purpose === 'download' ? '验证并进入下载' : '登录'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
