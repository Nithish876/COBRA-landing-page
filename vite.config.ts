import type { IncomingMessage, ServerResponse } from 'node:http';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import {
  handleContactEmailRequest,
  handleDeleteAccountOtpRequest,
  type ServerEnv,
} from './server/emailService.ts';

async function readJsonBody(req: IncomingMessage): Promise<unknown> {
  const chunks: Uint8Array[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  return raw ? JSON.parse(raw) : {};
}

function attachApiMiddleware(
  middlewares: {
    use: (
      path: string,
      handler: (req: IncomingMessage, res: ServerResponse, next: () => void) => void,
    ) => void;
  },
  env: ServerEnv,
) {
  middlewares.use('/api/send-email', async (req, res, next) => {
    if (req.method !== 'POST') {
      if (req.method === 'OPTIONS') {
        res.statusCode = 204;
        res.end();
        return;
      }
      next();
      return;
    }

    try {
      const body = await readJsonBody(req);
      const result = await handleContactEmailRequest(body, env);
      res.statusCode = result.status;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(result.body));
    } catch {
      res.statusCode = 400;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ success: false, error: 'Invalid JSON payload' }));
    }
  });

  middlewares.use('/api/delete-account-otp', async (req, res, next) => {
    if (req.method !== 'POST') {
      if (req.method === 'OPTIONS') {
        res.statusCode = 204;
        res.end();
        return;
      }
      next();
      return;
    }

    try {
      const body = await readJsonBody(req);
      const result = await handleDeleteAccountOtpRequest(body, env);
      res.statusCode = result.status;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(result.body));
    } catch {
      res.statusCode = 400;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ success: false, error: 'Invalid JSON payload' }));
    }
  });
}

function cobraApiPlugin(): Plugin {
  return {
    name: 'cobra-api-middleware',
    configureServer(server) {
      const env = { ...process.env, ...loadEnv(server.config.mode, process.cwd(), '') } as ServerEnv;
      attachApiMiddleware(server.middlewares, env);
    },
    configurePreviewServer(server) {
      const env = { ...process.env, ...loadEnv('production', process.cwd(), '') } as ServerEnv;
      attachApiMiddleware(server.middlewares, env);
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), cobraApiPlugin()],
});
