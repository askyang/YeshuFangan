import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { DeckEdition } from './DeckEditionContext';
import { EDITION_META } from '../data/editionAdapter';
import { useAuth } from './AuthContext';

export type FeedbackStatus = 'pending' | 'adopted' | 'archived';
export type FeedbackDeviceType = 'desktop' | 'mobile';
export type FeedbackStorageSource = 'project' | 'local';

export interface FeedbackEntry {
  id: string;
  edition: DeckEdition;
  editionName: string;
  slideRef: string;
  slideTitle: string;
  content: string;
  authorName: string;
  authorUsername: string;
  deviceType: FeedbackDeviceType;
  status: FeedbackStatus;
  createdAt: string;
  updatedAt: string;
  source?: FeedbackStorageSource;
}

export interface FeedbackDraftItem {
  localId: string;
  slideRef: string;
  slideTitle: string;
  content: string;
}

export interface EmailNotifyResult {
  sent: boolean;
  code?: string;
  recipientCount?: number;
  message?: string;
}

export interface SubmitFeedbackResult {
  entries: FeedbackEntry[];
  emailNotify: EmailNotifyResult;
}

interface AddFeedbackBatchItem {
  slideRef: string;
  slideTitle: string;
  content: string;
}

interface FeedbackContextValue {
  entries: FeedbackEntry[];
  projectFileLoaded: boolean;
  projectRecordCount: number;
  unsyncedLocalCount: number;
  reloadProjectFile: () => Promise<void>;
  draftsByEdition: Record<DeckEdition, FeedbackDraftItem[]>;
  setEditionDrafts: (
    edition: DeckEdition,
    updater: FeedbackDraftItem[] | ((prev: FeedbackDraftItem[]) => FeedbackDraftItem[])
  ) => void;
  addDraftItem: (edition: DeckEdition, item: Omit<FeedbackDraftItem, 'localId'>) => void;
  clearEditionDrafts: (edition: DeckEdition) => void;
  submitFeedbackBatch: (params: {
    edition: DeckEdition;
    items: AddFeedbackBatchItem[];
    deviceType: FeedbackDeviceType;
  }) => Promise<SubmitFeedbackResult>;
  sendTestNotificationEmail: (edition?: DeckEdition) => Promise<EmailNotifyResult>;
  updateFeedbackStatus: (id: string, status: FeedbackStatus) => Promise<void>;
  updateFeedbackContent: (
    id: string,
    content: string,
    slideRef: string,
    slideTitle: string
  ) => Promise<void>;
  deleteFeedbackEntry: (id: string) => Promise<void>;
  importFeedbackFile: (
    text: string,
    fileName?: string
  ) => Promise<{ imported: number; skipped: number }>;
  exportFeedbackCsv: (targetEdition: DeckEdition | 'all') => string;
  exportFeedbackJson: (targetEdition: DeckEdition | 'all') => string;
  downloadFeedbackCsv: (targetEdition: DeckEdition | 'all', asProjectFile?: boolean) => void;
  downloadFeedbackJson: (targetEdition: DeckEdition | 'all') => void;
  formatFeedbackText: (list: FeedbackEntry[]) => string;
}

const LOCAL_FEEDBACK_KEY = 'embodied_ppt_feedback_book_v2';
const LOCAL_DELETED_IDS_KEY = 'embodied_ppt_feedback_deleted_ids_v2';
const LOCAL_DRAFTS_KEY = 'embodied_ppt_feedback_drafts_v1';
const PROJECT_CSV_URL = '/data/feedback-book.csv';
const NOTIFY_EMAIL_API_URL = '/api/notify-feedback';
const USERNAME_PATTERN = /^[a-zA-Z0-9_.\-]+$/;

const FeedbackContext = createContext<FeedbackContextValue | null>(null);

export const STATUS_LABEL: Record<FeedbackStatus, string> = {
  pending: '待处理',
  adopted: '已采纳',
  archived: '已归档',
};

