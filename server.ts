import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type UserRole = 'super_admin' | 'user';

interface StoredUser {
  id: string;
  name: string;
  username: string;
  role: UserRole;
  active: boolean;
  salt: string;
  passwordHash: string;
  createdAt: string;
  createdBy: string;
}

interface PublicUser {
  id: string;
  name: string;
  username: string;
  role: UserRole;
  active: boolean;
  createdAt: string;
  createdBy: string;
}

interface TokenPayload {
  uid: string;
  username: string;
  role: UserRole;
  exp: number;
}

interface AuthenticatedRequest extends Request {
  authUser?: StoredUser;
}

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(__dirname, '.data');
const USERS_FILE = path.resolve(DATA_DIR, 'users.json');
const SESSION_TTL_MS = 12 * 60 * 60 * 1000;
const SESSION_SECRET =
  process.env.AUTH_SESSION_SECRET && process.env.AUTH_SESSION_SECRET.length >= 16
    ? process.env.AUTH_SESSION_SECRET
    : crypto.randomBytes(32).toString('hex');

const USERNAME_PATTERN = /^[a-zA-Z0-9_.-]{3,32}$/;

function hashPassword(password: string, salt?: string): { salt: string; passwordHash: string } {
  const actualSalt = salt ?? crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, actualSalt, 64).toString('hex');
  return { salt: actualSalt, passwordHash: derived };
}

