import type { IncomingMessage, ServerResponse } from 'node:http';
import { handleDeleteAccountOtpRequest } from '../server/emailService.js';
import type { ServerEnv } from '../server/emailService.js';

async function readJsonBody(req: IncomingMessage): Promise<unknown> {
  const maybeReq = req as IncomingMessage & { body?: unknown };
  if (maybeReq.body !== undefined) {
    if (typeof maybeReq.body === 'string') {
      return JSON.parse(maybeReq.body);
    }
    return maybeReq.body;
  }

  const chunks: Uint8Array[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  return raw ? JSON.parse(raw) : {};
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ success: false, error: 'Method not allowed' }));
    return;
  }

  try {
    const body = await readJsonBody(req);
    const result = await handleDeleteAccountOtpRequest(
      body,
      process.env as ServerEnv,
    );
    res.statusCode = result.status;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(result.body));
  } catch (err) {
    console.error('delete-account-otp error:', err);
    res.statusCode = 400;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ success: false, error: 'Invalid request body' }));
  }
}
