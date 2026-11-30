import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export interface SessionPayload {
  role: 'master_admin' | 'instructor';
  sub: string;
  name: string;
  collegeId?: string;
  collegeName?: string;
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

interface InstructorRecord {
  instructor_id: string;
  instructor_name: string;
  college_id: string;
  college_name: string;
  salt: string;
  password_hash: string;
  active: number;
  created_at: string;
}

interface SqliteStatement {
  get: (...params: Array<string | number>) => unknown;
  all: (...params: Array<string | number>) => unknown[];
  run: (...params: Array<string | number>) => { changes: number };
}

interface SqliteDatabaseLike {
  exec: (sql: string) => void;
  prepare: (sql: string) => SqliteStatement;
}

interface AuthStore {
  getAdminClaim: () => AdminClaimRecord | undefined;
  createAdminClaim: (record: AdminClaimRecord) => void;
  listInstructors: () => Array<Omit<InstructorRecord, 'salt' | 'password_hash'>>;
  getInstructorById: (instructorId: string) => InstructorRecord | undefined;
  createInstructor: (record: InstructorRecord) => void;
  updateInstructorPassword: (instructorId: string, salt: string, passwordHash: string) => boolean;
  deleteInstructor: (instructorId: string) => void;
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

      CREATE TABLE IF NOT EXISTS instructors (
        instructor_id TEXT PRIMARY KEY,
        instructor_name TEXT NOT NULL,
        college_id TEXT NOT NULL,
        college_name TEXT NOT NULL,
        salt TEXT NOT NULL,
        password_hash TEXT NOT NULL,
        active INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL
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
      listInstructors: () =>
        db
          .prepare(
            'SELECT instructor_id, instructor_name, college_id, college_name, active, created_at FROM instructors ORDER BY created_at DESC'
          )
          .all() as Array<Omit<InstructorRecord, 'salt' | 'password_hash'>>,
      getInstructorById: (instructorId) =>
        db
          .prepare(
            'SELECT instructor_id, instructor_name, college_id, college_name, salt, password_hash, active, created_at FROM instructors WHERE instructor_id = ?'
          )
          .get(instructorId) as InstructorRecord | undefined,
      createInstructor: (record) => {
        db.prepare(
          'INSERT INTO instructors (instructor_id, instructor_name, college_id, college_name, salt, password_hash, active, created_at) VALUES (?, ?, ?, ?, ?, ?, 1, ?)'
        ).run(
          record.instructor_id,
          record.instructor_name,
          record.college_id,
          record.college_name,
          record.salt,
          record.password_hash,
          record.created_at
        );
      },
      updateInstructorPassword: (instructorId, salt, passwordHash) => {
        const res = db
          .prepare('UPDATE instructors SET salt = ?, password_hash = ? WHERE instructor_id = ?')
          .run(salt, passwordHash, instructorId);
        return res.changes > 0;
      },
      deleteInstructor: (instructorId) => {
        db.prepare('DELETE FROM instructors WHERE instructor_id = ?').run(instructorId);
      },
    };
  } catch {
    // Fallback file-backed store when node:sqlite is unavailable in older Node runtimes
    const jsonPath = path.join(dataDir, 'auth-store.json');
    interface JsonData {
      adminClaim: AdminClaimRecord | null;
      instructors: Record<string, InstructorRecord>;
    }

    const readJson = (): JsonData => {
      try {
        if (fs.existsSync(jsonPath)) {
          const parsed = JSON.parse(fs.readFileSync(jsonPath, 'utf8')) as Partial<JsonData>;
          return {
            adminClaim: parsed.adminClaim || null,
            instructors: parsed.instructors || {},
          };
        }
      } catch {
        // Ignore malformed fallback file and reset cleanly
      }
      return { adminClaim: null, instructors: {} };
    };

    const writeJson = (data: JsonData): void => {
      fs.writeFileSync(jsonPath, JSON.stringify(data), 'utf8');
    };

    return {
      getAdminClaim: () => readJson().adminClaim || undefined,
      createAdminClaim: (record) => {
        const data = readJson();
        data.adminClaim = record;
        writeJson(data);
      },
      listInstructors: () => {
        const data = readJson();
        return Object.values(data.instructors)
          .sort((a, b) => b.created_at.localeCompare(a.created_at))
          .map((r) => ({
            instructor_id: r.instructor_id,
            instructor_name: r.instructor_name,
            college_id: r.college_id,
            college_name: r.college_name,
            active: r.active,
            created_at: r.created_at,
          }));
      },
      getInstructorById: (instructorId) => readJson().instructors[instructorId],
      createInstructor: (record) => {
        const data = readJson();
        data.instructors[record.instructor_id] = record;
        writeJson(data);
      },
      updateInstructorPassword: (instructorId, salt, passwordHash) => {
        const data = readJson();
        const existing = data.instructors[instructorId];
        if (!existing) return false;
        existing.salt = salt;
        existing.password_hash = passwordHash;
        writeJson(data);
        return true;
      },
      deleteInstructor: (instructorId) => {
        const data = readJson();
        delete data.instructors[instructorId];
        writeJson(data);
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

function verifyToken(token: string): SessionPayload | null {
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
    if (!payload || typeof payload.exp !== 'number' || payload.exp < Date.now()) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export function authenticateHeader(
  authHeader: string | undefined,
  requiredRole: 'master_admin' | 'instructor' | 'any'
): { ok: true; session: SessionPayload } | { ok: false; response: ApiResult } {
  const header = typeof authHeader === 'string' ? authHeader : '';
  if (!header.startsWith('Bearer ')) {
    return {
      ok: false,
      response: { status: 401, body: { error: 'Pengesahan sesi diperlukan.' } },
    };
  }
  const token = header.slice('Bearer '.length).trim();
  const payload = verifyToken(token);
  if (!payload) {
    return {
      ok: false,
      response: { status: 401, body: { error: 'Sesi telah tamat atau tidak sah.' } },
    };
  }
  if (requiredRole !== 'any' && payload.role !== requiredRole) {
    return {
      ok: false,
      response: { status: 403, body: { error: 'Akses ditolak untuk peranan ini.' } },
    };
  }
  return { ok: true, session: payload };
}

function isValidAccountId(id: string): boolean {
  return (
    /^[a-zA-Z0-9._-]{3,40}$/.test(id) &&
    !id.includes('..') &&
    !id.startsWith('.') &&
    !id.endsWith('.')
  );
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

export async function handleListInstructors(
  authHeader: string | undefined
): Promise<ApiResult> {
  const auth = authenticateHeader(authHeader, 'master_admin');
  if (!auth.ok) return auth.response;

  const store = await getStore();
  const rows = store.listInstructors();

  return {
    status: 200,
    body: {
      instructors: rows.map((r) => ({
        instructorId: r.instructor_id,
        instructorName: r.instructor_name,
        collegeId: r.college_id,
        collegeName: r.college_name,
        active: Boolean(r.active),
        createdAt: r.created_at,
      })),
    },
  };
}

export async function handleCreateInstructor(
  authHeader: string | undefined,
  body: Record<string, unknown>
): Promise<ApiResult> {
  const auth = authenticateHeader(authHeader, 'master_admin');
  if (!auth.ok) return auth.response;

  const instructorId =
    typeof body.instructorId === 'string' ? body.instructorId.trim() : '';
  const instructorName =
    typeof body.instructorName === 'string' ? body.instructorName.trim() : '';
  const collegeId =
    typeof body.collegeId === 'string' ? body.collegeId.trim() : '';
  const collegeName =
    typeof body.collegeName === 'string' ? body.collegeName.trim() : '';
  const password = typeof body.password === 'string' ? body.password : '';

  if (!isValidAccountId(instructorId)) {
    return {
      status: 400,
      body: {
        error: 'ID Pengajar mestilah 3–40 aksara (huruf, nombor, _ atau -).',
      },
    };
  }
  if (instructorName.length < 2 || instructorName.length > 80) {
    return {
      status: 400,
      body: { error: 'Nama pengajar mestilah 2–80 aksara.' },
    };
  }
  if (!isValidAccountId(collegeId) || collegeName.length < 2 || collegeName.length > 80) {
    return {
      status: 400,
      body: { error: 'Kolej yang dipilih tidak sah.' },
    };
  }
  if (password.length < 6 || password.length > 100) {
    return {
      status: 400,
      body: { error: 'Kata laluan pengajar mestilah 6–100 aksara.' },
    };
  }

  const store = await getStore();
  if (store.getInstructorById(instructorId)) {
    return {
      status: 409,
      body: { error: `ID Pengajar "${instructorId}" telah wujud.` },
    };
  }

  const { salt, hash } = hashPassword(password);
  const createdAt = new Date().toISOString();

  store.createInstructor({
    instructor_id: instructorId,
    instructor_name: instructorName,
    college_id: collegeId,
    college_name: collegeName,
    salt,
    password_hash: hash,
    active: 1,
    created_at: createdAt,
  });

  return {
    status: 201,
    body: {
      instructor: {
        instructorId,
        instructorName,
        collegeId,
        collegeName,
        active: true,
        createdAt,
      },
    },
  };
}

export async function handleUpdateInstructorPassword(
  authHeader: string | undefined,
  rawInstructorId: string,
  body: Record<string, unknown>
): Promise<ApiResult> {
  const auth = authenticateHeader(authHeader, 'master_admin');
  if (!auth.ok) return auth.response;

  const instructorId = rawInstructorId.trim();
  const password = typeof body.password === 'string' ? body.password : '';

  if (!isValidAccountId(instructorId)) {
    return { status: 400, body: { error: 'ID Pengajar tidak sah.' } };
  }
  if (password.length < 6 || password.length > 100) {
    return {
      status: 400,
      body: { error: 'Kata laluan baharu mestilah 6–100 aksara.' },
    };
  }

  const store = await getStore();
  const { salt, hash } = hashPassword(password);
  const updated = store.updateInstructorPassword(instructorId, salt, hash);
  if (!updated) {
    return { status: 404, body: { error: 'ID Pengajar tidak dijumpai.' } };
  }

  return { status: 200, body: { updated: true } };
}

export async function handleDeleteInstructor(
  authHeader: string | undefined,
  rawInstructorId: string
): Promise<ApiResult> {
  const auth = authenticateHeader(authHeader, 'master_admin');
  if (!auth.ok) return auth.response;

  const instructorId = rawInstructorId.trim();
  if (!isValidAccountId(instructorId)) {
    return { status: 400, body: { error: 'ID Pengajar tidak sah.' } };
  }

  const store = await getStore();
  store.deleteInstructor(instructorId);

  return { status: 200, body: { deleted: true } };
}

export async function handleInstructorLogin(
  body: Record<string, unknown>
): Promise<ApiResult> {
  const instructorId =
    typeof body.instructorId === 'string' ? body.instructorId.trim() : '';
  const password = typeof body.password === 'string' ? body.password : '';

  if (!instructorId || !password) {
    return {
      status: 400,
      body: { error: 'Sila masukkan ID Pengajar dan kata laluan.' },
    };
  }

  const store = await getStore();
  const row = store.getInstructorById(instructorId);

  if (!row || !row.active || !verifyScrypt(password, row.salt, row.password_hash)) {
    return {
      status: 401,
      body: { error: 'ID Pengajar atau kata laluan tidak sah.' },
    };
  }

  const token = signToken({
    role: 'instructor',
    sub: row.instructor_id,
    name: row.instructor_name,
    collegeId: row.college_id,
    collegeName: row.college_name,
  });

  return {
    status: 200,
    body: {
      token,
      instructor: {
        instructorId: row.instructor_id,
        instructorName: row.instructor_name,
        collegeId: row.college_id,
        collegeName: row.college_name,
      },
    },
  };
}

export function handleInstructorMe(
  authHeader: string | undefined
): ApiResult {
  const auth = authenticateHeader(authHeader, 'instructor');
  if (!auth.ok) return auth.response;

  return {
    status: 200,
    body: {
      instructor: {
        instructorId: auth.session.sub,
        instructorName: auth.session.name,
        collegeId: auth.session.collegeId,
        collegeName: auth.session.collegeName,
      },
    },
  };
}
