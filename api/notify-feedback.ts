import type { IncomingMessage, ServerResponse } from 'node:http';
import nodemailer from 'nodemailer';

type DeckEdition = 'xiongan' | 'xiongan-exec' | 'chongqing' | 'university';

interface NotifyFeedbackItem {
  id?: string;
  slideRef?: string;
  slideTitle?: string;
  content?: string;
  createdAt?: string;
}

interface NotifyRequestBody {
  edition?: string;
  editionName?: string;
  authorName?: string;
  authorUsername?: string;
  deviceType?: string;
  items?: NotifyFeedbackItem[];
  isTest?: boolean;
}

interface VercelRequest extends IncomingMessage {
  body?: unknown;
}

interface VercelResponse extends ServerResponse {
  status?: (code: number) => VercelResponse;
  json?: (payload: unknown) => void;
}

const VALID_EDITIONS = new Set<DeckEdition>(['xiongan', 'xiongan-exec', 'chongqing', 'university']);
const EDITION_LABELS: Record<DeckEdition, string> = {
  xiongan: '雄安标准版 V3.2',
  'xiongan-exec': '雄安精简版 V3.3',
  chongqing: '重庆专版 V3.2',
  university: '雄安高校版 V1.1',
};

const EMAIL_REGEX = /^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]+$/;

// Lightweight per-IP rate limit within warm serverless instance (10 sends / 10 min)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const prev = (ipHits.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (prev.length >= RATE_MAX_REQUESTS) {
    ipHits.set(ip, prev);
    return true;
  }
  prev.push(now);
  ipHits.set(ip, prev);
  if (ipHits.size > 500) {
    for (const [key, list] of ipHits.entries()) {
      const fresh = list.filter((ts) => now - ts < RATE_WINDOW_MS);
      if (fresh.length === 0) ipHits.delete(key);
      else ipHits.set(key, fresh);
    }
  }
  return false;
}

function sendJson(res: VercelResponse, statusCode: number, payload: Record<string, unknown>): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

function stripHeaderControls(value: string, maxLen: number): string {
  return value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLen);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeSlideRef(raw: unknown): string {
  const str = typeof raw === 'string' ? raw.trim().toUpperCase() : '';
  if (!str || str === '全案' || str === 'ALL') return '全案';
  const match = str.match(/^P?(\d{1,2})$/);
  if (match) {
    const num = Math.max(1, Math.min(99, parseInt(match[1], 10)));
    return `P${String(num).padStart(2, '0')}`;
  }
  return '全案';
}

function escapeCsvCell(value: string): string {
  let str = String(value ?? '');
  // Neutralize spreadsheet formula prefixes while keeping regular text intact
  if (/^[=+\-@]/.test(str)) {
    str = `'${str}`;
  }
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function formatBeijingTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat('zh-CN', {
      timeZone: 'Asia/Shanghai',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

async function readJsonBody(req: VercelRequest): Promise<NotifyRequestBody | null> {
  if (req.body && typeof req.body === 'object') {
    return req.body as NotifyRequestBody;
  }
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body) as NotifyRequestBody;
    } catch {
      return null;
    }
  }
  return await new Promise((resolve) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;
    const MAX_BYTES = 128 * 1024; // 128 KB max payload
    req.on('data', (chunk: Buffer) => {
      totalBytes += chunk.length;
      if (totalBytes <= MAX_BYTES) {
        chunks.push(chunk);
      }
    });
    req.on('end', () => {
      if (totalBytes > MAX_BYTES) {
        resolve(null);
        return;
      }
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(text ? (JSON.parse(text) as NotifyRequestBody) : null);
      } catch {
        resolve(null);
      }
    });
    req.on('error', () => resolve(null));
  });
}