function verifyPassword(password: string, salt: string, expectedHash: string): boolean {
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(expectedHash, 'hex');
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

function buildSeedUsers(): StoredUser[] {
  const overridePwd = process.env.INITIAL_ACCOUNT_PASSWORD;
  const now = '2026-12-26T00:00:00.000Z';

  const makeCreds = (defaultSalt: string, defaultHash: string) => {
    if (overridePwd && overridePwd.length >= 6) {
      return hashPassword(overridePwd);
    }
    return { salt: defaultSalt, passwordHash: defaultHash };
  };

  return [
    {
      id: 'usr-super-zhou',
      name: '周正杨',
      username: '17600950805',
      role: 'super_admin',
      active: true,
      ...makeCreds(
        'aa049beaf45c2d2b3569d8f1d6b25a3a',
        '453d1a8151687d59f8725e2ef34a94dda7a6522bfe34d5ff3b4951e9f10e90e05c502c1b8348d73561264cee2aaabac8bda85d63122168f7010b7c9a895c114f'
      ),
      createdAt: now,
      createdBy: '系统初始化',
    },
    {
      id: 'usr-ma',
      name: '马俊杰',
      username: '13911513719',
      role: 'user',
      active: true,
      ...makeCreds(
        'de93fd19c770f9387ca2b1381f0dc290',
        'f7d259861d59448e4d4c737ad2b3f4e1390d5a72dd4cb5944da1f3036e6c4f203d37a8c7d0c3ae55ae2dbe69cbb62a2e2ddd69ddcf2f49edf8ffd1689ce25c44'
      ),
      createdAt: now,
      createdBy: '周正杨',
    },
    {
      id: 'usr-wanghb',
      name: '王洪博',
      username: '18001173869',
      role: 'user',
      active: true,
      ...makeCreds(
        '446ce27b2f62625c9556abf9ea1f059d',
        'd9a735ebbb0c3781e1c3b2f81822a090ee3fd72b8ef36b8cf5963c26c3858d698dfcf5c4e691699fa47e53a3e148185ac478673b4dcb1af4279d866674f92beb'
      ),
      createdAt: now,
      createdBy: '周正杨',
    },
    {
      id: 'usr-wangg',
      name: '王刚',
      username: '18610066729',
      role: 'user',
      active: true,
      ...makeCreds(
        'c0b390c38b66169bfbbd8c01aa0152e4',
        '6c25144bd7472f2f92136c2f2b1acae53c7e2df0a07249b9bf64b1751b5f8294803268e8e48d4aa75002de8475d04ec95cf19a9bf0f31b4012a6204072eb76fb'
      ),
      createdAt: now,
      createdBy: '周正杨',
    },
    {
      id: 'usr-lim',
      name: '李明',
      username: '18611088682',
      role: 'user',
      active: true,
      ...makeCreds(
        '7980aa0bc00c7451a4967e03fcf4df2e',
        '3ad95863ce9b4fb3b3bac3379d22caeb7584a7f6082a2b7cd9abcf8fa4d9b2bd21822c854b4b2d080e2d26bed6ef4bd1a763f25b051728ffaf83d4d22e17959b'
      ),
      createdAt: now,
      createdBy: '周正杨',
    },
  ];
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function saveUsers(users: StoredUser[]): void {
  ensureDataDir();
  const tmpFile = path.resolve(DATA_DIR, `users.${crypto.randomUUID()}.tmp`);
  fs.writeFileSync(tmpFile, JSON.stringify(users, null, 2), { encoding: 'utf8', mode: 0o600 });
  fs.renameSync(tmpFile, USERS_FILE);
}

function loadUsers(): StoredUser[] {
  ensureDataDir();
  if (!fs.existsSync(USERS_FILE)) {
    const seeded = buildSeedUsers();
    saveUsers(seeded);
    return seeded;
  }
  try {
    const raw = fs.readFileSync(USERS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as StoredUser[];
    }
  } catch {
    // Fall back to seed users if file is corrupted
  }
  const seeded = buildSeedUsers();
  saveUsers(seeded);
  return seeded;
}

function toPublicUser(user: StoredUser): PublicUser {
  return {
    id: user.id,
    name: user.name,
    username: user.username,
    role: user.role,
    active: user.active,
    createdAt: user.createdAt,
    createdBy: user.createdBy,
  };
}

function signToken(payload: TokenPayload): string {
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyToken(token: string): TokenPayload | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  const sigBuf = Buffer.from(sig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as TokenPayload;
    if (
      typeof payload.uid !== 'string' ||
      typeof payload.username !== 'string' ||
      typeof payload.exp !== 'number' ||
      Date.now() > payload.exp
    ) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

// In-memory brute-force protection for login attempts
const loginAttempts = new Map<string, { count: number; resetAt: number }>();
const MAX_LOGIN_ATTEMPTS = 12;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const entry = loginAttempts.get(key);
  if (!entry) return false;
  if (now > entry.resetAt) {
    loginAttempts.delete(key);
    return false;
  }
  return entry.count >= MAX_LOGIN_ATTEMPTS;
}

function recordFailedLogin(key: string): void {
  const now = Date.now();
  const entry = loginAttempts.get(key);
  if (!entry || now > entry.resetAt) {
    loginAttempts.set(key, { count: 1, resetAt: now + LOGIN_WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

function clearLoginAttempts(key: string): void {
  loginAttempts.delete(key);
}

let usersCache: StoredUser[] = loadUsers();

function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    res.status(401).json({ error: '请先登录后再操作。' });
    return;
  }
  const token = header.slice('Bearer '.length).trim();
  const payload = verifyToken(token);
  if (!payload) {
    res.status(401).json({ error: '登录会话已过期或无效，请重新登录。' });
    return;
  }
  const user = usersCache.find((u) => u.id === payload.uid && u.username === payload.username);
  if (!user || !user.active) {
    res.status(403).json({ error: '该账号已被停用或不存在，请联系超级管理员。' });
    return;
  }
  req.authUser = user;
  next();
}

function requireSuperAdmin(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  if (!req.authUser || req.authUser.role !== 'super_admin') {
    res.status(403).json({ error: '仅超级管理员可执行账号管理操作。' });
    return;
  }
  next();
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  // Auth Routes
  app.post('/api/auth/login', (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown> | null;
    const rawUsername = typeof body?.username === 'string' ? body.username.trim() : '';
    const rawPassword = typeof body?.password === 'string' ? body.password : '';

    if (!rawUsername || !rawPassword) {
      res.status(400).json({ error: '请输入用户名（手机号）和密码。' });
      return;
    }

    const rateKey = `${req.ip || 'unknown'}:${rawUsername}`;
    if (isRateLimited(rateKey)) {
      res.status(429).json({ error: '登录尝试过于频繁，请 15 分钟后再试。' });
      return;
    }

    const user = usersCache.find((u) => u.username === rawUsername);
    if (!user || !verifyPassword(rawPassword, user.salt, user.passwordHash)) {
      recordFailedLogin(rateKey);
      res.status(401).json({ error: '用户名或密码错误，仅超级管理员开通的账号可登录下载。' });
      return;
    }

    if (!user.active) {
      res.status(403).json({ error: '该账号已被停用，请联系超级管理员周正杨重新启用。' });
      return;
    }

    clearLoginAttempts(rateKey);
    const token = signToken({
      uid: user.id,
      username: user.username,
      role: user.role,
      exp: Date.now() + SESSION_TTL_MS,
    });

    res.json({
      token,
      user: toPublicUser(user),
    });
  });

  app.get('/api/auth/me', requireAuth, (req: AuthenticatedRequest, res: Response) => {
    res.json({ user: toPublicUser(req.authUser!) });
  });

  app.post('/api/auth/verify-download', requireAuth, (req: AuthenticatedRequest, res: Response) => {
    res.json({
      authorized: true,
      user: toPublicUser(req.authUser!),
      verifiedAt: new Date().toISOString(),
    });
  });

  app.post('/api/auth/change-password', requireAuth, (req: AuthenticatedRequest, res: Response) => {
    const body = req.body as Record<string, unknown> | null;
    const currentPassword = typeof body?.currentPassword === 'string' ? body.currentPassword : '';
    const newPassword = typeof body?.newPassword === 'string' ? body.newPassword : '';

    if (!currentPassword || !newPassword) {
      res.status(400).json({ error: '请输入当前密码和新密码。' });
      return;
    }
    if (newPassword.length < 6 || newPassword.length > 64) {
      res.status(400).json({ error: '新密码长度需在 6–64 位之间。' });
      return;
    }

    const user = req.authUser!;
    if (!verifyPassword(currentPassword, user.salt, user.passwordHash)) {
      res.status(401).json({ error: '当前密码验证失败。' });
      return;
    }

    const nextCreds = hashPassword(newPassword);
    user.salt = nextCreds.salt;
    user.passwordHash = nextCreds.passwordHash;
    saveUsers(usersCache);

    res.json({ ok: true });
  });

  // Super Admin Account Management Routes
  app.get('/api/admin/users', requireAuth, requireSuperAdmin, (_req: AuthenticatedRequest, res: Response) => {
    res.json({
      users: usersCache.map(toPublicUser),
    });
  });

  app.post('/api/admin/users', requireAuth, requireSuperAdmin, (req: AuthenticatedRequest, res: Response) => {
    const body = req.body as Record<string, unknown> | null;
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const username = typeof body?.username === 'string' ? body.username.trim() : '';
    const password = typeof body?.password === 'string' ? body.password : '';

    if (!name || name.length > 30) {
      res.status(400).json({ error: '请输入姓名（1–30 个字符）。' });
      return;
    }
    if (!USERNAME_PATTERN.test(username)) {
      res.status(400).json({ error: '用户名/手机号需为 3–32 位数字、字母或下划线。' });
      return;
    }
    if (password.length < 6 || password.length > 64) {
      res.status(400).json({ error: '初始密码长度需在 6–64 位之间。' });
      return;
    }
    if (usersCache.some((u) => u.username === username)) {
      res.status(409).json({ error: `账号 ${username} 已存在，请更换用户名或手机号。` });
      return;
    }

    const creds = hashPassword(password);
    const created: StoredUser = {
      id: `usr-${crypto.randomUUID().slice(0, 8)}`,
      name,
      username,
      role: 'user',
      active: true,
      salt: creds.salt,
      passwordHash: creds.passwordHash,
      createdAt: new Date().toISOString(),
      createdBy: req.authUser!.name,
    };

    usersCache = [...usersCache, created];
    saveUsers(usersCache);

    res.status(201).json({
      user: toPublicUser(created),
      users: usersCache.map(toPublicUser),
    });
  });

  app.patch('/api/admin/users/:id', requireAuth, requireSuperAdmin, (req: AuthenticatedRequest, res: Response) => {
    const targetId = String(req.params.id || '');
    const target = usersCache.find((u) => u.id === targetId);
    if (!target) {
      res.status(404).json({ error: '未找到指定账号。' });
      return;
    }

    const body = req.body as Record<string, unknown> | null;

    if (typeof body?.active === 'boolean') {
      if (target.role === 'super_admin' && !body.active) {
        res.status(400).json({ error: '无法停用超级管理员账号。' });
        return;
      }
      target.active = body.active;
    }

    if (typeof body?.newPassword === 'string' && body.newPassword.length > 0) {
      if (body.newPassword.length < 6 || body.newPassword.length > 64) {
        res.status(400).json({ error: '重置密码长度需在 6–64 位之间。' });
        return;
      }
      const nextCreds = hashPassword(body.newPassword);
      target.salt = nextCreds.salt;
      target.passwordHash = nextCreds.passwordHash;
    }

    if (typeof body?.name === 'string' && body.name.trim().length > 0) {
      const trimmed = body.name.trim();
      if (trimmed.length > 30) {
        res.status(400).json({ error: '姓名长度不能超过 30 个字符。' });
        return;
      }
      target.name = trimmed;
    }

    saveUsers(usersCache);
    res.json({
      user: toPublicUser(target),
      users: usersCache.map(toPublicUser),
    });
  });

  app.delete('/api/admin/users/:id', requireAuth, requireSuperAdmin, (req: AuthenticatedRequest, res: Response) => {
    const targetId = String(req.params.id || '');
    const target = usersCache.find((u) => u.id === targetId);
    if (!target) {
      res.status(404).json({ error: '未找到指定账号。' });
      return;
    }
    if (target.role === 'super_admin' || target.id === req.authUser!.id) {
      res.status(400).json({ error: '无法删除超级管理员账号。' });
      return;
    }

    usersCache = usersCache.filter((u) => u.id !== targetId);
    saveUsers(usersCache);

    res.json({
      ok: true,
      users: usersCache.map(toPublicUser),
    });
  });

  // Mount Vite middleware in development or serve built dist/ in production
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
