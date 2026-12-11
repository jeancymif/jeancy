import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';

const scryptAsync = promisify(crypto.scrypt);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, '.data');
const CREDENTIALS_FILE = path.join(DATA_DIR, 'admin-credentials.json');
const SESSION_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours
const RATE_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_FAILED_ATTEMPTS = 5;

const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET && process.env.ADMIN_SESSION_SECRET.length >= 32
    ? process.env.ADMIN_SESSION_SECRET
    : crypto.randomBytes(32).toString('hex');

type AdminMode = 'env' | 'claimed';

interface StoredCredentials {
  username: string;
  salt: string;
  hash: string;
  createdAt: string;
  updatedAt?: string;
}

interface SessionPayload {
  sub: string;
  mode: AdminMode;
  jti: string;
  iat: number;
  exp: number;
}

interface RateLimitEntry {
  count: number;
  resetAt: number;
  lockedUntil: number;
}

interface AuthenticatedRequest extends Request {
  adminSession?: SessionPayload;
}

const revokedTokens = new Map<string, number>();
const loginAttempts = new Map<string, RateLimitEntry>();

function pruneMaps() {
  const now = Date.now();
  for (const [jti, exp] of revokedTokens.entries()) {
    if (exp <= now) revokedTokens.delete(jti);
  }
  for (const [ip, entry] of loginAttempts.entries()) {
    if (entry.resetAt <= now && entry.lockedUntil <= now) {
      loginAttempts.delete(ip);
    }
  }
}

setInterval(pruneMaps, 5 * 60 * 1000).unref();

