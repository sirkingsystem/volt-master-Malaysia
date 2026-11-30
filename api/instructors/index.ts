import {
  handleCreateInstructor,
  handleListInstructors,
} from '../_lib/authCore.js';
import {
  getAuthHeader,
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
  const authHeader = getAuthHeader(req);

  if (req.method === 'GET') {
    const result = await handleListInstructors(authHeader);
    sendJson(res, result.status, result.body);
    return;
  }

  if (req.method === 'POST') {
    let body: Record<string, unknown>;
    try {
      body = await parseJsonBody(req);
    } catch (err) {
      const code = err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400;
      sendJson(res, code, { error: 'Permintaan JSON tidak sah.' });
      return;
    }

    const result = await handleCreateInstructor(authHeader, body);
    sendJson(res, result.status, result.body);
    return;
  }

  methodNotAllowed(res, ['GET', 'POST']);
}
