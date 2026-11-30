import { handleUpdateInstructorPassword } from '../../_lib/authCore.js';
import {
  getAuthHeader,
  getQueryParam,
  methodNotAllowed,
  parseJsonBody,
  sendJson,
  VercelLikeRequest,
  VercelLikeResponse,
} from '../../_lib/vercelHttp.js';

export default async function handler(
  req: VercelLikeRequest,
  res: VercelLikeResponse
): Promise<void> {
  if (req.method !== 'PATCH') {
    methodNotAllowed(res, ['PATCH']);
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

  const instructorId = getQueryParam(req, 'instructorId');
  const result = await handleUpdateInstructorPassword(
    getAuthHeader(req),
    instructorId,
    body
  );
  sendJson(res, result.status, result.body);
}