function safeStringEqual(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

async function hashPassword(password: string): Promise<{ salt: string; hash: string }> {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = (await scryptAsync(password, salt, 64)) as Buffer;
  return { salt, hash: derived.toString('hex') };
}

async function verifyPassword(password: string, salt: string, expectedHashHex: string): Promise<boolean> {
  const derived = (await scryptAsync(password, salt, 64)) as Buffer;
  const expected = Buffer.from(expectedHashHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function readClaimedCredentials(): StoredCredentials | null {
  try {
    if (!fs.existsSync(CREDENTIALS_FILE)) return null;
    const raw = fs.readFileSync(CREDENTIALS_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoredCredentials>;
    if (
      typeof parsed.username === 'string' &&
      typeof parsed.salt === 'string' &&
      typeof parsed.hash === 'string'
    ) {
      return parsed as StoredCredentials;
    }
    return null;
  } catch {
    return null;
  }
}

function getEnvCredentials(): { username: string; password: string } | null {
  const envPassword = process.env.ADMIN_PASSWORD;
  if (typeof envPassword === 'string' && envPassword.length > 0) {
    const envUsername = process.env.ADMIN_USERNAME?.trim() || 'admin';
    return { username: envUsername, password: envPassword };
  }
  return null;
}

function getCredentialStatus(): { configured: boolean; mode: AdminMode | 'setup_required' } {
  if (getEnvCredentials()) {
    return { configured: true, mode: 'env' };
  }
  if (readClaimedCredentials()) {
    return { configured: true, mode: 'claimed' };
  }
  return { configured: false, mode: 'setup_required' };
}

function signSessionToken(username: string, mode: AdminMode): { token: string; expiresAt: number } {
  const now = Date.now();
  const expiresAt = now + SESSION_TTL_MS;
  const payload: SessionPayload = {
    sub: username,
    mode,
    jti: crypto.randomUUID(),
    iat: now,
    exp: expiresAt,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encodedPayload)
    .digest('base64url');
  return {
    token: `${encodedPayload}.${signature}`,
    expiresAt,
  };
}

function verifySessionToken(authHeader: string | undefined): SessionPayload | null {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.slice('Bearer '.length).trim();
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [encodedPayload, providedSig] = parts;
  if (!encodedPayload || !providedSig) return null;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encodedPayload)
    .digest('base64url');

  const sigBufA = Buffer.from(providedSig, 'utf8');
  const sigBufB = Buffer.from(expectedSig, 'utf8');
  if (sigBufA.length !== sigBufB.length || !crypto.timingSafeEqual(sigBufA, sigBufB)) {
    return null;
  }

  try {
    const payload = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8')
    ) as Partial<SessionPayload>;

    if (
      typeof payload.sub !== 'string' ||
      (payload.mode !== 'env' && payload.mode !== 'claimed') ||
      typeof payload.jti !== 'string' ||
      typeof payload.exp !== 'number' ||
      typeof payload.iat !== 'number'
    ) {
      return null;
    }

    if (payload.exp <= Date.now()) return null;
    if (revokedTokens.has(payload.jti)) return null;

    // Ensure session matches current active credential mode
    const currentStatus = getCredentialStatus();
    if (!currentStatus.configured || currentStatus.mode !== payload.mode) {
      return null;
    }

    return payload as SessionPayload;
  } catch {
    return null;
  }
}

function requireAdmin(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const session = verifySessionToken(req.headers.authorization);
  if (!session) {
    res.status(401).json({ error: 'Session administrateur invalide ou expirée.' });
    return;
  }
  req.adminSession = session;
  next();
}

function getClientIp(req: Request): string {
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry) return { allowed: true, retryAfterSeconds: 0 };

  if (entry.lockedUntil > now) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((entry.lockedUntil - now) / 1000),
    };
  }

  if (entry.resetAt <= now) {
    loginAttempts.delete(ip);
    return { allowed: true, retryAfterSeconds: 0 };
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

function recordFailedAttempt(ip: string) {
  const now = Date.now();
  const existingEntry = loginAttempts.get(ip);
  if (!existingEntry || existingEntry.resetAt <= now) {
    loginAttempts.set(ip, {
      count: 1,
      resetAt: now + RATE_WINDOW_MS,
      lockedUntil: 0,
    });
    return;
  }

  const nextCount = existingEntry.count + 1;
  loginAttempts.set(ip, {
    count: nextCount,
    resetAt: existingEntry.resetAt,
    lockedUntil: nextCount >= MAX_FAILED_ATTEMPTS ? now + RATE_WINDOW_MS : 0,
  });
}

function validateUsername(username: unknown): string | null {
  if (typeof username !== 'string') return null;
  const trimmed = username.trim();
  if (!/^[a-zA-Z0-9._-]{3,32}$/.test(trimmed)) return null;
  return trimmed;
}

function validatePassword(password: unknown): string | null {
  if (typeof password !== 'string') return null;
  if (password.length < 10 || password.length > 128) return null;
  return password;
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  const allowedOrigins = new Set(
    (process.env.ALLOWED_ORIGIN || '')
      .split(',')
      .map((origin) => origin.trim())
      .filter(Boolean)
  );

  app.use('/api', (req, res, next) => {
    const origin = req.headers.origin;
    if (origin && allowedOrigins.has(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    }
    if (req.method === 'OPTIONS') {
      res.status(origin && allowedOrigins.has(origin) ? 204 : 403).end();
      return;
    }
    next();
  });

  app.use('/api', express.json({ limit: '16kb' }));

  app.get('/api/admin/status', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    const status = getCredentialStatus();
    res.json({
      configured: status.configured,
      mode: status.mode,
    });
  });

  app.post('/api/admin/setup', async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    const status = getCredentialStatus();
    if (status.configured) {
      res.status(409).json({
        error: 'L’accès administrateur est déjà configuré.',
      });
      return;
    }

    const username = validateUsername(req.body?.username);
    const password = validatePassword(req.body?.password);
    if (!username) {
      res.status(400).json({
        error: "Le nom d'utilisateur doit contenir 3 à 32 caractères (lettres, chiffres, ., _, -).",
      });
      return;
    }
    if (!password) {
      res.status(400).json({
        error: 'Le mot de passe doit contenir entre 10 et 128 caractères.',
      });
      return;
    }

    try {
      const { salt, hash } = await hashPassword(password);
      fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
      const record: StoredCredentials = {
        username,
        salt,
        hash,
        createdAt: new Date().toISOString(),
      };
      // Atomic exclusive creation prevents concurrent setup races
      fs.writeFileSync(CREDENTIALS_FILE, JSON.stringify(record, null, 2), {
        encoding: 'utf8',
        flag: 'wx',
        mode: 0o600,
      });

      const session = signSessionToken(username, 'claimed');
      res.status(201).json({
        token: session.token,
        username,
        expiresAt: session.expiresAt,
        mode: 'claimed',
      });
    } catch (error: any) {
      if (error?.code === 'EEXIST') {
        res.status(409).json({ error: 'L’accès administrateur a déjà été configuré.' });
        return;
      }
      console.error('Admin setup failed:', error);
      res.status(500).json({ error: 'Impossible de finaliser la configuration administrateur.' });
    }
  });

  app.post('/api/admin/login', async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    const ip = getClientIp(req);
    const rate = checkRateLimit(ip);
    if (!rate.allowed) {
      res.setHeader('Retry-After', String(rate.retryAfterSeconds));
      res.status(429).json({
        error: `Trop de tentatives échouées. Réessayez dans ${Math.ceil(rate.retryAfterSeconds / 60)} min.`,
      });
      return;
    }

    const status = getCredentialStatus();
    if (!status.configured) {
      res.status(400).json({
        error: "Aucun accès administrateur configuré. Veuillez compléter l'installation initiale.",
      });
      return;
    }

    const rawUsername = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
    const rawPassword = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!rawUsername || !rawPassword || rawUsername.length > 64 || rawPassword.length > 128) {
      recordFailedAttempt(ip);
      res.status(401).json({ error: 'Identifiants administrateur invalides.' });
      return;
    }

    let isValid = false;
    let verifiedUsername = '';

    const envCreds = getEnvCredentials();
    if (envCreds) {
      const userOk = safeStringEqual(rawUsername, envCreds.username);
      const passOk = safeStringEqual(rawPassword, envCreds.password);
      // Equalize timing via scrypt computation
      await scryptAsync(rawPassword, 'env-timing-guard', 32);
      isValid = userOk && passOk;
      verifiedUsername = envCreds.username;
    } else {
      const stored = readClaimedCredentials();
      if (stored) {
        const userOk = safeStringEqual(rawUsername, stored.username);
        const passOk = await verifyPassword(rawPassword, stored.salt, stored.hash);
        isValid = userOk && passOk;
        verifiedUsername = stored.username;
      }
    }

    if (!isValid) {
      recordFailedAttempt(ip);
      res.status(401).json({ error: 'Nom d’utilisateur ou mot de passe incorrect.' });
      return;
    }

    loginAttempts.delete(ip);
    const mode: AdminMode = envCreds ? 'env' : 'claimed';
    const session = signSessionToken(verifiedUsername, mode);
    res.json({
      token: session.token,
      username: verifiedUsername,
      expiresAt: session.expiresAt,
      mode,
    });
  });

  app.get('/api/admin/session', requireAdmin, (req: AuthenticatedRequest, res) => {
    res.setHeader('Cache-Control', 'no-store');
    const session = req.adminSession!;
    res.json({
      authenticated: true,
      username: session.sub,
      expiresAt: session.exp,
      mode: session.mode,
    });
  });

  app.post('/api/admin/logout', requireAdmin, (req: AuthenticatedRequest, res) => {
    res.setHeader('Cache-Control', 'no-store');
    const session = req.adminSession!;
    revokedTokens.set(session.jti, session.exp);
    res.json({ success: true });
  });

  app.post('/api/admin/change-password', requireAdmin, async (req: AuthenticatedRequest, res) => {
    res.setHeader('Cache-Control', 'no-store');
    const session = req.adminSession!;
    if (session.mode !== 'claimed') {
      res.status(400).json({
        error: 'Les identifiants sont gérés via les variables d’environnement du serveur.',
      });
      return;
    }

    const currentPassword = typeof req.body?.currentPassword === 'string' ? req.body.currentPassword : '';
    const newPassword = validatePassword(req.body?.newPassword);

    if (!currentPassword || !newPassword) {
      res.status(400).json({
        error: 'Le nouveau mot de passe doit contenir entre 10 et 128 caractères.',
      });
      return;
    }

    const stored = readClaimedCredentials();
    if (!stored) {
      res.status(404).json({ error: 'Identifiants introuvables.' });
      return;
    }

    const currentOk = await verifyPassword(currentPassword, stored.salt, stored.hash);
    if (!currentOk) {
      res.status(401).json({ error: 'Le mot de passe actuel est incorrect.' });
      return;
    }

    try {
      const { salt, hash } = await hashPassword(newPassword);
      const updated: StoredCredentials = {
        username: stored.username,
        salt,
        hash,
        createdAt: stored.createdAt,
        updatedAt: new Date().toISOString(),
      };
      fs.writeFileSync(CREDENTIALS_FILE, JSON.stringify(updated, null, 2), {
        encoding: 'utf8',
        mode: 0o600,
      });

      revokedTokens.set(session.jti, session.exp);
      const freshSession = signSessionToken(stored.username, 'claimed');
      res.json({
        token: freshSession.token,
        username: stored.username,
        expiresAt: freshSession.expiresAt,
        mode: 'claimed',
      });
    } catch (error) {
      console.error('Password rotation failed:', error);
      res.status(500).json({ error: 'Erreur lors de la mise à jour du mot de passe.' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${port}`);
  });
}

startServer();
