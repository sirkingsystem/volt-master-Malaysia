import type { IncomingMessage, ServerResponse } from 'node:http';

export interface VercelLikeRequest extends IncomingMessage {
  query?: Record<string, string | string[] | undefined>;
  body?: unknown;
}

export interface VercelLikeResponse extends ServerResponse {
  status?: (statusCode: number) => VercelLikeResponse;
  json?: (body: unknown) => void;
}

const MAX_BODY_BYTES = 64 * 1024;

export function sendJson(
  res: VercelLikeResponse,
  status: number,
  body: Record<string, unknown>
): void {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    const statusRes = res.status(status);
    if (typeof statusRes.json === 'function') {
      statusRes.json(body);
      return;
    }
  }
  res.statusCode = status;
  res.end(JSON.stringify(body));
}

export function methodNotAllowed(
  res: VercelLikeResponse,
  allowedMethods: string[]
): void {
  res.setHeader('Allow', allowedMethods.join(', '));
  sendJson(res, 405, { error: 'Kaedah HTTP tidak dibenarkan.' });
}

export function getAuthHeader(req: VercelLikeRequest): string | undefined {
  const raw = req.headers.authorization;
  if (Array.isArray(raw)) return raw[0];
  return raw;
}

export function getQueryParam(
  req: VercelLikeRequest,
  key: string
): string {
  const val = req.query?.[key];
  if (Array.isArray(val) && val[0]) {
    try {
      return decodeURIComponent(val[0]);
    } catch {
      return val[0];
    }
  }
  if (typeof val === 'string' && val) {
    try {
      return decodeURIComponent(val);
    } catch {
      return val;
    }
  }
  if (key === 'instructorId' && typeof req.url === 'string') {
    const cleanPath = req.url.split('?')[0] || '';
    const match = cleanPath.match(/^\/api\/instructors\/([^/]+)(?:\/password)?\/?$/);
    if (match?.[1]) {
      try {
        return decodeURIComponent(match[1]);
      } catch {
        return match[1];
      }
    }
  }
  return '';
}

export async function parseJsonBody(
  req: VercelLikeRequest
): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === 'string') {
    const parsed = JSON.parse(req.body || '{}');
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
  }

  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;

    req.on('data', (chunk: Buffer | string) => {
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      totalBytes += buf.length;
      if (totalBytes > MAX_BODY_BYTES) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(buf);
    });

    req.on('end', () => {
      if (chunks.length === 0) {
        resolve({});
        return;
      }
      try {
        const rawText = Buffer.concat(chunks).toString('utf8').trim();
        if (!rawText) {
          resolve({});
          return;
        }
        const parsed = JSON.parse(rawText);
        resolve(
          parsed && typeof parsed === 'object'
            ? (parsed as Record<string, unknown>)
            : {}
        );
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });

    req.on('error', (err) => {
      reject(err);
    });
  });
}
