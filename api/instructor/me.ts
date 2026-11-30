import { handleInstructorMe } from '../_lib/authCore';
import {
  getAuthHeader,
  methodNotAllowed,
  sendJson,
  VercelLikeRequest,
  VercelLikeResponse,
} from '../_lib/vercelHttp';

export default function handler(
  req: VercelLikeRequest,
  res: VercelLikeResponse
): void {
  if (req.method !== 'GET') {
    methodNotAllowed(res, ['GET']);
    return;
  }

  const result = handleInstructorMe(getAuthHeader(req));
  sendJson(res, result.status, result.body);
}
