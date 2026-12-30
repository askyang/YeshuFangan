import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookMarked,
  CheckCircle2,
  Copy,
  Download,
  FileJson,
  FileSpreadsheet,
  KeyRound,
  Loader2,
  Mail,
  Search,
  Shield,
  Trash2,
  Upload,
  UserCheck,
  UserPlus,
  UserX,
  Users,
  X,
} from 'lucide-react';
import { useAuth, type AuthUser } from '../context/AuthContext';
import {
  STATUS_LABEL,
  useFeedback,
  type FeedbackStatus,
} from '../context/FeedbackContext';
import type { DeckEdition } from '../context/DeckEditionContext';
import { EDITION_META } from '../data/editionAdapter';

export type AdminTab = 'feedback' | 'accounts';

interface AdminAccountModalProps {
  open: boolean;
  onClose: () => void;
  initialTab?: AdminTab;
  initialEditionFilter?: DeckEdition | 'all';
}

const EDITION_ORDER: DeckEdition[] = ['xiongan', 'xiongan-exec', 'chongqing', 'university'];

export const AdminAccountModal: React.FC<AdminAccountModalProps> = ({
  open,
  onClose,
  initialTab = 'feedback',
  initialEditionFilter = 'all',
}) => {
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

  const {
    entries,
    projectRecordCount,
    unsyncedLocalCount,
    sendTestNotificationEmail,
    updateFeedbackStatus,
    deleteFeedbackEntry,
    importFeedbackFile,
    downloadFeedbackCsv,
    downloadFeedbackJson,
    formatFeedbackText,
  } = useFeedback();

  const [activeTab, setActiveTab] = useState<AdminTab>(initialTab);
  const [users, setUsers] = useState<AuthUser[]>([]);
  const [loading, setLoading] = useState(false);
  const [testingEmail, setTestingEmail] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Feedback Ledger Filters
  const [editionFilter, setEditionFilter] = useState<DeckEdition | 'all'>(initialEditionFilter);
  const [statusFilter, setStatusFilter] = useState<FeedbackStatus | 'all'>('all');
  const [authorFilter, setAuthorFilter] = useState<string>('all');
  const [searchText, setSearchText] = useState('');
  const csvFileInputRef = useRef<HTMLInputElement>(null);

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
      setActiveTab(initialTab);
      setEditionFilter(initialEditionFilter);
      setSuccessMsg(null);
      setErrorMsg(null);
      setResetTargetId(null);
      setConfirmDeleteId(null);
      loadList();
    }
  }, [open, isSuperAdmin, initialTab, initialEditionFilter, loadList]);

  const editionCounts = useMemo(() => {
    const counts: Record<DeckEdition | 'all', number> = {
      all: entries.length,
      xiongan: 0,
      'xiongan-exec': 0,
      chongqing: 0,
      university: 0,
    };
    for (const item of entries) {
      counts[item.edition] = (counts[item.edition] ?? 0) + 1;
    }
    return counts;
  }, [entries]);

  const pendingCounts = useMemo(() => {
    const counts: Record<DeckEdition | 'all', number> = {
      all: 0,
      xiongan: 0,
      'xiongan-exec': 0,
      chongqing: 0,
      university: 0,
    };
    for (const item of entries) {
      if (item.status === 'pending') {
        counts.all += 1;
        counts[item.edition] = (counts[item.edition] ?? 0) + 1;
      }
    }
    return counts;
  }, [entries]);

  const uniqueAuthors = useMemo(() => {
    const map = new Map<string, string>();
    for (const item of entries) {
      map.set(item.authorUsername, item.authorName);
    }
    return Array.from(map.entries()).map(([username, name]) => ({ username, name }));
  }, [entries]);

  const filteredFeedback = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return entries.filter((item) => {
      if (editionFilter !== 'all' && item.edition !== editionFilter) return false;
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (authorFilter !== 'all' && item.authorUsername !== authorFilter) return false;
      if (q) {
        const hay = `${item.slideRef} ${item.slideTitle} ${item.content} ${item.authorName} ${item.editionName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [authorFilter, editionFilter, entries, searchText, statusFilter]);

  if (!open || !isSuperAdmin) return null;

  const handleImportCsvFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      const text = await file.text();
      const res = await importFeedbackFile(text, file.name);
      setSuccessMsg(`文件导入合并完成：新增 ${res.imported} 条意见，跳过重复或空行 ${res.skipped} 条。`);
    } catch {
      setErrorMsg('文件解析失败，请确认导入的是系统导出的标准 CSV 或 JSON 意见簿文件。');
    }
  };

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
      setSuccessMsg(`已成功为 ${newName.trim()}（${newUsername.trim()}）开通授权账号。`);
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
      className="fixed inset-0 z-[70] bg-[#1B2246]/55 backdrop-blur-[2px] flex items-center justify-center p-2 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="超级管理员后台"
    >
      <div className="bg-white rounded-xl border border-[#DCE4F5] shadow-2xl w-full max-w-[960px] max-h-[92vh] overflow-hidden flex flex-col">
        <div className="h-1 w-full bg-digitwin-gradient shrink-0" />

        {/* Header */}
        <div className="px-4 sm:px-6 py-3.5 bg-[#F7F9FE] border-b border-[#E2E8F6] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[#262E5C] text-white flex items-center justify-center shrink-0">
              <Shield className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <h3 className="text-[15px] font-bold text-[#262E5C]">超级管理员后台</h3>
                <span aria-hidden="true">·</span>
                <span>{user?.name}</span>
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5 hidden sm:block">
                按 PPT 方案查看全员修改意见簿、导出/合并 CSV，以及管理授权账号
              </p>
            </div>
          </div>

          {/* Segmented Top Navigation Tabs */}
          <div className="flex items-center gap-2">
            <div className="inline-flex items-center bg-white border border-[#D8E2F8] rounded-lg p-0.5">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('feedback');
                  setErrorMsg(null);
                  setSuccessMsg(null);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'feedback'
                    ? 'bg-[#3559E0] text-white'
                    : 'text-slate-600 hover:text-[#262E5C]'
                }`}
              >
                <BookMarked className="w-3.5 h-3.5" />
                <span>方案意见簿</span>
                <span className="tabular-nums opacity-85">({entries.length})</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('accounts');
                  setErrorMsg(null);
                  setSuccessMsg(null);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'accounts'
                    ? 'bg-[#3559E0] text-white'
                    : 'text-slate-600 hover:text-[#262E5C]'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>账号管理</span>
                <span className="tabular-nums opacity-85">({users.length})</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded text-slate-400 hover:text-[#262E5C] hover:bg-white cursor-pointer"
              aria-label="关闭管理员后台"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-4">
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

          {activeTab === 'feedback' ? (
            /* ==================== TAB 1: MULTI-EDITION FEEDBACK BOOK ==================== */
            <div className="space-y-4">
              {/* Edition Selector Strip (Clear Per-Deck Overview) */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {(['all', ...EDITION_ORDER] as Array<DeckEdition | 'all'>).map((edKey) => {
                  const active = editionFilter === edKey;
                  const title =
                    edKey === 'all' ? '全部方案意见汇总' : EDITION_META[edKey].shortBadge;
                  return (
                    <button
                      key={edKey}
                      type="button"
                      onClick={() => setEditionFilter(edKey)}
                      className={`text-left rounded-lg border px-3.5 py-2.5 transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#EEF3FE] border-[#3559E0] text-[#262E5C]'
                          : 'bg-white border-[#E2E8F6] hover:border-[#B8CAFF] text-slate-700'
                      }`}
                    >
                      <div className="text-[11px] font-semibold truncate">{title}</div>
                      <div className="mt-1 flex items-baseline justify-between gap-2 tabular-nums">
                        <span className="text-lg font-bold text-[#262E5C]">
                          {editionCounts[edKey]}
                          <span className="text-[11px] font-normal text-slate-500 ml-0.5">条</span>
                        </span>
                        <span className="text-[10.5px] font-medium text-[#E66F33]">
                          待处理 {pendingCounts[edKey]}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Toolbar: Search, Filters, CSV Export/Import, Copy & Cloud Sync */}
              <div className="rounded-lg border border-[#E2E8F6] bg-[#F7F9FE] p-3 flex flex-col gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative flex-1 min-w-[180px]">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchText}
                      onChange={(e) => setSearchText(e.target.value)}
                      placeholder="搜索页码（如 P01）、意见内容或提出人..."
                      className="w-full pl-8 pr-3 py-1.5 text-xs rounded-md border border-[#D4E0FA] bg-white text-[#22284E] focus:outline-none focus:border-[#3559E0]"
                    />
                  </div>

                  <select
                    value={authorFilter}
                    onChange={(e) => setAuthorFilter(e.target.value)}
                    className="px-2.5 py-1.5 text-xs rounded-md border border-[#D4E0FA] bg-white text-[#22284E] cursor-pointer"
                    aria-label="按提出人筛选"
                  >
                    <option value="all">全部成员</option>
                    {uniqueAuthors.map((a) => (
                      <option key={a.username} value={a.username}>
                        {a.name}（{a.username}）
                      </option>
                    ))}
                  </select>

                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as FeedbackStatus | 'all')}
                    className="px-2.5 py-1.5 text-xs rounded-md border border-[#D4E0FA] bg-white text-[#22284E] cursor-pointer"
                    aria-label="按状态筛选"
                  >
                    <option value="all">全部状态</option>
                    <option value="pending">待处理</option>
                    <option value="adopted">已采纳</option>
                    <option value="archived">已归档</option>
                  </select>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E2E8F6]">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        downloadFeedbackCsv(editionFilter);
                        setSuccessMsg(
                          `已导出「${
                            editionFilter === 'all'
                              ? '全部方案汇总'
                              : EDITION_META[editionFilter].shortBadge
                          }」CSV 意见簿（Excel / WPS 直接打开不乱码）。`
                        );
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#3559E0] hover:bg-[#2A48B8] text-white text-xs font-semibold cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>
                        导出{editionFilter === 'all' ? '全部' : '当前方案'} CSV
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        downloadFeedbackCsv('all', true);
                        setSuccessMsg(
                          '已生成 feedback-book.csv，覆盖项目中的 public/data/feedback-book.csv 并推送 GitHub / Vercel 后全员即可同步查阅。'
                        );
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#E66F33]/40 bg-[#FFF8F4] hover:bg-[#FFF0E6] text-[#C8531A] text-xs font-semibold cursor-pointer"
                      title="导出标准项目归档文件 feedback-book.csv，直接覆盖 public/data/feedback-book.csv 提交至 GitHub"
                    >
                      <FileSpreadsheet className="w-3.5 h-3.5 text-[#E66F33]" />
                      <span>生成项目归档 CSV</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        downloadFeedbackJson('all');
                        setSuccessMsg(
                          '已导出 feedback-book.json，可直接存档至项目 public/data/feedback-book.json。'
                        );
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#D4E0FA] bg-white hover:bg-[#EEF3FE] text-slate-700 text-xs font-semibold cursor-pointer"
                    >
                      <FileJson className="w-3.5 h-3.5 text-[#3559E0]" />
                      <span>JSON</span>
                    </button>

                    <button
                      type="button"
                      onClick={async () => {
                        if (filteredFeedback.length === 0) return;
                        try {
                          await navigator.clipboard.writeText(formatFeedbackText(filteredFeedback));
                          setSuccessMsg(`已复制当前筛选的 ${filteredFeedback.length} 条编号意见文本。`);
                        } catch {
                          setErrorMsg('剪贴板复制失败，请检查浏览器权限。');
                        }
                      }}
                      disabled={filteredFeedback.length === 0}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#D4E0FA] bg-white hover:bg-[#EEF3FE] text-[#3559E0] text-xs font-semibold cursor-pointer disabled:opacity-40"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>复制整理稿</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => csvFileInputRef.current?.click()}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-[#D4E0FA] bg-white hover:bg-[#EEF3FE] text-slate-700 text-xs font-semibold cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>导入合并 CSV / JSON</span>
                    </button>
                    <input
                      ref={csvFileInputRef}
                      type="file"
                      accept=".csv,.json,text/csv,application/json"
                      onChange={handleImportCsvFile}
                      className="hidden"
                    />

                    <button
                      type="button"
                      disabled={testingEmail}
                      onClick={async () => {
                        setTestingEmail(true);
                        setErrorMsg(null);
                        setSuccessMsg(null);
                        const targetEd: DeckEdition =
                          editionFilter === 'all' ? 'xiongan' : editionFilter;
                        const res = await sendTestNotificationEmail(targetEd);
                        setTestingEmail(false);
                        if (res.sent) {
                          setSuccessMsg(
                            res.message || '测试提醒邮件已成功发送，请前往 QQ / 谷歌邮箱查收。'
                          );
                        } else {
                          setErrorMsg(
                            res.message ||
                              '邮件测试未发送，请确认已部署至 Vercel 并配置 163 SMTP 环境变量。'
                          );
                        }
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold cursor-pointer disabled:opacity-50"
                      title="通过 Vercel 服务端 163 SMTP 向您配置的 QQ / 谷歌邮箱发送一封测试邮件"
                    >
                      {testingEmail ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Mail className="w-3.5 h-3.5" />
                      )}
                      <span>测试邮件提醒</span>
                    </button>
                  </div>

                  <div className="text-[11px] text-slate-500 tabular-nums">
                    项目文件 {projectRecordCount} 条 · 本机新增 {unsyncedLocalCount} 条
                  </div>
                </div>
              </div>

              {/* Feedback Ledger Table / List */}
              <div className="rounded-lg border border-[#E2E8F6] overflow-hidden">
                <div className="px-4 py-2.5 bg-[#F2F6FF] border-b border-[#E2E8F6] flex items-center justify-between text-xs">
                  <span className="font-bold text-[#262E5C]">
                    {editionFilter === 'all'
                      ? '全部方案意见簿明细'
                      : `${EDITION_META[editionFilter].shortBadge} · 意见簿明细`}
                    <span className="ml-1.5 font-normal text-slate-500 tabular-nums">
                      （当前显示 {filteredFeedback.length} 条）
                    </span>
                  </span>
                  <span className="text-[11px] text-slate-500 hidden sm:inline">
                    项目归档文件：public/data/feedback-book.csv
                  </span>
                </div>

                {filteredFeedback.length === 0 ? (
                  <div className="py-12 text-center text-xs text-slate-400">
                    当前筛选条件下暂无修改意见记录
                  </div>
                ) : (
                  <div className="divide-y divide-[#EDF1FA]">
                    {filteredFeedback.map((item, idx) => (
                      <div
                        key={item.id}
                        className="px-4 py-3 bg-white hover:bg-[#FAFBFD] flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline gap-2 text-xs">
                            <span className="font-mono-num tabular-nums font-bold text-[#3559E0] shrink-0">
                              {idx + 1}.
                            </span>
                            <span className="font-mono-num font-bold text-[#E66F33] shrink-0">
                              {item.slideRef}：
                            </span>
                            <span className="text-[#22284E] leading-relaxed break-words">
                              {item.content}
                            </span>
                          </div>
                          <div className="mt-1.5 pl-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-slate-500 tabular-nums">
                            <span className="font-semibold text-[#262E5C]">{item.editionName}</span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {item.authorName}（{item.authorUsername}）
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{item.deviceType === 'mobile' ? '手机端' : '电脑端'}</span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {new Date(item.createdAt).toLocaleString('zh-CN', {
                                year: 'numeric',
                                month: '2-digit',
                                day: '2-digit',
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </span>
                            {item.slideTitle && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-slate-400 truncate max-w-[200px]">
                                  {item.slideTitle}
                                </span>
                              </>
                            )}
                          </div>
                        </div>

                        {/* Status Switcher + Delete */}
                        <div className="flex items-center gap-1.5 shrink-0 pl-5 sm:pl-0">
                          <div className="inline-flex items-center rounded border border-[#E2E8F6] bg-[#F7F9FE] p-0.5">
                            {(['pending', 'adopted', 'archived'] as FeedbackStatus[]).map((st) => (
                              <button
                                key={st}
                                type="button"
                                onClick={() => void updateFeedbackStatus(item.id, st)}
                                className={`px-2 py-0.5 rounded text-[10.5px] font-semibold cursor-pointer transition-colors ${
                                  item.status === st
                                    ? st === 'adopted'
                                      ? 'bg-emerald-600 text-white'
                                      : st === 'archived'
                                        ? 'bg-slate-600 text-white'
                                        : 'bg-[#E66F33] text-white'
                                    : 'text-slate-500 hover:text-[#262E5C]'
                                }`}
                              >
                                {STATUS_LABEL[st]}
                              </button>
                            ))}
                          </div>

                          <button
                            type="button"
                            onClick={() => void deleteFeedbackEntry(item.id)}
                            className="p-1.5 rounded border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                            title="删除此条意见"
                            aria-label="删除此条意见"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* ==================== TAB 2: AUTHORIZED ACCOUNTS ==================== */
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-600">
                  已开通且启用状态的成员账号可登录导出 PPT / PDF 及提交方案修改意见。
                </span>
                <button
                  type="button"
                  onClick={() => setShowSelfPwd((prev) => !prev)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#D4E0FA] bg-white hover:bg-[#EEF3FE] text-[11px] font-semibold text-[#3559E0] cursor-pointer shrink-0"
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>修改我的密码</span>
                </button>
              </div>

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
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#262E5C]">
                    <UserPlus className="w-4 h-4 text-[#E66F33]" />
                    <span>新增授权成员账号</span>
                  </div>
                  <span className="text-[11px] text-slate-500 hidden sm:inline">
                    密码经 PBKDF2-SHA256 加盐加密存储，不落明文
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">姓名</label>
                    <input
                      type="text"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="如：张伟"
                      className="w-full px-3 py-1.5 text-xs rounded-md border border-[#D4E0FA] bg-white text-[#22284E] focus:outline-none focus:border-[#3559E0]"
                    />
                  </div>
                  <div className="sm:col-span-4">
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
                  <div className="sm:col-span-3">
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
                  <div className="sm:col-span-2 flex items-end">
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
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="min-w-0 flex flex-wrap items-center gap-3">
                            <div className="min-w-[68px]">
                              <div className="text-xs font-bold text-[#262E5C]">{item.name}</div>
                              <div className="text-[10px] text-slate-400">
                                开通人：{item.createdBy}
                              </div>
                            </div>
                            <span className="font-mono-num tabular-nums text-xs font-semibold text-slate-700">
                              {item.username}
                            </span>
                            <span className="text-[11px] text-slate-500">
                              {isSelfAdmin ? '超级管理员' : '授权成员'} · {item.active ? '已启用' : '已停用'}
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
          )}
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-3 bg-[#F7F9FE] border-t border-[#E2E8F6] flex items-center justify-between gap-3 text-[11px] text-slate-500 shrink-0">
          {activeTab === 'accounts' ? (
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
              <span className="truncate hidden sm:inline">本机实时生效，复制配置推送后全员生效</span>
            </div>
          ) : (
            <div className="truncate">
              共汇总 <strong className="text-[#262E5C] tabular-nums">{entries.length}</strong> 条修改意见（待处理{' '}
              <strong className="text-[#E66F33] tabular-nums">{pendingCounts.all}</strong> 条）
            </div>
          )}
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
