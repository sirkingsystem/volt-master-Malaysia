import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import express, { NextFunction, Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';

const PORT = 3000;
const DATA_DIR = path.resolve(process.cwd(), '.data');
fs.mkdirSync(DATA_DIR, { recursive: true });

const dbPath = path.join(DATA_DIR, 'auth.db');
const authDb = new DatabaseSync(dbPath);

authDb.exec(`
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

const SESSION_SECRET =
  process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

interface SessionPayload {
  role: 'master_admin' | 'instructor';
  sub: string;
  name: string;
  collegeId?: string;
  collegeName?: string;
  exp: number;
}

interface AuthenticatedRequest extends Request {
  session?: SessionPayload;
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
    exp: Date.now() + 12 * 60 * 60 * 1000, // 12 hours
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

function requireRole(role: 'master_admin' | 'instructor' | 'any') {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Pengesahan sesi diperlukan.' });
      return;
    }
    const token = authHeader.slice('Bearer '.length).trim();
    const payload = verifyToken(token);
    if (!payload) {
      res.status(401).json({ error: 'Sesi telah tamat atau tidak sah.' });
      return;
    }
    if (role !== 'any' && payload.role !== role) {
      res.status(403).json({ error: 'Akses ditolak untuk peranan ini.' });
      return;
    }
    req.session = payload;
    next();
  };
}

function isValidAccountId(id: string): boolean {
  return /^[a-zA-Z0-9_-]{3,40}$/.test(id);
}

const app = express();
app.use(express.json({ limit: '64kb' }));

// --- MASTER ADMIN AUTH ROUTES ---
app.get('/api/admin/status', (_req: Request, res: Response) => {
  const envPass = (process.env.MASTER_ADMIN_PASSWORD || '').trim();
  const envId = (process.env.MASTER_ADMIN_ID || 'Master_admin').trim();
  const claimed = authDb
    .prepare('SELECT admin_id FROM admin_claim WHERE id = 1')
    .get() as { admin_id: string } | undefined;

  res.json({
    configured: Boolean(envPass || claimed),
    envConfigured: Boolean(envPass),
    expectedAdminId: envPass ? envId : claimed?.admin_id || 'Master_admin',
  });
});

app.post('/api/admin/claim', (req: Request, res: Response) => {
  const envPass = (process.env.MASTER_ADMIN_PASSWORD || '').trim();
  if (envPass) {
    res.status(409).json({
      error: 'Kata laluan Master Admin telah dikonfigurasi melalui pelayan.',
    });
    return;
  }

  const existingClaim = authDb
    .prepare('SELECT id FROM admin_claim WHERE id = 1')
    .get();
  if (existingClaim) {
    res.status(409).json({
      error: 'Master Admin telah pun dituntut. Sila log masuk.',
    });
    return;
  }

  const adminId =
    typeof req.body?.adminId === 'string' && req.body.adminId.trim()
      ? req.body.adminId.trim()
      : 'Master_admin';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!isValidAccountId(adminId)) {
    res.status(400).json({
      error: 'ID Master Admin mestilah 3–40 aksara (huruf, nombor, _ atau -).',
    });
    return;
  }
  if (password.length < 6 || password.length > 100) {
    res.status(400).json({
      error: 'Kata laluan mestilah antara 6 hingga 100 aksara.',
    });
    return;
  }

  const { salt, hash } = hashPassword(password);
  authDb
    .prepare(
      'INSERT INTO admin_claim (id, admin_id, salt, password_hash, claimed_at) VALUES (1, ?, ?, ?, ?)'
    )
    .run(adminId, salt, hash, new Date().toISOString());

  const token = signToken({
    role: 'master_admin',
    sub: adminId,
    name: 'Master Admin',
  });

  res.status(201).json({
    token,
    adminId,
  });
});

app.post('/api/admin/login', (req: Request, res: Response) => {
  const adminId = typeof req.body?.adminId === 'string' ? req.body.adminId.trim() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!adminId || !password) {
    res.status(400).json({ error: 'Sila masukkan ID Master Admin dan kata laluan.' });
    return;
  }

  const envPass = (process.env.MASTER_ADMIN_PASSWORD || '').trim();
  const envId = (process.env.MASTER_ADMIN_ID || 'Master_admin').trim();

  if (envPass) {
    if (!safeEqualStrings(adminId, envId) || !safeEqualStrings(password, envPass)) {
      res.status(401).json({ error: 'ID Master Admin atau kata laluan tidak sah.' });
      return;
    }
  } else {
    const claimed = authDb
      .prepare('SELECT admin_id, salt, password_hash FROM admin_claim WHERE id = 1')
      .get() as { admin_id: string; salt: string; password_hash: string } | undefined;

    if (!claimed) {
      res.status(400).json({
        error: 'Kata laluan Master Admin belum ditetapkan lagi.',
      });
      return;
    }

    if (
      !safeEqualStrings(adminId, claimed.admin_id) ||
      !verifyScrypt(password, claimed.salt, claimed.password_hash)
    ) {
      res.status(401).json({ error: 'ID Master Admin atau kata laluan tidak sah.' });
      return;
    }
  }

  const token = signToken({
    role: 'master_admin',
    sub: adminId,
    name: 'Master Admin',
  });

  res.json({ token, adminId });
});

// --- INSTRUCTOR ACCOUNT MANAGEMENT (MASTER ADMIN ONLY) ---
app.get(
  '/api/instructors',
  requireRole('master_admin'),
  (_req: AuthenticatedRequest, res: Response) => {
    const rows = authDb
      .prepare(
        'SELECT instructor_id, instructor_name, college_id, college_name, active, created_at FROM instructors ORDER BY created_at DESC'
      )
      .all() as Array<{
      instructor_id: string;
      instructor_name: string;
      college_id: string;
      college_name: string;
      active: number;
      created_at: string;
    }>;

    res.json({
      instructors: rows.map((r) => ({
        instructorId: r.instructor_id,
        instructorName: r.instructor_name,
        collegeId: r.college_id,
        collegeName: r.college_name,
        active: Boolean(r.active),
        createdAt: r.created_at,
      })),
    });
  }
);

app.post(
  '/api/instructors',
  requireRole('master_admin'),
  (req: AuthenticatedRequest, res: Response) => {
    const instructorId =
      typeof req.body?.instructorId === 'string' ? req.body.instructorId.trim() : '';
    const instructorName =
      typeof req.body?.instructorName === 'string' ? req.body.instructorName.trim() : '';
    const collegeId =
      typeof req.body?.collegeId === 'string' ? req.body.collegeId.trim() : '';
    const collegeName =
      typeof req.body?.collegeName === 'string' ? req.body.collegeName.trim() : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!isValidAccountId(instructorId)) {
      res.status(400).json({
        error: 'ID Pengajar mestilah 3–40 aksara (huruf, nombor, _ atau -).',
      });
      return;
    }
    if (instructorName.length < 2 || instructorName.length > 80) {
      res.status(400).json({ error: 'Nama pengajar mestilah 2–80 aksara.' });
      return;
    }
    if (!isValidAccountId(collegeId) || collegeName.length < 2 || collegeName.length > 80) {
      res.status(400).json({ error: 'Kolej yang dipilih tidak sah.' });
      return;
    }
    if (password.length < 6 || password.length > 100) {
      res.status(400).json({ error: 'Kata laluan pengajar mestilah 6–100 aksara.' });
      return;
    }

    const existing = authDb
      .prepare('SELECT instructor_id FROM instructors WHERE instructor_id = ?')
      .get(instructorId);
    if (existing) {
      res.status(409).json({ error: `ID Pengajar "${instructorId}" telah wujud.` });
      return;
    }

    const { salt, hash } = hashPassword(password);
    const createdAt = new Date().toISOString();

    authDb
      .prepare(
        'INSERT INTO instructors (instructor_id, instructor_name, college_id, college_name, salt, password_hash, active, created_at) VALUES (?, ?, ?, ?, ?, ?, 1, ?)'
      )
      .run(instructorId, instructorName, collegeId, collegeName, salt, hash, createdAt);

    res.status(201).json({
      instructor: {
        instructorId,
        instructorName,
        collegeId,
        collegeName,
        active: true,
        createdAt,
      },
    });
  }
);

app.patch(
  '/api/instructors/:instructorId/password',
  requireRole('master_admin'),
  (req: AuthenticatedRequest, res: Response) => {
    const instructorId = req.params.instructorId?.trim() || '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!isValidAccountId(instructorId)) {
      res.status(400).json({ error: 'ID Pengajar tidak sah.' });
      return;
    }
    if (password.length < 6 || password.length > 100) {
      res.status(400).json({ error: 'Kata laluan baharu mestilah 6–100 aksara.' });
      return;
    }

    const { salt, hash } = hashPassword(password);
    const result = authDb
      .prepare(
        'UPDATE instructors SET salt = ?, password_hash = ? WHERE instructor_id = ?'
      )
      .run(salt, hash, instructorId);

    if (result.changes === 0) {
      res.status(404).json({ error: 'ID Pengajar tidak dijumpai.' });
      return;
    }

    res.json({ updated: true });
  }
);

app.delete(
  '/api/instructors/:instructorId',
  requireRole('master_admin'),
  (req: AuthenticatedRequest, res: Response) => {
    const instructorId = req.params.instructorId?.trim() || '';
    if (!isValidAccountId(instructorId)) {
      res.status(400).json({ error: 'ID Pengajar tidak sah.' });
      return;
    }
    authDb
      .prepare('DELETE FROM instructors WHERE instructor_id = ?')
      .run(instructorId);
    res.json({ deleted: true });
  }
);

// --- INSTRUCTOR LOGIN ---
app.post('/api/instructor/login', (req: Request, res: Response) => {
  const instructorId =
    typeof req.body?.instructorId === 'string' ? req.body.instructorId.trim() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!instructorId || !password) {
    res.status(400).json({ error: 'Sila masukkan ID Pengajar dan kata laluan.' });
    return;
  }

  const row = authDb
    .prepare(
      'SELECT instructor_id, instructor_name, college_id, college_name, salt, password_hash, active FROM instructors WHERE instructor_id = ?'
    )
    .get(instructorId) as
    | {
        instructor_id: string;
        instructor_name: string;
        college_id: string;
        college_name: string;
        salt: string;
        password_hash: string;
        active: number;
      }
    | undefined;

  if (!row || !row.active || !verifyScrypt(password, row.salt, row.password_hash)) {
    res.status(401).json({ error: 'ID Pengajar atau kata laluan tidak sah.' });
    return;
  }

  const token = signToken({
    role: 'instructor',
    sub: row.instructor_id,
    name: row.instructor_name,
    collegeId: row.college_id,
    collegeName: row.college_name,
  });

  res.json({
    token,
    instructor: {
      instructorId: row.instructor_id,
      instructorName: row.instructor_name,
      collegeId: row.college_id,
      collegeName: row.college_name,
    },
  });
});

app.get(
  '/api/instructor/me',
  requireRole('instructor'),
  (req: AuthenticatedRequest, res: Response) => {
    res.json({
      instructor: {
        instructorId: req.session?.sub,
        instructorName: req.session?.name,
        collegeId: req.session?.collegeId,
        collegeName: req.session?.collegeName,
      },
    });
  }
);

async function startServer(): Promise<void> {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`VoltMaster server listening on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
