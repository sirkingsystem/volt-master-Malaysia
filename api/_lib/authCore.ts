import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export interface SessionPayload {
  role: 'master_admin';
  sub: string;
  name: string;
  exp: number;
}

export interface ApiResult<T = Record<string, unknown>> {
  status: number;
  body: T;
}

interface AdminClaimRecord {
  admin_id: string;
  salt: string;
  password_hash: string;
  claimed_at: string;
}

interface SqliteStatement {
  get: (...params: Array<string | number>) => unknown;
  run: (...params: Array<string | number>) => { changes: number };
}

interface SqliteDatabaseLike {
  exec: (sql: string) => void;
  prepare: (sql: string) => SqliteStatement;
}

interface AuthStore {
  getAdminClaim: () => AdminClaimRecord | undefined;
  createAdminClaim: (record: AdminClaimRecord) => void;
}

function resolveSessionSecret(): string {
  const explicit = (process.env.SESSION_SECRET || '').trim();
  if (explicit) return explicit;
  const envPass = (process.env.MASTER_ADMIN_PASSWORD || '').trim();
  if (envPass) {
    return crypto
      .scryptSync(envPass, 'voltmaster-hmac-session-domain-v1', 32)
      .toString('hex');
  }
  return crypto.randomBytes(32).toString('hex');
}

const SESSION_SECRET = resolveSessionSecret();

function getFixedMasterAdminId(): string {
  return (process.env.MASTER_ADMIN_ID || 'Master_admin').trim() || 'Master_admin';
}

let cachedStorePromise: Promise<AuthStore> | null = null;

function resolveWritableDataDir(): string {
  if (process.env.AUTH_DB_PATH) {
    const customDir = path.dirname(path.resolve(process.env.AUTH_DB_PATH));
    fs.mkdirSync(customDir, { recursive: true });
    return customDir;
  }

  if (process.env.VERCEL) {
    const tmpDir = path.join(os.tmpdir(), 'voltmaster-data');
    fs.mkdirSync(tmpDir, { recursive: true });
    return tmpDir;
  }

  try {
    const localDir = path.resolve(process.cwd(), '.data');
    fs.mkdirSync(localDir, { recursive: true });
    fs.accessSync(localDir, fs.constants.W_OK);
    return localDir;
  } catch {
    const tmpDir = path.join(os.tmpdir(), 'voltmaster-data');
    fs.mkdirSync(tmpDir, { recursive: true });
    return tmpDir;
  }
}

async function initAuthStore(): Promise<AuthStore> {
  const dataDir = resolveWritableDataDir();
  const dbPath = process.env.AUTH_DB_PATH
    ? path.resolve(process.env.AUTH_DB_PATH)
    : path.join(dataDir, 'auth.db');

  try {
    const sqliteMod = (await import('node:sqlite')) as {
      DatabaseSync: new (filePath: string) => SqliteDatabaseLike;
    };
    const db = new sqliteMod.DatabaseSync(dbPath);
    db.exec(`
      CREATE TABLE IF NOT EXISTS admin_claim (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        admin_id TEXT NOT NULL,
        salt TEXT NOT NULL,
        password_hash TEXT NOT NULL,
        claimed_at TEXT NOT NULL
      );
    `);

    return {
      getAdminClaim: () =>
        db
          .prepare('SELECT admin_id, salt, password_hash, claimed_at FROM admin_claim WHERE id = 1')
          .get() as AdminClaimRecord | undefined,
      createAdminClaim: (record) => {
        db.prepare(
          'INSERT INTO admin_claim (id, admin_id, salt, password_hash, claimed_at) VALUES (1, ?, ?, ?, ?)'
        ).run(record.admin_id, record.salt, record.password_hash, record.claimed_at);
      },
    };
  } catch {
    const jsonPath = path.join(dataDir, 'auth-store.json');
    interface JsonData {
      adminClaim: AdminClaimRecord | null;
    }

    const readJson = (): JsonData => {
      try {
        if (fs.existsSync(jsonPath)) {
          const parsed = JSON.parse(fs.readFileSync(jsonPath, 'utf8')) as Partial<JsonData>;
          return { adminClaim: parsed.adminClaim || null };
        }
      } catch {
        // Ignore malformed fallback file
      }
      return { adminClaim: null };
    };

    const writeJson = (data: JsonData): void => {
      fs.writeFileSync(jsonPath, JSON.stringify(data), 'utf8');
    };

    return {
      getAdminClaim: () => readJson().adminClaim || undefined,
      createAdminClaim: (record) => {
        writeJson({ adminClaim: record });
      },
    };
  }
}

async function getStore(): Promise<AuthStore> {
  if (!cachedStorePromise) {
    cachedStorePromise = initAuthStore();
  }
  return cachedStorePromise;
}

