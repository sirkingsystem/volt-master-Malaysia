import { handleDeleteInstructor } from '../_lib/authCore.js';
import {
  getAuthHeader,
  getQueryParam,
  methodNotAllowed,
  sendJson,
  VercelLikeRequest,
  VercelLikeResponse,
} from '../_lib/vercelHttp.js';

export default async function handler(
  req: VercelLikeRequest,
  res: VercelLikeResponse
): Promise<void> {
  if (req.method !== 'DELETE') {
    methodNotAllowed(res, ['DELETE']);
    return;
  }

  const instructorId = getQueryParam(req, 'instructorId');
  const result = await handleDeleteInstructor(getAuthHeader(req), instructorId);
  sendJson(res, result.status, result.body);
}