function isOriginAllowed(req: VercelRequest): boolean {
  const origin = req.headers.origin;
  if (!origin) return true; // Same-origin or server-to-server requests without Origin header
  const host = (req.headers['x-forwarded-host'] || req.headers.host || '').toString().toLowerCase();
  if (!host) return false;
  try {
    const parsed = new URL(origin);
    return parsed.host.toLowerCase() === host;
  } catch {
    return false;
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { ok: false, code: 'METHOD_NOT_ALLOWED', message: '仅支持 POST 请求' });
    return;
  }

  if (!isOriginAllowed(req)) {
    sendJson(res, 403, { ok: false, code: 'FORBIDDEN_ORIGIN', message: '拒绝跨站请求' });
    return;
  }

  if (req.headers['x-requested-with'] !== 'fetch') {
    sendJson(res, 400, { ok: false, code: 'MISSING_HEADER', message: '缺少必要请求头' });
    return;
  }

  const rawIp = (
    req.headers['x-forwarded-for']?.toString().split(',')[0] ||
    req.socket?.remoteAddress ||
    'unknown'
  ).trim();
  if (isRateLimited(rawIp)) {
    sendJson(res, 429, {
      ok: false,
      code: 'RATE_LIMITED',
      message: '发信频率过高，请稍后再试',
    });
    return;
  }

  // Read SMTP secrets strictly from server-side environment variables
  const smtpHost = (process.env.SMTP_HOST || 'smtp.163.com').trim();
  const smtpPort = Number(process.env.SMTP_PORT || '465');
  const smtpUser = (process.env.SMTP_USER || '').trim();
  const smtpPass = (process.env.SMTP_PASS || '').trim();
  const rawRecipients = (process.env.NOTIFY_TO_EMAIL || '').trim();

  if (!smtpUser || !smtpPass || !rawRecipients) {
    sendJson(res, 503, {
      ok: false,
      code: 'SMTP_NOT_CONFIGURED',
      message: '尚未在 Vercel 环境变量中配置 163 SMTP 或收件邮箱',
    });
    return;
  }

  const recipients = rawRecipients
    .split(/[,;，；\s]+/)
    .map((addr) => addr.trim())
    .filter((addr) => EMAIL_REGEX.test(addr));

  if (recipients.length === 0) {
    sendJson(res, 503, {
      ok: false,
      code: 'INVALID_RECIPIENT_CONFIG',
      message: '环境变量 NOTIFY_TO_EMAIL 格式不正确',
    });
    return;
  }

  const body = await readJsonBody(req);
  if (!body || typeof body !== 'object') {
    sendJson(res, 400, { ok: false, code: 'INVALID_JSON', message: '请求体格式无效' });
    return;
  }

  const isTest = body.isTest === true;
  const edition: DeckEdition =
    typeof body.edition === 'string' && VALID_EDITIONS.has(body.edition as DeckEdition)
      ? (body.edition as DeckEdition)
      : 'xiongan';

  const editionName = stripHeaderControls(
    typeof body.editionName === 'string' && body.editionName.trim()
      ? body.editionName
      : EDITION_LABELS[edition],
    64
  );

  const authorName = stripHeaderControls(
    typeof body.authorName === 'string' && body.authorName.trim() ? body.authorName : '团队成员',
    40
  );
  const authorUsername = stripHeaderControls(
    typeof body.authorUsername === 'string' && /^[a-zA-Z0-9_.\-]+$/.test(body.authorUsername)
      ? body.authorUsername
      : 'member',
    40
  );
  const deviceLabel = body.deviceType === 'mobile' ? '手机端' : '电脑端';
  const nowIso = new Date().toISOString();
  const beijingNow = formatBeijingTime(nowIso);

  const rawItems = Array.isArray(body.items) ? body.items : [];
  const cleanedItems = rawItems
    .slice(0, 50)
    .map((item, idx) => ({
      id:
        typeof item?.id === 'string' && /^[a-zA-Z0-9_\-]{3,64}$/.test(item.id)
          ? item.id
          : `fb-${Date.now().toString(36)}-${idx + 1}`,
      slideRef: normalizeSlideRef(item?.slideRef),
      slideTitle: stripHeaderControls(
        typeof item?.slideTitle === 'string' ? item.slideTitle : '',
        120
      ),
      content: typeof item?.content === 'string' ? item.content.trim().slice(0, 1000) : '',
      createdAt:
        typeof item?.createdAt === 'string' && !Number.isNaN(new Date(item.createdAt).getTime())
          ? item.createdAt
          : nowIso,
    }))
    .filter((item) => item.content.length > 0);

  if (!isTest && cleanedItems.length === 0) {
    sendJson(res, 400, { ok: false, code: 'EMPTY_ITEMS', message: '至少需要 1 条有效修改意见' });
    return;
  }

  const finalItems =
    isTest && cleanedItems.length === 0
      ? [
          {
            id: `fb-test-${Date.now().toString(36)}`,
            slideRef: 'P01',
            slideTitle: '系统发信测试',
            content: '这是一条来自管理员后台的 163 SMTP 邮件提醒测试消息，收到即代表配置成功。',
            createdAt: nowIso,
          },
        ]
      : cleanedItems;

  const uniqueRefs = Array.from(new Set(finalItems.map((i) => i.slideRef)));
  const refSummary =
    uniqueRefs.length <= 4 ? uniqueRefs.join('/') : `${uniqueRefs.slice(0, 3).join('/')}等${uniqueRefs.length}页`;

  const subject = isTest
    ? `【邮件提醒测试】具身智能训练场意见通知已联通（${editionName}）`
    : `【修改意见】${editionName} · ${authorName}提交 ${finalItems.length} 条（${refSummary}）`;

  // Plain-text version (clean preview in QQ Mail / WeChat / Gmail mobile notifications)
  const textLines = [
    isTest ? '【具身智能训练场 · 邮件提醒测试】' : '【具身智能训练场 · 收到新的修改意见】',
    `所属方案：${editionName}`,
    `提交成员：${authorName}（${authorUsername} · ${deviceLabel}）`,
    `提交时间：${beijingNow}（北京时间）`,
    `本次条数：共 ${finalItems.length} 条`,
    '',
    '---------- 意见清单 ----------',
    ...finalItems.map(
      (item, idx) =>
        `${idx + 1}. ${item.slideRef}${item.slideTitle ? `（${item.slideTitle}）` : ''}：${item.content}`
    ),
    '',
    '提示：本邮件附带标准 UTF-8 CSV 文件，可在管理员后台「意见簿 -> 导入合并 CSV」一键汇入总表。',
  ];

  // Escaped HTML email table (safe against XSS/HTML injection)
  const htmlRows = finalItems
    .map(
      (item, idx) => `
      <tr>
        <td style="padding:10px 12px;border-bottom:1px solid #E2E8F0;font-family:monospace;font-weight:700;color:#2B50D8;vertical-align:top;width:36px;">${idx + 1}.</td>
        <td style="padding:10px 12px;border-bottom:1px solid #E2E8F0;font-family:monospace;font-weight:700;color:#E66F33;white-space:nowrap;vertical-align:top;width:82px;">${escapeHtml(item.slideRef)}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #E2E8F0;color:#1B2446;line-height:1.6;vertical-align:top;">
          <div style="font-size:14px;word-break:break-word;">${escapeHtml(item.content).replace(/\r?\n/g, '<br/>')}</div>
          ${item.slideTitle ? `<div style="margin-top:4px;font-size:11.5px;color:#64748B;">页面：${escapeHtml(item.slideTitle)}</div>` : ''}
        </td>
      </tr>`
    )
    .join('');

  const html = `<!doctype html>
<html lang="zh-CN">
<body style="margin:0;padding:24px;background:#F4F6FA;font-family:-apple-system,BlinkMacSystemFont,'PingFang SC','Microsoft YaHei',sans-serif;color:#1B2446;">
  <div style="max-width:680px;margin:0 auto;background:#FFFFFF;border:1px solid #D9E1EE;border-radius:6px;overflow:hidden;">
    <div style="height:4px;background:#2B50D8;"></div>
    <div style="padding:20px 24px;border-bottom:1px solid #E2E8F0;background:#141D40;color:#FFFFFF;">
      <div style="font-size:11px;letter-spacing:1.2px;color:#A8BFFA;margin-bottom:4px;">具身智能训练场 · 在线方案审阅系统</div>
      <div style="font-size:18px;font-weight:700;">${escapeHtml(isTest ? '邮件提醒连通性测试成功' : `收到 ${authorName} 的 ${finalItems.length} 条修改意见`)}</div>
    </div>

    <div style="padding:18px 24px;background:#F8FAFC;border-bottom:1px solid #E2E8F0;font-size:13px;line-height:1.8;color:#334155;">
      <div><strong>所属方案：</strong>${escapeHtml(editionName)}</div>
      <div><strong>提交成员：</strong>${escapeHtml(authorName)}（${escapeHtml(authorUsername)} · ${escapeHtml(deviceLabel)}）</div>
      <div><strong>提交时间：</strong>${escapeHtml(beijingNow)}</div>
    </div>

    <div style="padding:16px 24px 20px;">
      <table style="width:100%;border-collapse:collapse;font-size:13.5px;">
        <thead>
          <tr style="background:#F1F5F9;color:#475569;text-align:left;font-size:12px;">
            <th style="padding:8px 12px;border-bottom:1px solid #CBD5E1;">#</th>
            <th style="padding:8px 12px;border-bottom:1px solid #CBD5E1;">页码</th>
            <th style="padding:8px 12px;border-bottom:1px solid #CBD5E1;">修改意见内容</th>
          </tr>
        </thead>
        <tbody>
          ${htmlRows}
        </tbody>
      </table>

      <div style="margin-top:16px;padding:12px 14px;background:#FFF8F4;border:1px solid #F5D8C8;border-radius:4px;font-size:12px;color:#9A3412;line-height:1.6;">
        附件已自动打包为标准 <strong>CSV 意见文件</strong>，您可在管理员后台「意见簿 → 导入合并 CSV / JSON」一键导入汇总，或直接用 Excel / WPS 打开查看。
      </div>
    </div>
  </div>
</body>
</html>`;

  // Generate matching 11-column CSV attachment (compatible with Admin Console CSV importer)
  const csvHeader = [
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
  const csvRows = finalItems.map((item) => [
    item.id,
    edition,
    editionName,
    item.slideRef,
    item.slideTitle,
    item.content,
    authorName,
    authorUsername,
    deviceLabel,
    '待处理',
    item.createdAt,
  ]);
  const csvContent =
    '\uFEFF' +
    [csvHeader, ...csvRows].map((cols) => cols.map(escapeCsvCell).join(',')).join('\r\n') +
    '\r\n';

  const dateSlug = nowIso.slice(0, 10).replace(/-/g, '');
  const csvFilename = `feedback_${edition}_${dateSlug}_${authorUsername}.csv`;

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number.isFinite(smtpPort) && smtpPort > 0 ? smtpPort : 465,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
      connectionTimeout: 10000,
      greetingTimeout: 8000,
      socketTimeout: 12000,
    });

    await transporter.sendMail({
      // NetEase 163 SMTP requires `from` address to exactly equal `SMTP_USER`
      from: `"具身智能训练场意见通知" <${smtpUser}>`,
      to: recipients.join(', '),
      subject,
      text: textLines.join('\n'),
      html,
      attachments: [
        {
          filename: csvFilename,
          content: csvContent,
          contentType: 'text/csv; charset=utf-8',
        },
      ],
    });

    sendJson(res, 200, {
      ok: true,
      recipientCount: recipients.length,
      itemCount: finalItems.length,
      message: isTest
        ? `测试邮件已发送至 ${recipients.length} 个收件邮箱，请查收！`
        : '修改意见已同步邮件通知管理员',
    });
  } catch (err) {
    const errCode =
      typeof err === 'object' && err !== null && 'responseCode' in err
        ? String((err as { responseCode?: unknown }).responseCode)
        : 'SMTP_SEND_ERROR';
    // Never log SMTP_PASS or raw auth headers
    console.error('[notify-feedback] SMTP delivery failed:', errCode);
    sendJson(res, 502, {
      ok: false,
      code: 'SMTP_DELIVERY_FAILED',
      message: '邮件发送失败，请检查 Vercel 中的 163 邮箱地址与授权密码是否正确',
    });
  }
}