function hashPassword(password: string, saltHex?: string): { salt: string; hash: string } {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return { salt, hash: derived };
}

function verifyScrypt(password: string, salt: string, storedHashHex: string): boolean {
  const derived = crypto.scryptSync(password, salt, 64);
  const stored = Buffer.from(storedHashHex, 'hex');
  if (derived.length !== stored.length) return false;
  return crypto.timingSafeEqual(derived, stored);
}

function safeEqualStrings(a: string, b: string): boolean {
  const digestA = crypto.createHash('sha256').update(a).digest();
  const digestB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

function signToken(payload: Omit<SessionPayload, 'exp'>): string {
  const fullPayload: SessionPayload = {
    ...payload,
    exp: Date.now() + 12 * 60 * 60 * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(fullPayload)).toString('base64url');
  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${signature}`;
}

export function verifyToken(token: string): SessionPayload | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, signature] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  if (!safeEqualStrings(signature, expectedSig)) return null;

  try {
    const payload = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf8')
    ) as SessionPayload;
    if (
      !payload ||
      payload.role !== 'master_admin' ||
      typeof payload.exp !== 'number' ||
      payload.exp < Date.now()
    ) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export async function handleAdminStatus(): Promise<ApiResult> {
  const envPass = (process.env.MASTER_ADMIN_PASSWORD || '').trim();
  const fixedId = getFixedMasterAdminId();
  const store = await getStore();
  const claimed = store.getAdminClaim();

  return {
    status: 200,
    body: {
      configured: Boolean(envPass || claimed),
      envConfigured: Boolean(envPass),
      expectedAdminId: fixedId,
    },
  };
}

export async function handleAdminClaim(
  body: Record<string, unknown>
): Promise<ApiResult> {
  const envPass = (process.env.MASTER_ADMIN_PASSWORD || '').trim();
  if (envPass) {
    return {
      status: 409,
      body: { error: 'Kata laluan Master Admin telah dikonfigurasi secara kekal pada pelayan.' },
    };
  }

  const store = await getStore();
  if (store.getAdminClaim()) {
    return {
      status: 409,
      body: { error: 'Master Admin telah pun dituntut. Sila log masuk.' },
    };
  }

  const fixedId = getFixedMasterAdminId();
  const requestedId =
    typeof body.adminId === 'string' && body.adminId.trim()
      ? body.adminId.trim()
      : fixedId;
  const password = typeof body.password === 'string' ? body.password : '';

  if (!safeEqualStrings(requestedId, fixedId)) {
    return {
      status: 400,
      body: {
        error: `ID Master Admin dikunci kekal sebagai "${fixedId}".`,
      },
    };
  }
  if (password.length < 6 || password.length > 100) {
    return {
      status: 400,
      body: { error: 'Kata laluan mestilah antara 6 hingga 100 aksara.' },
    };
  }

  const { salt, hash } = hashPassword(password);
  store.createAdminClaim({
    admin_id: fixedId,
    salt,
    password_hash: hash,
    claimed_at: new Date().toISOString(),
  });

  const token = signToken({
    role: 'master_admin',
    sub: fixedId,
    name: 'Master Admin',
  });

  return {
    status: 201,
    body: { token, adminId: fixedId },
  };
}

export async function handleAdminLogin(
  body: Record<string, unknown>
): Promise<ApiResult> {
  const adminId = typeof body.adminId === 'string' ? body.adminId.trim() : '';
  const password = typeof body.password === 'string' ? body.password : '';

  if (!adminId || !password) {
    return {
      status: 400,
      body: { error: 'Sila masukkan ID Master Admin dan kata laluan.' },
    };
  }

  const envPass = (process.env.MASTER_ADMIN_PASSWORD || '').trim();
  const fixedId = getFixedMasterAdminId();

  if (envPass) {
    if (!safeEqualStrings(adminId, fixedId) || !safeEqualStrings(password, envPass)) {
      return {
        status: 401,
        body: { error: 'ID Master Admin atau kata laluan tidak sah.' },
      };
    }
  } else {
    const store = await getStore();
    const claimed = store.getAdminClaim();
    if (!claimed) {
      return {
        status: 400,
        body: { error: 'Kata laluan Master Admin belum ditetapkan lagi.' },
      };
    }

    if (
      !safeEqualStrings(adminId, fixedId) ||
      !safeEqualStrings(claimed.admin_id, fixedId) ||
      !verifyScrypt(password, claimed.salt, claimed.password_hash)
    ) {
      return {
        status: 401,
        body: { error: 'ID Master Admin atau kata laluan tidak sah.' },
      };
    }
  }

  const token = signToken({
    role: 'master_admin',
    sub: fixedId,
    name: 'Master Admin',
  });

  return {
    status: 200,
    body: { token, adminId: fixedId },
  };
}