export function normalizeSlideRef(raw: string): string {
  const trimmed = raw.trim().toUpperCase();
  if (!trimmed || trimmed === '全案' || trimmed === 'ALL') return '全案';
  const match = trimmed.match(/^P?(\d{1,2})$/);
  if (match) {
    const num = Math.max(1, Math.min(99, parseInt(match[1], 10)));
    return `P${String(num).padStart(2, '0')}`;
  }
  return '全案';
}

export function parseSlidePrefixFromLine(
  line: string,
  fallbackSlideRef: string
): { slideRef: string; content: string } {
  const stripped = line.replace(/^\s*\d+\s*[\.、\)）]\s*/, '').trim();
  const pMatch = stripped.match(/^(?:示例\s*)?[Pp]\s*(\d{1,2})\s*[:：\-—\s]+(.+)$/);
  if (pMatch) {
    const num = Math.max(1, Math.min(99, parseInt(pMatch[1], 10)));
    return {
      slideRef: `P${String(num).padStart(2, '0')}`,
      content: pMatch[2].trim(),
    };
  }
  const cnPageMatch = stripped.match(/^第\s*(\d{1,2})\s*页\s*[:：\-—\s]+(.+)$/);
  if (cnPageMatch) {
    const num = Math.max(1, Math.min(99, parseInt(cnPageMatch[1], 10)));
    return {
      slideRef: `P${String(num).padStart(2, '0')}`,
      content: cnPageMatch[2].trim(),
    };
  }
  const allMatch = stripped.match(/^全案\s*[:：\-—\s]+(.+)$/);
  if (allMatch) {
    return {
      slideRef: '全案',
      content: allMatch[1].trim(),
    };
  }
  return {
    slideRef: normalizeSlideRef(fallbackSlideRef),
    content: stripped,
  };
}

function generateEntryId(): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `fb-${Date.now().toString(36)}-${rand}`;
}

function loadLocalEntries(): FeedbackEntry[] {
  try {
    const raw = localStorage.getItem(LOCAL_FEEDBACK_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is FeedbackEntry =>
        item &&
        typeof item.id === 'string' &&
        typeof item.edition === 'string' &&
        typeof item.content === 'string'
    );
  } catch {
    return [];
  }
}

