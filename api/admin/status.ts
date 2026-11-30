import { handleAdminStatus } from '../_lib/authCore.js';
import {
  methodNotAllowed,
  sendJson,
  VercelLikeRequest,
  VercelLikeResponse,
} from '../_lib/vercelHttp.js';

export default async function handler(
  req: VercelLikeRequest,
  res: VercelLikeResponse
): Promise<void> {
  if (req.method !== 'GET') {
    methodNotAllowed(res, ['GET']);
    return;
  }
  const result = await handleAdminStatus();
  sendJson(res, result.status, result.body);
}
