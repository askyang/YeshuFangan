import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import {
  BUILT_IN_AUTHORIZED_USERS,
  hashPasswordAsync,
  verifyPasswordAsync,
  type EncryptedUserRecord,
  type UserRole,
} from '../data/authorizedUsers';

export type { UserRole };

export interface AuthUser {
  id: string;
  name: string;
  username: string;
  role: UserRole;
  active: boolean;
  createdAt: string;
  createdBy: string;
}

interface CreateUserInput {
  name: string;
  username: string;
  password: string;
}

interface UpdateUserInput {
  active?: boolean;
  newPassword?: string;
  name?: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isSuperAdmin: boolean;
  login: (username: string, password: string) => Promise<AuthUser>;
  logout: () => void;
  verifyDownload: () => Promise<boolean>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<void>;
  fetchUsers: () => Promise<AuthUser[]>;
  createUser: (input: CreateUserInput) => Promise<AuthUser[]>;
  updateUser: (id: string, input: UpdateUserInput) => Promise<AuthUser[]>;
  deleteUser: (id: string) => Promise<AuthUser[]>;
  exportEncryptedUsersSnippet: () => string;
}

const USERS_STORAGE_KEY = 'embodied_ppt_encrypted_users_v3';
const USERNAME_PATTERN = /^[a-zA-Z0-9_.-]{3,32}$/;

const AuthContext = createContext<AuthContextValue | null>(null);

function toPublicUser(rec: EncryptedUserRecord): AuthUser {
  return {
    id: rec.id,
    name: rec.name,
    username: rec.username,
    role: rec.role,
    active: rec.active,
    createdAt: rec.createdAt,
    createdBy: rec.createdBy,
  };
}

function loadEncryptedRoster(): EncryptedUserRecord[] {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    if (!raw) {
      return BUILT_IN_AUTHORIZED_USERS.map((u) => ({ ...u }));
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return BUILT_IN_AUTHORIZED_USERS.map((u) => ({ ...u }));
    }
    const valid = parsed.filter(
      (item): item is EncryptedUserRecord =>
        item &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        typeof item.username === 'string' &&
        typeof item.salt === 'string' &&
        typeof item.passwordHash === 'string'
    );
    // Ensure all built-in accounts exist (preserving any admin overrides by username)
    const byUsername = new Map<string, EncryptedUserRecord>();
    for (const base of BUILT_IN_AUTHORIZED_USERS) {
      byUsername.set(base.username, { ...base });
    }
    for (const saved of valid) {
      byUsername.set(saved.username, saved);
    }
    return Array.from(byUsername.values());
  } catch {
    return BUILT_IN_AUTHORIZED_USERS.map((u) => ({ ...u }));
  }
}

