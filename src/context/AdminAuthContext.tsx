import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type AdminAuthStatus =
  | 'loading'
  | 'needs_setup'
  | 'unauthenticated'
  | 'authenticated'
  | 'backend_unavailable';
export type AdminCredentialMode = 'env' | 'claimed' | 'setup_required';

function resolveApiBaseUrl(): string {
  const raw = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim();
  if (!raw) return '';
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return '';
    return parsed.origin + parsed.pathname.replace(/\/+$/, '');
  } catch {
    return '';
  }
}

const API_BASE_URL = resolveApiBaseUrl();

function apiUrl(path: string): string {
  return `${API_BASE_URL}${path}`;
}

async function parseJsonSafe(res: Response): Promise<Record<string, any> | null> {
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) return null;
  try {
    return (await res.json()) as Record<string, any>;
  } catch {
    return null;
  }
}

interface AdminSessionState {
  token: string;
  username: string;
  expiresAt: number;
  mode: 'env' | 'claimed';
}

interface AdminAuthContextValue {
  status: AdminAuthStatus;
  mode: AdminCredentialMode;
  username: string | null;
  token: string | null;
  expiresAt: number | null;
  refreshStatus: () => Promise<void>;
  setupAdmin: (username: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  login: (username: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  // Token lives strictly in React memory (never persisted in localStorage/sessionStorage)
  const [session, setSession] = useState<AdminSessionState | null>(null);
  const [mode, setMode] = useState<AdminCredentialMode>('setup_required');
  const [status, setStatus] = useState<AdminAuthStatus>('loading');

  const refreshStatus = useCallback(async () => {
    try {
      const res = await fetch(apiUrl('/api/admin/status'), { cache: 'no-store' });
      const data = await parseJsonSafe(res);
      if (!res.ok || !data || typeof data.configured !== 'boolean') {
        setStatus(session ? 'authenticated' : 'backend_unavailable');
        return;
      }
      const nextMode = data.mode as AdminCredentialMode;
      setMode(nextMode);

      if (!data.configured) {
        setSession(null);
        setStatus('needs_setup');
        return;
      }

      if (session) {
        const verifyRes = await fetch(apiUrl('/api/admin/session'), {
          headers: { Authorization: `Bearer ${session.token}` },
          cache: 'no-store',
        });
        const verified = await parseJsonSafe(verifyRes);
        if (verifyRes.ok && verified) {
          setSession({
            token: session.token,
            username: verified.username,
            expiresAt: verified.expiresAt,
            mode: verified.mode,
          });
          setStatus('authenticated');
          return;
        }
        setSession(null);
      }

      setStatus('unauthenticated');
    } catch {
      setStatus(session ? 'authenticated' : 'backend_unavailable');
    }
  }, [session]);

  useEffect(() => {
    refreshStatus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!session) return;
    const msUntilExpiry = session.expiresAt - Date.now();
    if (msUntilExpiry <= 0) {
      setSession(null);
      setStatus('unauthenticated');
      return;
    }
    const timer = setTimeout(() => {
      setSession(null);
      setStatus('unauthenticated');
    }, msUntilExpiry);
    return () => clearTimeout(timer);
  }, [session]);

  const setupAdmin = async (username: string, password: string) => {
    try {
      const res = await fetch(apiUrl('/api/admin/setup'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await parseJsonSafe(res);
      if (!res.ok || !data) {
        await refreshStatus();
        return { ok: false, error: data?.error || 'Configuration impossible.' };
      }
      setMode(data.mode);
      setSession({
        token: data.token,
        username: data.username,
        expiresAt: data.expiresAt,
        mode: data.mode,
      });
      setStatus('authenticated');
      return { ok: true };
    } catch {
      return { ok: false, error: 'Erreur réseau lors de la configuration.' };
    }
  };

  const login = async (username: string, password: string) => {
    try {
      const res = await fetch(apiUrl('/api/admin/login'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await parseJsonSafe(res);
      if (!res.ok || !data) {
        return { ok: false, error: data?.error || 'Identifiants invalides.' };
      }
      setMode(data.mode);
      setSession({
        token: data.token,
        username: data.username,
        expiresAt: data.expiresAt,
        mode: data.mode,
      });
      setStatus('authenticated');
      return { ok: true };
    } catch {
      return { ok: false, error: 'Erreur réseau lors de la connexion.' };
    }
  };

  const changePassword = async (currentPassword: string, newPassword: string) => {
    if (!session) {
      return { ok: false, error: 'Session expirée.' };
    }
    try {
      const res = await fetch(apiUrl('/api/admin/change-password'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.token}`,
        },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await parseJsonSafe(res);
      if (!res.ok || !data) {
        return { ok: false, error: data?.error || 'Modification impossible.' };
      }
      setSession({
        token: data.token,
        username: data.username,
        expiresAt: data.expiresAt,
        mode: data.mode,
      });
      return { ok: true };
    } catch {
      return { ok: false, error: 'Erreur réseau lors de la modification.' };
    }
  };

  const logout = async () => {
    if (session?.token) {
      try {
        await fetch(apiUrl('/api/admin/logout'), {
          method: 'POST',
          headers: { Authorization: `Bearer ${session.token}` },
        });
      } catch {
        // Always clear client session state even if network fails
      }
    }
    setSession(null);
    setStatus(mode === 'setup_required' ? 'needs_setup' : 'unauthenticated');
  };

  return (
    <AdminAuthContext.Provider
      value={{
        status,
        mode,
        username: session?.username ?? null,
        token: session?.token ?? null,
        expiresAt: session?.expiresAt ?? null,
        refreshStatus,
        setupAdmin,
        login,
        changePassword,
        logout,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error('useAdminAuth must be used within AdminAuthProvider');
  }
  return ctx;
}
