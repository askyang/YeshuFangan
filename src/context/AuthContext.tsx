import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

export type UserRole = 'super_admin' | 'user';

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
}

const AuthContext = createContext<AuthContextValue | null>(null);

async function parseJsonResponse<T>(res: Response): Promise<T> {
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) {
    throw new Error(data.error || `请求失败（HTTP ${res.status}）`);
  }
  return data;
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Bearer token is intentionally stored ONLY in React memory (never localStorage/sessionStorage)
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);

  const authHeaders = useCallback(
    (explicitToken?: string | null): Record<string, string> => {
      const activeToken = explicitToken ?? token;
      return activeToken
        ? {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${activeToken}`,
          }
        : {
            'Content-Type': 'application/json',
          };
    },
    [token]
  );

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
  }, []);

  const login = useCallback(async (username: string, password: string): Promise<AuthUser> => {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: username.trim(), password }),
    });
    const data = await parseJsonResponse<{ token: string; user: AuthUser }>(res);
    setToken(data.token);
    setUser(data.user);
    return data.user;
  }, []);

  const verifyDownload = useCallback(async (): Promise<boolean> => {
    if (!token) return false;
    const res = await fetch('/api/auth/verify-download', {
      method: 'POST',
      headers: authHeaders(token),
    });
    if (res.status === 401 || res.status === 403) {
      logout();
      const errData = (await res.json().catch(() => ({}))) as { error?: string };
      throw new Error(errData.error || '登录状态已失效，请重新登录。');
    }
    const data = await parseJsonResponse<{ authorized: boolean; user: AuthUser }>(res);
    if (data.user) {
      setUser(data.user);
    }
    return Boolean(data.authorized);
  }, [authHeaders, logout, token]);

  const changePassword = useCallback(
    async (currentPassword: string, newPassword: string): Promise<void> => {
      const res = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      if (res.status === 401 && !currentPassword) {
        logout();
      }
      await parseJsonResponse<{ ok: boolean }>(res);
    },
    [authHeaders, logout]
  );

  const fetchUsers = useCallback(async (): Promise<AuthUser[]> => {
    const res = await fetch('/api/admin/users', {
      method: 'GET',
      headers: authHeaders(),
    });
    if (res.status === 401) {
      logout();
    }
    const data = await parseJsonResponse<{ users: AuthUser[] }>(res);
    return data.users;
  }, [authHeaders, logout]);

  const createUser = useCallback(
    async (input: CreateUserInput): Promise<AuthUser[]> => {
      const res = await fetch('/api/admin/users', {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify(input),
      });
      if (res.status === 401) {
        logout();
      }
      const data = await parseJsonResponse<{ users: AuthUser[] }>(res);
      return data.users;
    },
    [authHeaders, logout]
  );

  const updateUser = useCallback(
    async (id: string, input: UpdateUserInput): Promise<AuthUser[]> => {
      const res = await fetch(`/api/admin/users/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: authHeaders(),
        body: JSON.stringify(input),
      });
      if (res.status === 401) {
        logout();
      }
      const data = await parseJsonResponse<{ users: AuthUser[] }>(res);
      return data.users;
    },
    [authHeaders, logout]
  );

  const deleteUser = useCallback(
    async (id: string): Promise<AuthUser[]> => {
      const res = await fetch(`/api/admin/users/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: authHeaders(),
      });
      if (res.status === 401) {
        logout();
      }
      const data = await parseJsonResponse<{ users: AuthUser[] }>(res);
      return data.users;
    },
    [authHeaders, logout]
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(token && user),
      isSuperAdmin: Boolean(token && user && user.role === 'super_admin'),
      login,
      logout,
      verifyDownload,
      changePassword,
      fetchUsers,
      createUser,
      updateUser,
      deleteUser,
    }),
    [
      changePassword,
      createUser,
      deleteUser,
      fetchUsers,
      login,
      logout,
      token,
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