function persistEncryptedRoster(records: EncryptedUserRecord[]): void {
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage quota errors
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Active login session is kept ONLY in React memory (never persisted as a token in storage)
  const [roster, setRoster] = useState<EncryptedUserRecord[]>(() => loadEncryptedRoster());
  const [user, setUser] = useState<AuthUser | null>(null);

  const commitRoster = useCallback((next: EncryptedUserRecord[]) => {
    setRoster(next);
    persistEncryptedRoster(next);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const login = useCallback(
    async (username: string, password: string): Promise<AuthUser> => {
      const trimmedUser = username.trim();
      if (!trimmedUser || !password) {
        throw new Error('请输入用户名（手机号）和密码。');
      }

      const currentRoster = loadEncryptedRoster();
      setRoster(currentRoster);

      const matched = currentRoster.find((u) => u.username === trimmedUser);
      if (!matched) {
        throw new Error('用户名或密码错误，仅超级管理员开通的账号可登录下载。');
      }

      const ok = await verifyPasswordAsync(password, matched.salt, matched.passwordHash);
      if (!ok) {
        throw new Error('用户名或密码错误，仅超级管理员开通的账号可登录下载。');
      }

      if (!matched.active) {
        throw new Error('该账号已被停用，请联系超级管理员周正杨重新启用。');
      }

      const publicUser = toPublicUser(matched);
      setUser(publicUser);
      return publicUser;
    },
    []
  );

  const verifyDownload = useCallback(async (): Promise<boolean> => {
    if (!user) return false;
    const currentRoster = loadEncryptedRoster();
    const live = currentRoster.find((u) => u.id === user.id && u.username === user.username);
    if (!live || !live.active) {
      setUser(null);
      throw new Error('当前账号已停用或登录已失效，请重新登录。');
    }
    setUser(toPublicUser(live));
    return true;
  }, [user]);

  const changePassword = useCallback(
    async (currentPassword: string, newPassword: string): Promise<void> => {
      if (!user) {
        throw new Error('请先登录后再修改密码。');
      }
      if (!currentPassword || !newPassword) {
        throw new Error('请输入当前密码和新密码。');
      }
      if (newPassword.length < 6 || newPassword.length > 64) {
        throw new Error('新密码长度需在 6–64 位之间。');
      }

      const currentRoster = loadEncryptedRoster();
      const target = currentRoster.find((u) => u.id === user.id);
      if (!target) {
        throw new Error('未找到当前账号记录。');
      }

      const ok = await verifyPasswordAsync(currentPassword, target.salt, target.passwordHash);
      if (!ok) {
        throw new Error('当前密码验证失败。');
      }

      const nextCreds = await hashPasswordAsync(newPassword);
      const nextRoster = currentRoster.map((u) =>
        u.id === target.id
          ? { ...u, salt: nextCreds.salt, passwordHash: nextCreds.passwordHash }
          : u
      );
      commitRoster(nextRoster);
    },
    [commitRoster, user]
  );

  const requireSuperAdmin = useCallback((): AuthUser => {
    if (!user || user.role !== 'super_admin') {
      throw new Error('仅超级管理员可执行账号管理操作。');
    }
    return user;
  }, [user]);

  const fetchUsers = useCallback(async (): Promise<AuthUser[]> => {
    requireSuperAdmin();
    const currentRoster = loadEncryptedRoster();
    setRoster(currentRoster);
    return currentRoster.map(toPublicUser);
  }, [requireSuperAdmin]);

  const createUser = useCallback(
    async (input: CreateUserInput): Promise<AuthUser[]> => {
      const admin = requireSuperAdmin();
      const name = input.name.trim();
      const username = input.username.trim();
      const password = input.password;

      if (!name || name.length > 30) {
        throw new Error('请输入姓名（1–30 个字符）。');
      }
      if (!USERNAME_PATTERN.test(username)) {
        throw new Error('用户名/手机号需为 3–32 位数字、字母或下划线。');
      }
      if (password.length < 6 || password.length > 64) {
        throw new Error('初始密码长度需在 6–64 位之间。');
      }

      const currentRoster = loadEncryptedRoster();
      if (currentRoster.some((u) => u.username === username)) {
        throw new Error(`账号 ${username} 已存在，请更换用户名或手机号。`);
      }

      const creds = await hashPasswordAsync(password);
      const created: EncryptedUserRecord = {
        id: `usr-${Date.now().toString(36)}`,
        name,
        username,
        role: 'user',
        active: true,
        salt: creds.salt,
        passwordHash: creds.passwordHash,
        createdAt: new Date().toISOString(),
        createdBy: admin.name,
      };

      const nextRoster = [...currentRoster, created];
      commitRoster(nextRoster);
      return nextRoster.map(toPublicUser);
    },
    [commitRoster, requireSuperAdmin]
  );

  const updateUser = useCallback(
    async (id: string, input: UpdateUserInput): Promise<AuthUser[]> => {
      requireSuperAdmin();
      const currentRoster = loadEncryptedRoster();
      const target = currentRoster.find((u) => u.id === id);
      if (!target) {
        throw new Error('未找到指定账号。');
      }

      if (typeof input.active === 'boolean' && target.role === 'super_admin' && !input.active) {
        throw new Error('无法停用超级管理员账号。');
      }

      let nextSalt = target.salt;
      let nextHash = target.passwordHash;
      if (typeof input.newPassword === 'string' && input.newPassword.length > 0) {
        if (input.newPassword.length < 6 || input.newPassword.length > 64) {
          throw new Error('重置密码长度需在 6–64 位之间。');
        }
        const creds = await hashPasswordAsync(input.newPassword);
        nextSalt = creds.salt;
        nextHash = creds.passwordHash;
      }

      let nextName = target.name;
      if (typeof input.name === 'string' && input.name.trim().length > 0) {
        const trimmed = input.name.trim();
        if (trimmed.length > 30) {
          throw new Error('姓名长度不能超过 30 个字符。');
        }
        nextName = trimmed;
      }

      const nextRoster = currentRoster.map((u) =>
        u.id === id
          ? {
              ...u,
              name: nextName,
              active: typeof input.active === 'boolean' ? input.active : u.active,
              salt: nextSalt,
              passwordHash: nextHash,
            }
          : u
      );
      commitRoster(nextRoster);
      return nextRoster.map(toPublicUser);
    },
    [commitRoster, requireSuperAdmin]
  );

  const deleteUser = useCallback(
    async (id: string): Promise<AuthUser[]> => {
      const admin = requireSuperAdmin();
      const currentRoster = loadEncryptedRoster();
      const target = currentRoster.find((u) => u.id === id);
      if (!target) {
        throw new Error('未找到指定账号。');
      }
      if (target.role === 'super_admin' || target.id === admin.id) {
        throw new Error('无法删除超级管理员账号。');
      }

      const nextRoster = currentRoster.filter((u) => u.id !== id);
      commitRoster(nextRoster);
      return nextRoster.map(toPublicUser);
    },
    [commitRoster, requireSuperAdmin]
  );

  const exportEncryptedUsersSnippet = useCallback((): string => {
    const currentRoster = roster.length > 0 ? roster : loadEncryptedRoster();
    return `export const BUILT_IN_AUTHORIZED_USERS: EncryptedUserRecord[] = ${JSON.stringify(
      currentRoster,
      null,
      2
    )};`;
  }, [roster]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isSuperAdmin: Boolean(user && user.role === 'super_admin'),
      login,
      logout,
      verifyDownload,
      changePassword,
      fetchUsers,
      createUser,
      updateUser,
      deleteUser,
      exportEncryptedUsersSnippet,
    }),
    [
      changePassword,
      createUser,
      deleteUser,
      exportEncryptedUsersSnippet,
      fetchUsers,
      login,
      logout,
      updateUser,
      user,
      verifyDownload,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
