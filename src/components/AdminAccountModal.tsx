import React, { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Copy,
  KeyRound,
  Loader2,
  Shield,
  Trash2,
  UserCheck,
  UserPlus,
  UserX,
  Users,
  X,
} from 'lucide-react';
import { useAuth, type AuthUser } from '../context/AuthContext';

interface AdminAccountModalProps {
  open: boolean;
  onClose: () => void;
}

export const AdminAccountModal: React.FC<AdminAccountModalProps> = ({ open, onClose }) => {
  const {
    user,
    isSuperAdmin,
    fetchUsers,
    createUser,
    updateUser,
    deleteUser,
    changePassword,
    exportEncryptedUsersSnippet,
  } = useAuth();

  const [users, setUsers] = useState<AuthUser[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Add Account Form
  const [newName, setNewName] = useState('');
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [creating, setCreating] = useState(false);

  // Inline Reset Password
  const [resetTargetId, setResetTargetId] = useState<string | null>(null);
  const [resetPasswordValue, setResetPasswordValue] = useState('');
  const [actionBusyId, setActionBusyId] = useState<string | null>(null);

  // Inline Delete Confirmation
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Own Password Change
  const [showSelfPwd, setShowSelfPwd] = useState(false);
  const [currentPwd, setCurrentPwd] = useState('');
  const [nextSelfPwd, setNextSelfPwd] = useState('');
  const [savingSelfPwd, setSavingSelfPwd] = useState(false);

  const loadList = useCallback(async () => {
    if (!isSuperAdmin) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const list = await fetchUsers();
      setUsers(list);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : '加载账号列表失败');
    } finally {
      setLoading(false);
    }
  }, [fetchUsers, isSuperAdmin]);

  useEffect(() => {
    if (open && isSuperAdmin) {
      setSuccessMsg(null);
      setErrorMsg(null);
      setResetTargetId(null);
      setConfirmDeleteId(null);
      loadList();
    }
  }, [open, isSuperAdmin, loadList]);

  if (!open || !isSuperAdmin) return null;

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (creating) return;
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!newName.trim() || !newUsername.trim() || !newPassword) {
      setErrorMsg('请完整填写姓名、用户名/手机号和初始密码。');
      return;
    }

    setCreating(true);
    try {
      const updatedList = await createUser({
        name: newName.trim(),
        username: newUsername.trim(),
        password: newPassword,
      });
      setUsers(updatedList);
      setSuccessMsg(`已成功为 ${newName.trim()}（${newUsername.trim()}）开通下载权限账号。`);
      setNewName('');
      setNewUsername('');
      setNewPassword('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : '新增账号失败');
    } finally {
      setCreating(false);
    }
  };

  const handleToggleActive = async (target: AuthUser) => {
    if (actionBusyId) return;
    setActionBusyId(target.id);
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      const updatedList = await updateUser(target.id, { active: !target.active });
      setUsers(updatedList);
      setSuccessMsg(
        `已${target.active ? '停用' : '启用'}账号 ${target.name}（${target.username}）。`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : '状态更新失败');
    } finally {
      setActionBusyId(null);
    }
  };

  const handleConfirmResetPassword = async (target: AuthUser) => {
    if (actionBusyId) return;
    if (resetPasswordValue.length < 6) {
      setErrorMsg('重置密码长度不能少于 6 位。');
      return;
    }
    setActionBusyId(target.id);
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      const updatedList = await updateUser(target.id, { newPassword: resetPasswordValue });
      setUsers(updatedList);
      setResetTargetId(null);
      setResetPasswordValue('');
      setSuccessMsg(`已重置 ${target.name}（${target.username}）的登录密码。`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : '重置密码失败');
    } finally {
      setActionBusyId(null);
    }
  };

  const handleDeleteUser = async (target: AuthUser) => {
    if (actionBusyId) return;
    setActionBusyId(target.id);
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      const updatedList = await deleteUser(target.id);
      setUsers(updatedList);
      setConfirmDeleteId(null);
      setSuccessMsg(`已删除账号 ${target.name}（${target.username}）。`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : '删除账号失败');
    } finally {
      setActionBusyId(null);
    }
  };

  const handleChangeSelfPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (savingSelfPwd) return;
    setErrorMsg(null);
    setSuccessMsg(null);
    if (!currentPwd || nextSelfPwd.length < 6) {
      setErrorMsg('请输入当前密码，且新密码不少于 6 位。');
      return;
    }
    setSavingSelfPwd(true);
    try {
      await changePassword(currentPwd, nextSelfPwd);
      setCurrentPwd('');
      setNextSelfPwd('');
      setShowSelfPwd(false);
      setSuccessMsg('超级管理员密码已更新。');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : '修改密码失败');
    } finally {
      setSavingSelfPwd(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1B2246]/55 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="超级管理员账号管理"
    >
      <div className="bg-white rounded-xl border border-[#DCE4F5] shadow-2xl w-full max-w-[780px] max-h-[88vh] overflow-hidden flex flex-col">
        <div className="h-1 w-full bg-digitwin-gradient shrink-0" />

        {/* Header */}
        <div className="px-6 py-4 bg-[#F7F9FE] border-b border-[#E2E8F6] flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#262E5C] text-white flex items-center justify-center shrink-0">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-[15px] font-bold text-[#262E5C]">下载授权账号管理</h3>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#EEF3FE] border border-[#C9D8FC] text-[10.5px] font-bold text-[#3559E0]">
                  <Shield className="w-3 h-3" />
                  超级管理员：{user?.name}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">
                开通、停用或重置授权下载账号；仅已开通且启用状态的账号可导出 PPT / PDF
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowSelfPwd((prev) => !prev)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#D4E0FA] bg-white hover:bg-[#EEF3FE] text-[11px] font-semibold text-[#3559E0] cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>修改我的密码</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded text-slate-400 hover:text-[#262E5C] hover:bg-white cursor-pointer"
              aria-label="关闭账号管理"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {errorMsg && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs text-red-700">
              {errorMsg}
            </div>
          )}
          {successMsg && (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs text-emerald-800 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Optional Self Password Update Panel */}
          {showSelfPwd && (
            <form
              onSubmit={handleChangeSelfPassword}
              className="rounded-lg border border-[#D4E0FA] bg-[#F7F9FE] p-3.5 space-y-2.5"
            >
              <div className="text-xs font-bold text-[#262E5C]">修改超级管理员登录密码</div>
              <div className="grid grid-cols-12 gap-2.5">
                <input
                  type="password"
                  value={currentPwd}
                  onChange={(e) => setCurrentPwd(e.target.value)}
                  placeholder="当前密码"
                  className="col-span-5 px-3 py-1.5 text-xs rounded border border-[#D4E0FA] bg-white focus:outline-none focus:border-[#3559E0]"
                />
                <input
                  type="password"
                  value={nextSelfPwd}
                  onChange={(e) => setNextSelfPwd(e.target.value)}
                  placeholder="新密码（至少 6 位）"
                  className="col-span-5 px-3 py-1.5 text-xs rounded border border-[#D4E0FA] bg-white focus:outline-none focus:border-[#3559E0]"
                />
                <button
                  type="submit"
                  disabled={savingSelfPwd}
                  className="col-span-2 px-3 py-1.5 rounded bg-[#262E5C] hover:bg-[#1B2246] text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
                >
                  {savingSelfPwd ? '保存中...' : '保存'}
                </button>
              </div>
            </form>
          )}

          {/* Add New Authorized User Form */}
          <form
            onSubmit={handleCreateUser}
            className="rounded-lg border border-[#DCE5FA] bg-[#F7F9FE] p-4 space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#262E5C]">
                <UserPlus className="w-4 h-4 text-[#E66F33]" />
                <span>新增授权下载账号</span>
              </div>
              <span className="text-[11px] text-slate-500">
                密码经 PBKDF2-SHA256 加盐加密存储，不落明文
              </span>
            </div>
            <div className="grid grid-cols-12 gap-2.5">
              <div className="col-span-3">
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">姓名</label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="如：张伟"
                  className="w-full px-3 py-1.5 text-xs rounded-md border border-[#D4E0FA] bg-white text-[#22284E] focus:outline-none focus:border-[#3559E0]"
                />
              </div>
              <div className="col-span-4">
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  用户名 / 手机号
                </label>
                <input
                  type="text"
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  placeholder="请输入手机号或账号"
                  className="w-full px-3 py-1.5 text-xs font-mono-num rounded-md border border-[#D4E0FA] bg-white text-[#22284E] focus:outline-none focus:border-[#3559E0]"
                />
              </div>
              <div className="col-span-3">
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  初始密码（至少6位）
                </label>
                <input
                  type="text"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="设置初始密码"
                  className="w-full px-3 py-1.5 text-xs font-mono-num rounded-md border border-[#D4E0FA] bg-white text-[#22284E] focus:outline-none focus:border-[#3559E0]"
                />
              </div>
              <div className="col-span-2 flex items-end">
                <button
                  type="submit"
                  disabled={creating}
                  className="w-full inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-md bg-[#3559E0] hover:bg-[#2A48B8] text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
                >
                  {creating ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <UserPlus className="w-3.5 h-3.5" />
                  )}
                  <span>开通账号</span>
                </button>
              </div>
            </div>
          </form>

          {/* Authorized Users Table */}
          <div className="rounded-lg border border-[#E2E8F6] overflow-hidden">
            <div className="px-4 py-2.5 bg-[#F2F6FF] border-b border-[#E2E8F6] flex items-center justify-between">
              <span className="text-xs font-bold text-[#262E5C]">
                已开通账号列表（共 {users.length} 人）
              </span>
              {loading && (
                <span className="inline-flex items-center gap-1 text-[11px] text-[#3559E0]">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  刷新中...
                </span>
              )}
            </div>

            <div className="divide-y divide-[#EDF1FA]">
              {users.map((item) => {
                const isSelfAdmin = item.role === 'super_admin';
                const isBusy = actionBusyId === item.id;
                return (
                  <div key={item.id} className="px-4 py-2.5 bg-white hover:bg-[#FAFBFD]">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0 flex items-center gap-3">
                        <div className="min-w-[68px]">
                          <div className="text-xs font-bold text-[#262E5C]">{item.name}</div>
                          <div className="text-[10px] text-slate-400">
                            开通人：{item.createdBy}
                          </div>
                        </div>
                        <div className="font-mono-num text-xs font-semibold text-slate-700 bg-[#F7F9FE] border border-[#E2E8F6] px-2.5 py-0.5 rounded">
                          {item.username}
                        </div>
                        {isSelfAdmin ? (
                          <span className="text-[10.5px] font-bold px-2 py-0.5 rounded bg-[#EEF3FE] text-[#3559E0] border border-[#C9D8FC]">
                            超级管理员
                          </span>
                        ) : (
                          <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                            授权下载账号
                          </span>
                        )}
                        <span
                          className={`text-[10.5px] font-bold px-2 py-0.5 rounded ${
                            item.active
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-slate-100 text-slate-500 border border-slate-200'
                          }`}
                        >
                          {item.active ? '已启用' : '已停用'}
                        </span>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setResetTargetId(resetTargetId === item.id ? null : item.id);
                            setResetPasswordValue('');
                            setConfirmDeleteId(null);
                          }}
                          disabled={isBusy}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[#D4E0FA] bg-white hover:bg-[#EEF3FE] text-[11px] font-semibold text-[#3559E0] cursor-pointer disabled:opacity-40"
                        >
                          <KeyRound className="w-3 h-3" />
                          <span>改密</span>
                        </button>

                        {!isSelfAdmin && (
                          <>
                            <button
                              type="button"
                              onClick={() => handleToggleActive(item)}
                              disabled={isBusy}
                              className={`inline-flex items-center gap-1 px-2 py-1 rounded border text-[11px] font-semibold cursor-pointer disabled:opacity-40 ${
                                item.active
                                  ? 'border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-800'
                                  : 'border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-700'
                              }`}
                            >
                              {item.active ? (
                                <>
                                  <UserX className="w-3 h-3" />
                                  <span>停用</span>
                                </>
                              ) : (
                                <>
                                  <UserCheck className="w-3 h-3" />
                                  <span>启用</span>
                                </>
                              )}
                            </button>

                            {confirmDeleteId === item.id ? (
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => handleDeleteUser(item)}
                                  disabled={isBusy}
                                  className="px-2 py-1 rounded bg-red-600 hover:bg-red-700 text-white text-[11px] font-semibold cursor-pointer"
                                >
                                  确认删除
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="px-2 py-1 rounded border border-slate-200 text-slate-600 text-[11px] cursor-pointer"
                                >
                                  取消
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => {
                                  setConfirmDeleteId(item.id);
                                  setResetTargetId(null);
                                }}
                                disabled={isBusy}
                                className="p-1 rounded border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer disabled:opacity-40"
                                title="删除账号"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    </div>

                    {/* Inline Password Reset Row */}
                    {resetTargetId === item.id && (
                      <div className="mt-2 pt-2 border-t border-[#EDF1FA] flex items-center gap-2">
                        <span className="text-[11px] text-slate-500">
                          为 {item.name} 设置新密码：
                        </span>
                        <input
                          type="text"
                          value={resetPasswordValue}
                          onChange={(e) => setResetPasswordValue(e.target.value)}
                          placeholder="输入新密码（至少 6 位）"
                          className="flex-1 max-w-[220px] px-2.5 py-1 text-xs font-mono-num rounded border border-[#D4E0FA] focus:outline-none focus:border-[#3559E0]"
                        />
                        <button
                          type="button"
                          onClick={() => handleConfirmResetPassword(item)}
                          disabled={isBusy}
                          className="px-3 py-1 rounded bg-[#3559E0] hover:bg-[#2A48B8] text-white text-[11px] font-semibold cursor-pointer"
                        >
                          确认修改
                        </button>
                        <button
                          type="button"
                          onClick={() => setResetTargetId(null)}
                          className="px-2.5 py-1 rounded border border-slate-200 text-slate-600 text-[11px] cursor-pointer"
                        >
                          取消
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-[#F7F9FE] border-t border-[#E2E8F6] flex items-center justify-between gap-3 text-[11px] text-slate-500 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(exportEncryptedUsersSnippet());
                  setSuccessMsg(
                    '已复制加密账号配置，可直接更新至项目 src/data/authorizedUsers.ts 并推送到 GitHub / Vercel 同步全员。'
                  );
                } catch {
                  setErrorMsg('剪贴板复制失败，请检查浏览器权限。');
                }
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#C9D8FC] bg-white hover:bg-[#EEF3FE] text-[#3559E0] font-semibold cursor-pointer shrink-0"
            >
              <Copy className="w-3 h-3" />
              <span>复制加密配置（同步 GitHub）</span>
            </button>
            <span className="truncate">本机实时生效，复制配置推送后全员生效</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-[#262E5C] hover:bg-[#1B2246] text-white text-xs font-semibold cursor-pointer shrink-0"
          >
            完成
          </button>
        </div>
      </div>
    </div>
  );
};