function saveLocalEntries(entries: FeedbackEntry[]): void {
  try {
    localStorage.setItem(LOCAL_FEEDBACK_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota errors
  }
}

function loadDeletedIds(): string[] {
  try {
    const raw = localStorage.getItem(LOCAL_DELETED_IDS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

function saveDeletedIds(ids: string[]): void {
  try {
    localStorage.setItem(LOCAL_DELETED_IDS_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors
  }
}

function loadLocalDrafts(): Record<DeckEdition, FeedbackDraftItem[]> {
  const empty: Record<DeckEdition, FeedbackDraftItem[]> = {
    xiongan: [],
    'xiongan-exec': [],
    chongqing: [],
    university: [],
  };
  try {
    const raw = localStorage.getItem(LOCAL_DRAFTS_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return empty;
    return {
      xiongan: Array.isArray(parsed.xiongan) ? parsed.xiongan : [],
      'xiongan-exec': Array.isArray(parsed['xiongan-exec']) ? parsed['xiongan-exec'] : [],
      chongqing: Array.isArray(parsed.chongqing) ? parsed.chongqing : [],
      university: Array.isArray(parsed.university) ? parsed.university : [],
    };
  } catch {
    return empty;
  }
}

function saveLocalDrafts(drafts: Record<DeckEdition, FeedbackDraftItem[]>): void {
  try {
    localStorage.setItem(LOCAL_DRAFTS_KEY, JSON.stringify(drafts));
  } catch {
    // Ignore storage quota errors
  }
}

function escapeCsvCell(value: string): string {
  const str = String(value ?? '');
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function parseCsvRows(csvText: string): string[][] {
  const cleaned = csvText.replace(/^\uFEFF/, '');
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < cleaned.length; i += 1) {
    const ch = cleaned[i];
    const next = cleaned[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
      i += 1;
    } else if (ch === '\n' || ch === '\r') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.trim().length > 0));
}

function parseEntriesFromCsvText(
  csvText: string,
  defaultSource: FeedbackStorageSource
): FeedbackEntry[] {
  const rows = parseCsvRows(csvText);
  if (rows.length <= 1) return [];

  const parsed: FeedbackEntry[] = [];
  for (let i = 1; i < rows.length; i += 1) {
    const cols = rows[i];
    if (cols.length < 6) continue;
    const [
      rawId,
      rawEdition,
      rawEditionName,
      rawSlideRef,
      rawSlideTitle,
      rawContent,
      rawAuthorName,
      rawAuthorUsername,
      rawDevice,
      rawStatus,
      rawCreatedAt,
    ] = cols;

    const content = (rawContent || '').trim().slice(0, 1000);
    if (!content) continue;

    const id = (rawId || '').trim().replace(/[^a-zA-Z0-9_\-]/g, '') || generateEntryId();
    const edition: DeckEdition =
      rawEdition === 'xiongan' ||
      rawEdition === 'xiongan-exec' ||
      rawEdition === 'chongqing' ||
      rawEdition === 'university'
        ? rawEdition
        : rawEditionName?.includes('重庆')
          ? 'chongqing'
          : rawEditionName?.includes('高校')
            ? 'university'
            : rawEditionName?.includes('精简')
              ? 'xiongan-exec'
              : 'xiongan';

    const status: FeedbackStatus =
      rawStatus === 'adopted' || rawStatus === '已采纳'
        ? 'adopted'
        : rawStatus === 'archived' || rawStatus === '已归档'
          ? 'archived'
          : 'pending';

    const parsedDate = rawCreatedAt ? new Date(rawCreatedAt) : new Date();
    const createdIso = Number.isNaN(parsedDate.getTime())
      ? new Date().toISOString()
      : parsedDate.toISOString();

    parsed.push({
      id,
      edition,
      editionName: (rawEditionName || EDITION_META[edition].shortBadge).trim().slice(0, 64),
      slideRef: normalizeSlideRef(rawSlideRef || '全案'),
      slideTitle: (rawSlideTitle || '').trim().slice(0, 120),
      content,
      authorName: (rawAuthorName || '成员').trim().slice(0, 40),
      authorUsername: (rawAuthorUsername || 'member').trim().slice(0, 40),
      deviceType: rawDevice === 'mobile' || rawDevice === '手机端' ? 'mobile' : 'desktop',
      status,
      createdAt: createdIso,
      updatedAt: createdIso,
      source: defaultSource,
    });
  }
  return parsed;
}

function parseEntriesFromJsonText(
  jsonText: string,
  defaultSource: FeedbackStorageSource
): FeedbackEntry[] {
  const data = JSON.parse(jsonText);
  const rawList = Array.isArray(data) ? data : Array.isArray(data?.entries) ? data.entries : [];
  const parsed: FeedbackEntry[] = [];

  for (const item of rawList) {
    if (!item || typeof item !== 'object') continue;
    const content = typeof item.content === 'string' ? item.content.trim().slice(0, 1000) : '';
    if (!content) continue;

    const edition: DeckEdition =
      item.edition === 'xiongan' ||
      item.edition === 'xiongan-exec' ||
      item.edition === 'chongqing' ||
      item.edition === 'university'
        ? item.edition
        : 'xiongan';

    const status: FeedbackStatus =
      item.status === 'adopted' || item.status === 'archived' || item.status === 'pending'
        ? item.status
        : 'pending';

    const createdAt =
      typeof item.createdAt === 'string' && !Number.isNaN(new Date(item.createdAt).getTime())
        ? item.createdAt
        : new Date().toISOString();

    parsed.push({
      id:
        typeof item.id === 'string' && item.id.trim()
          ? item.id.trim().replace(/[^a-zA-Z0-9_\-]/g, '')
          : generateEntryId(),
      edition,
      editionName:
        typeof item.editionName === 'string' && item.editionName.trim()
          ? item.editionName.trim().slice(0, 64)
          : EDITION_META[edition].shortBadge,
      slideRef: normalizeSlideRef(typeof item.slideRef === 'string' ? item.slideRef : '全案'),
      slideTitle: typeof item.slideTitle === 'string' ? item.slideTitle.trim().slice(0, 120) : '',
      content,
      authorName:
        typeof item.authorName === 'string' && item.authorName.trim()
          ? item.authorName.trim().slice(0, 40)
          : '成员',
      authorUsername:
        typeof item.authorUsername === 'string' && item.authorUsername.trim()
          ? item.authorUsername.trim().slice(0, 40)
          : 'member',
      deviceType: item.deviceType === 'mobile' ? 'mobile' : 'desktop',
      status,
      createdAt,
      updatedAt: typeof item.updatedAt === 'string' ? item.updatedAt : createdAt,
      source: defaultSource,
    });
  }
  return parsed;
}

export const FeedbackProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [projectEntries, setProjectEntries] = useState<FeedbackEntry[]>([]);
  const [projectFileLoaded, setProjectFileLoaded] = useState(false);
  const [localEntries, setLocalEntries] = useState<FeedbackEntry[]>(() => loadLocalEntries());
  const [deletedIds, setDeletedIds] = useState<string[]>(() => loadDeletedIds());
  const [draftsByEdition, setDraftsByEdition] = useState<Record<DeckEdition, FeedbackDraftItem[]>>(
    () => loadLocalDrafts()
  );

  // Load canonical project CSV archive (/public/data/feedback-book.csv) automatically on startup
  const reloadProjectFile = useCallback(async () => {
    try {
      const res = await fetch(`${PROJECT_CSV_URL}?t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) {
        setProjectFileLoaded(true);
        return;
      }
      const csvText = await res.text();
      const loaded = parseEntriesFromCsvText(csvText, 'project');
      setProjectEntries(loaded);
    } catch {
      // Gracefully operate with local entries if offline
    } finally {
      setProjectFileLoaded(true);
    }
  }, []);

  useEffect(() => {
    void reloadProjectFile();
  }, [reloadProjectFile]);

  const deletedSet = useMemo(() => new Set(deletedIds), [deletedIds]);

  // Merge project CSV archive + local browser entries (local overrides matching IDs; respects deletions)
  const entries = useMemo(() => {
    const byId = new Map<string, FeedbackEntry>();
    for (const item of projectEntries) {
      if (!deletedSet.has(item.id)) {
        byId.set(item.id, item);
      }
    }
    for (const item of localEntries) {
      if (!deletedSet.has(item.id)) {
        byId.set(item.id, item);
      }
    }
    return Array.from(byId.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [deletedSet, localEntries, projectEntries]);

  const projectIdSet = useMemo(() => new Set(projectEntries.map((e) => e.id)), [projectEntries]);
  const unsyncedLocalCount = useMemo(
    () => localEntries.filter((e) => !deletedSet.has(e.id) && !projectIdSet.has(e.id)).length,
    [deletedSet, localEntries, projectIdSet]
  );

  const commitLocalEntries = useCallback(
    (updater: (prev: FeedbackEntry[]) => FeedbackEntry[]) => {
      setLocalEntries((prev) => {
        const next = updater(prev);
        saveLocalEntries(next);
        return next;
      });
    },
    []
  );

  const setEditionDrafts = useCallback(
    (
      edition: DeckEdition,
      updater: FeedbackDraftItem[] | ((prev: FeedbackDraftItem[]) => FeedbackDraftItem[])
    ) => {
      setDraftsByEdition((prev) => {
        const current = prev[edition] ?? [];
        const nextList = typeof updater === 'function' ? updater(current) : updater;
        const next = { ...prev, [edition]: nextList };
        saveLocalDrafts(next);
        return next;
      });
    },
    []
  );

  const addDraftItem = useCallback(
    (edition: DeckEdition, item: Omit<FeedbackDraftItem, 'localId'>) => {
      const localId = `draft-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
      setEditionDrafts(edition, (prev) => [...prev, { ...item, localId }]);
    },
    [setEditionDrafts]
  );

  const clearEditionDrafts = useCallback(
    (edition: DeckEdition) => {
      setEditionDrafts(edition, []);
    },
    [setEditionDrafts]
  );

  const dispatchEmailNotification = useCallback(
    async (payload: {
      edition: DeckEdition;
      editionName: string;
      authorName: string;
      authorUsername: string;
      deviceType: FeedbackDeviceType;
      items: Array<{
        id: string;
        slideRef: string;
        slideTitle: string;
        content: string;
        createdAt: string;
      }>;
      isTest?: boolean;
    }): Promise<EmailNotifyResult> => {
      try {
        const res = await fetch(NOTIFY_EMAIL_API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Requested-With': 'fetch',
          },
          body: JSON.stringify(payload),
        });

        const contentType = res.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) {
          return {
            sent: false,
            code: 'PREVIEW_NO_API',
            message: '当前为纯前端预览环境，部署到 Vercel 并配置 163 邮箱环境变量后将自动发送邮件提醒。',
          };
        }

        const data = (await res.json()) as {
          ok?: boolean;
          code?: string;
          recipientCount?: number;
          message?: string;
        };

        if (res.ok && data.ok) {
          return {
            sent: true,
            recipientCount: data.recipientCount,
            message: data.message,
          };
        }

        return {
          sent: false,
          code: data.code || `HTTP_${res.status}`,
          message: data.message || '邮件通知未触发',
        };
      } catch {
        return {
          sent: false,
          code: 'NETWORK_ERROR',
          message: '网络异常，暂未发送邮件提醒（意见已保存在本机）。',
        };
      }
    },
    []
  );

  const submitFeedbackBatch = useCallback(
    async ({
      edition,
      items,
      deviceType,
    }: {
      edition: DeckEdition;
      items: AddFeedbackBatchItem[];
      deviceType: FeedbackDeviceType;
    }): Promise<SubmitFeedbackResult> => {
      if (!user) {
        throw new Error('请先登录后再提交修改意见。');
      }
      const cleaned = items
        .map((item) => ({
          slideRef: normalizeSlideRef(item.slideRef),
          slideTitle: item.slideTitle.trim().slice(0, 120),
          content: item.content.trim().slice(0, 1000),
        }))
        .filter((item) => item.content.length > 0);

      if (cleaned.length === 0) {
        throw new Error('请至少填写一条修改意见内容。');
      }

      const nowIso = new Date().toISOString();
      const editionName = EDITION_META[edition].shortBadge.slice(0, 64);
      const safeAuthorName = user.name.trim().slice(0, 40) || '团队成员';
      const safeUsername = USERNAME_PATTERN.test(user.username)
        ? user.username.slice(0, 40)
        : 'member';

      const created: FeedbackEntry[] = cleaned.map((item) => ({
        id: generateEntryId(),
        edition,
        editionName,
        slideRef: item.slideRef,
        slideTitle: item.slideTitle,
        content: item.content,
        authorName: safeAuthorName,
        authorUsername: safeUsername,
        deviceType,
        status: 'pending',
        createdAt: nowIso,
        updatedAt: nowIso,
        source: 'local',
      }));

      commitLocalEntries((prev) => [...created, ...prev]);

      // Trigger Vercel 163 SMTP email alert in-flight (gracefully degrades if not configured)
      const emailNotify = await dispatchEmailNotification({
        edition,
        editionName,
        authorName: safeAuthorName,
        authorUsername: safeUsername,
        deviceType,
        items: created.map((c) => ({
          id: c.id,
          slideRef: c.slideRef,
          slideTitle: c.slideTitle,
          content: c.content,
          createdAt: c.createdAt,
        })),
      });

      return { entries: created, emailNotify };
    },
    [commitLocalEntries, dispatchEmailNotification, user]
  );

  const sendTestNotificationEmail = useCallback(
    async (edition: DeckEdition = 'xiongan'): Promise<EmailNotifyResult> => {
      const safeAuthorName = user?.name?.trim().slice(0, 40) || '管理员';
      const safeUsername =
        user?.username && USERNAME_PATTERN.test(user.username) ? user.username.slice(0, 40) : 'admin';
      return dispatchEmailNotification({
        edition,
        editionName: EDITION_META[edition].shortBadge,
        authorName: safeAuthorName,
        authorUsername: safeUsername,
        deviceType: 'desktop',
        items: [],
        isTest: true,
      });
    },
    [dispatchEmailNotification, user]
  );

  const updateFeedbackStatus = useCallback(
    async (id: string, status: FeedbackStatus) => {
      const target = entries.find((e) => e.id === id);
      if (!target) return;
      const updated: FeedbackEntry = {
        ...target,
        status,
        updatedAt: new Date().toISOString(),
        source: 'local',
      };
      commitLocalEntries((prev) => {
        const exists = prev.some((item) => item.id === id);
        return exists ? prev.map((item) => (item.id === id ? updated : item)) : [updated, ...prev];
      });
    },
    [commitLocalEntries, entries]
  );

  const updateFeedbackContent = useCallback(
    async (id: string, content: string, slideRef: string, slideTitle: string) => {
      const cleanContent = content.trim().slice(0, 1000);
      if (!cleanContent) return;
      const target = entries.find((e) => e.id === id);
      if (!target) return;
      const updated: FeedbackEntry = {
        ...target,
        content: cleanContent,
        slideRef: normalizeSlideRef(slideRef),
        slideTitle: slideTitle.trim().slice(0, 120),
        updatedAt: new Date().toISOString(),
        source: 'local',
      };
      commitLocalEntries((prev) => {
        const exists = prev.some((item) => item.id === id);
        return exists ? prev.map((item) => (item.id === id ? updated : item)) : [updated, ...prev];
      });
    },
    [commitLocalEntries, entries]
  );

  const deleteFeedbackEntry = useCallback(
    async (id: string) => {
      commitLocalEntries((prev) => prev.filter((item) => item.id !== id));
      if (projectIdSet.has(id)) {
        setDeletedIds((prev) => {
          const next = Array.from(new Set([...prev, id]));
          saveDeletedIds(next);
          return next;
        });
      }
    },
    [commitLocalEntries, projectIdSet]
  );

  const exportFeedbackCsv = useCallback(
    (targetEdition: DeckEdition | 'all'): string => {
      const filtered =
        targetEdition === 'all' ? entries : entries.filter((e) => e.edition === targetEdition);
      const header = [
        '记录ID',
        '方案版本',
        '版本名称',
        '对应页码',
        '页面标题',
        '修改意见内容',
        '提出人',
        '账号',
        '提交端',
        '处理状态',
        '提交时间',
      ];
      const rows = filtered.map((item) => [
        item.id,
        item.edition,
        item.editionName,
        item.slideRef,
        item.slideTitle,
        item.content,
        item.authorName,
        item.authorUsername,
        item.deviceType === 'mobile' ? '手机端' : '电脑端',
        STATUS_LABEL[item.status],
        new Date(item.createdAt).toISOString(),
      ]);

      return (
        '\uFEFF' +
        [header, ...rows].map((cols) => cols.map(escapeCsvCell).join(',')).join('\r\n') +
        '\r\n'
      );
    },
    [entries]
  );

  const exportFeedbackJson = useCallback(
    (targetEdition: DeckEdition | 'all'): string => {
      const filtered =
        targetEdition === 'all' ? entries : entries.filter((e) => e.edition === targetEdition);
      return JSON.stringify(
        {
          version: '1.0',
          exportedAt: new Date().toISOString(),
          edition: targetEdition,
          total: filtered.length,
          entries: filtered.map(({ source: _src, ...rest }) => rest),
        },
        null,
        2
      );
    },
    [entries]
  );

  const downloadFeedbackCsv = useCallback(
    (targetEdition: DeckEdition | 'all', asProjectFile = false) => {
      const csv = exportFeedbackCsv(targetEdition);
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
      const label =
        targetEdition === 'all'
          ? '全部方案汇总'
          : EDITION_META[targetEdition].shortBadge.replace(/\s+/g, '_');
      const a = document.createElement('a');
      a.href = url;
      a.download = asProjectFile ? 'feedback-book.csv' : `方案意见簿_${label}_${dateStr}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    },
    [exportFeedbackCsv]
  );

  const downloadFeedbackJson = useCallback(
    (targetEdition: DeckEdition | 'all') => {
      const json = exportFeedbackJson(targetEdition);
      const blob = new Blob([json], { type: 'application/json;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'feedback-book.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    },
    [exportFeedbackJson]
  );

  const importFeedbackFile = useCallback(
    async (text: string, fileName = ''): Promise<{ imported: number; skipped: number }> => {
      const trimmed = text.trim();
      if (!trimmed) return { imported: 0, skipped: 0 };

      const isJson =
        fileName.toLowerCase().endsWith('.json') ||
        trimmed.startsWith('{') ||
        trimmed.startsWith('[');

      const candidates = isJson
        ? parseEntriesFromJsonText(trimmed, 'local')
        : parseEntriesFromCsvText(trimmed, 'local');

      if (candidates.length === 0) {
        return { imported: 0, skipped: 0 };
      }

      const existingIds = new Set(entries.map((e) => e.id));
      const newItems: FeedbackEntry[] = [];
      let skipped = 0;

      for (const item of candidates) {
        if (existingIds.has(item.id)) {
          skipped += 1;
          continue;
        }
        newItems.push(item);
        existingIds.add(item.id);
      }

      if (newItems.length > 0) {
        // If re-importing previously deleted IDs, un-delete them cleanly
        const importedIds = new Set(newItems.map((i) => i.id));
        setDeletedIds((prev) => {
          const filtered = prev.filter((id) => !importedIds.has(id));
          if (filtered.length !== prev.length) saveDeletedIds(filtered);
          return filtered;
        });
        commitLocalEntries((prev) => [...newItems, ...prev]);
      }

      return { imported: newItems.length, skipped };
    },
    [commitLocalEntries, entries]
  );

  const formatFeedbackText = useCallback((list: FeedbackEntry[]): string => {
    return list
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.slideRef}：${item.content}（${item.authorName} · ${item.editionName} · ${STATUS_LABEL[item.status]}）`
      )
      .join('\n');
  }, []);

  const value = useMemo<FeedbackContextValue>(
    () => ({
      entries,
      projectFileLoaded,
      projectRecordCount: projectEntries.length,
      unsyncedLocalCount,
      reloadProjectFile,
      draftsByEdition,
      setEditionDrafts,
      addDraftItem,
      clearEditionDrafts,
      submitFeedbackBatch,
      sendTestNotificationEmail,
      updateFeedbackStatus,
      updateFeedbackContent,
      deleteFeedbackEntry,
      importFeedbackFile,
      exportFeedbackCsv,
      exportFeedbackJson,
      downloadFeedbackCsv,
      downloadFeedbackJson,
      formatFeedbackText,
    }),
    [
      entries,
      projectFileLoaded,
      projectEntries.length,
      unsyncedLocalCount,
      reloadProjectFile,
      draftsByEdition,
      setEditionDrafts,
      addDraftItem,
      clearEditionDrafts,
      submitFeedbackBatch,
      sendTestNotificationEmail,
      updateFeedbackStatus,
      updateFeedbackContent,
      deleteFeedbackEntry,
      importFeedbackFile,
      exportFeedbackCsv,
      exportFeedbackJson,
      downloadFeedbackCsv,
      downloadFeedbackJson,
      formatFeedbackText,
    ]
  );

  return <FeedbackContext.Provider value={value}>{children}</FeedbackContext.Provider>;
};

export function useFeedback(): FeedbackContextValue {
  const ctx = useContext(FeedbackContext);
  if (!ctx) {
    throw new Error('useFeedback must be used inside FeedbackProvider');
  }
  return ctx;
}
