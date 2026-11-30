import 'dotenv/config';
import path from 'node:path';
import express, { Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';
import {
  handleAdminClaim,
  handleAdminLogin,
  handleAdminStatus,
  handleCreateInstructor,
  handleDeleteInstructor,
  handleInstructorLogin,
  handleInstructorMe,
  handleListInstructors,
  handleUpdateInstructorPassword,
} from './api/_lib/authCore.ts';

const PORT = 3000;

const app = express();
app.use(express.json({ limit: '64kb' }));

app.use('/api', (_req: Request, res: Response, next) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  next();
});

function bodyObject(req: Request): Record<string, unknown> {
  return req.body && typeof req.body === 'object'
    ? (req.body as Record<string, unknown>)
    : {};
}

// --- MASTER ADMIN AUTH ROUTES ---
app.get('/api/admin/status', async (_req: Request, res: Response) => {
  const result = await handleAdminStatus();
  res.status(result.status).json(result.body);
});

app.post('/api/admin/claim', async (req: Request, res: Response) => {
  const result = await handleAdminClaim(bodyObject(req));
  res.status(result.status).json(result.body);
});

app.post('/api/admin/login', async (req: Request, res: Response) => {
  const result = await handleAdminLogin(bodyObject(req));
  res.status(result.status).json(result.body);
});

// --- INSTRUCTOR ACCOUNT MANAGEMENT (MASTER ADMIN ONLY) ---
app.get('/api/instructors', async (req: Request, res: Response) => {
  const result = await handleListInstructors(req.headers.authorization);
  res.status(result.status).json(result.body);
});

app.post('/api/instructors', async (req: Request, res: Response) => {
  const result = await handleCreateInstructor(
    req.headers.authorization,
    bodyObject(req)
  );
  res.status(result.status).json(result.body);
});

app.patch('/api/instructors/:instructorId/password', async (req: Request, res: Response) => {
  const result = await handleUpdateInstructorPassword(
    req.headers.authorization,
    req.params.instructorId || '',
    bodyObject(req)
  );
  res.status(result.status).json(result.body);
});

app.delete('/api/instructors/:instructorId', async (req: Request, res: Response) => {
  const result = await handleDeleteInstructor(
    req.headers.authorization,
    req.params.instructorId || ''
  );
  res.status(result.status).json(result.body);
});

// --- INSTRUCTOR LOGIN ---
app.post('/api/instructor/login', async (req: Request, res: Response) => {
  const result = await handleInstructorLogin(bodyObject(req));
  res.status(result.status).json(result.body);
});

app.get('/api/instructor/me', (req: Request, res: Response) => {
  const result = handleInstructorMe(req.headers.authorization);
  res.status(result.status).json(result.body);
});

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
