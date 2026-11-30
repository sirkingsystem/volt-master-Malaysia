import { handleInstructorLogin } from '../_lib/authCore.js';
import {
  methodNotAllowed,
  parseJsonBody,
  sendJson,
  VercelLikeRequest,
  VercelLikeResponse,
} from '../_lib/vercelHttp.js';

export default async function handler(
  req: VercelLikeRequest,
  res: VercelLikeResponse
): Promise<void> {
  if (req.method !== 'POST') {
    methodNotAllowed(res, ['POST']);
    return;
  }

  let body: Record<string, unknown>;
  try {
    body = await parseJsonBody(req);
  } catch (err) {
    const code = err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400;
    sendJson(res, code, { error: 'Permintaan JSON tidak sah.' });
    return;
  }

  const result = await handleInstructorLogin(body);
  sendJson(res, result.status, result.body);
}
