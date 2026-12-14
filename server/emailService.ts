import crypto from 'node:crypto';

export const RESEND_CONFIG = {
  targetEmail: 'contact@cobra.zone',
  defaultSender: 'COBRA ELDIDI NOTE <contact@cobra.zone>',
  fallbackSender: 'COBRA ELDIDI NOTE <onboarding@resend.dev>',
};

const DEFAULT_SUPABASE_URL = 'https://ntzxeeuyqkxyijxfxgwz.supabase.co';
const DEFAULT_SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im50enhlZXV5cWt4eWlqeGZ4Z3d6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUzMTU4NjgsImV4cCI6MjEwMDg5MTg2OH0.U788f6c9wgYub6eiobrgn72BQaTR6_ALblYeCvYghdE';

export interface ServerEnv {
  RESEND_API_KEY?: string;
  VITE_RESEND_API_KEY?: string;
  EXPO_PUBLIC_RESEND_API_KEY?: string;
  SUPABASE_URL?: string;
  VITE_SUPABASE_URL?: string;
  EXPO_PUBLIC_SUPABASE_URL?: string;
  SUPABASE_ANON_KEY?: string;
  VITE_SUPABASE_ANON_KEY?: string;
  EXPO_PUBLIC_SUPABASE_ANON_KEY?: string;
  SUPABASE_SECRET_KEY?: string;
  SUPABASE_SERVICE_ROLE_KEY?: string;
  EXPO_PUBLIC_SUPABASE_SECRET_KEY?: string;
  OTP_SECRET?: string;
}

export interface HandlerResponse {
  status: number;
  body: Record<string, unknown>;
}

const usedNonces = new Map<string, number>();

function pruneUsedNonces(now: number) {
  for (const [nonce, exp] of usedNonces.entries()) {
    if (exp < now) {
      usedNonces.delete(nonce);
    }
  }
}

function getResendApiKey(env: ServerEnv): string {
  return (
    env.RESEND_API_KEY ||
    env.VITE_RESEND_API_KEY ||
    env.EXPO_PUBLIC_RESEND_API_KEY ||
    ''
  ).trim();
}

function getSupabaseConfig(env: ServerEnv) {
  const url = (
    env.SUPABASE_URL ||
    env.VITE_SUPABASE_URL ||
    env.EXPO_PUBLIC_SUPABASE_URL ||
    DEFAULT_SUPABASE_URL
  )
    .replace(/[\r\n\s]+/g, '')
    .trim();

  const anonKey = (
    env.SUPABASE_ANON_KEY ||
    env.VITE_SUPABASE_ANON_KEY ||
    env.EXPO_PUBLIC_SUPABASE_ANON_KEY ||
    DEFAULT_SUPABASE_ANON_KEY
  )
    .replace(/[\r\n\s]+/g, '')
    .trim();

  const secretKey = (
    env.SUPABASE_SECRET_KEY ||
    env.SUPABASE_SERVICE_ROLE_KEY ||
    env.EXPO_PUBLIC_SUPABASE_SECRET_KEY ||
    ''
  )
    .replace(/[\r\n\s]+/g, '')
    .trim();

  return { url, anonKey, secretKey };
}

function getOtpSecret(env: ServerEnv): string {
  const configured = (env.OTP_SECRET || getResendApiKey(env) || '').trim();
  if (configured) return configured;
  return `${DEFAULT_SUPABASE_ANON_KEY}_cobra_otp_fallback`;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function signHmac(payload: string, secret: string): string {
  return crypto.createHmac('sha256', secret).update(payload).digest('hex');
}

function safeCompareHex(a: string, b: string): boolean {
  if (!a || !b || a.length !== b.length) return false;
  try {
    return crypto.timingSafeEqual(Buffer.from(a, 'hex'), Buffer.from(b, 'hex'));
  } catch {
    return false;
  }
}

async function sendViaResend(
  apiKey: string,
  payload: {
    to: string[];
    replyTo?: string;
    subject: string;
    html: string;
    text: string;
  },
): Promise<{ success: boolean; id?: string; error?: string }> {
  if (!apiKey) {
    return {
      success: false,
      error:
        'Resend API key is not configured on the server. Set RESEND_API_KEY in environment variables.',
    };
  }

  const attemptSend = async (sender: string) => {
    const requestBody: Record<string, unknown> = {
      from: sender,
      to: payload.to,
      subject: payload.subject,
      html: payload.html,
      text: payload.text,
    };

    if (payload.replyTo) {
      requestBody.reply_to = payload.replyTo;
    }

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    const result = (await response.json().catch(() => ({}))) as {
      id?: string;
      message?: string;
    };
    if (!response.ok) {
      throw new Error(
        result?.message || `HTTP ${response.status}: Failed to send email via Resend`,
      );
    }
    return result;
  };

  try {
    const result = await attemptSend(RESEND_CONFIG.defaultSender);
    return { success: true, id: result?.id };
  } catch (primaryErr) {
    const msg = primaryErr instanceof Error ? primaryErr.message : String(primaryErr);
    if (
      msg.toLowerCase().includes('domain') ||
      msg.toLowerCase().includes('not verified') ||
      msg.toLowerCase().includes('from')
    ) {
      try {
        const fallbackResult = await attemptSend(RESEND_CONFIG.fallbackSender);
        return { success: true, id: fallbackResult?.id };
      } catch (fallbackErr) {
        const fbMsg =
          fallbackErr instanceof Error ? fallbackErr.message : String(fallbackErr);
        return { success: false, error: fbMsg };
      }
    }
    return { success: false, error: msg };
  }
}

export async function handleContactEmailRequest(
  rawBody: unknown,
  env: ServerEnv,
): Promise<HandlerResponse> {
  const body = (rawBody && typeof rawBody === 'object' ? rawBody : {}) as Record<
    string,
    unknown
  >;

  const firstName = typeof body.firstName === 'string' ? body.firstName.trim() : '';
  const lastName = typeof body.lastName === 'string' ? body.lastName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const queryDetails =
    typeof body.queryDetails === 'string' ? body.queryDetails.trim() : '';

  if (!firstName || !email || !queryDetails) {
    return {
      status: 400,
      body: {
        success: false,
        error: 'Please fill in your name, email, and query details.',
      },
    };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      status: 400,
      body: {
        success: false,
        error: 'Please enter a valid email address.',
      },
    };
  }

  const fullName = [firstName, lastName].filter(Boolean).join(' ') || 'Website Visitor';
  const dateFormatted = new Date().toLocaleString('en-GB', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const safeFullName = escapeHtml(fullName);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone || 'Not provided');
  const safeQuery = escapeHtml(queryDetails);

  const subject = `[COBRA Website Contact] Inquiry from ${fullName}`;
  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Website Contact Inquiry</title>
</head>
<body style="margin: 0; padding: 20px; background-color: #0d1527; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #E0E6ED;">
  <div style="max-width: 640px; margin: 0 auto; background-color: #131E35; border-radius: 14px; border: 1px solid #1E2D4A; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.5);">
    <div style="background: linear-gradient(135deg, #0f1d38 0%, #172a50 100%); padding: 24px 28px; border-bottom: 2px solid #00D4FF;">
      <div style="margin-bottom: 12px;">
        <span style="font-size: 18px; font-weight: 800; letter-spacing: 1.5px; color: #FFFFFF;">COBRA <span style="color: #00D4FF; font-weight: 400;">ELDIDI NOTE</span></span>
        <span style="float: right; background-color: rgba(0, 212, 255, 0.15); color: #00D4FF; font-size: 12px; font-weight: 700; padding: 4px 10px; border-radius: 20px; border: 1px solid #00D4FF; text-transform: uppercase;">Contact Us</span>
      </div>
      <h1 style="margin: 0; font-size: 20px; color: #FFFFFF; font-weight: 700;">Website Contact &amp; Support Inquiry</h1>
      <p style="margin: 6px 0 0; font-size: 13px; color: #8F9CAE;">Submitted on ${escapeHtml(dateFormatted)}</p>
    </div>

    <div style="padding: 26px 28px;">
      <div style="background-color: #0E172A; border: 1px solid #1B2943; border-radius: 10px; padding: 18px 20px; margin-bottom: 24px;">
        <div style="font-size: 13px; font-weight: 700; text-transform: uppercase; color: #00D4FF; letter-spacing: 0.8px; margin-bottom: 12px;">Sender Details</div>
        <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
          <tr>
            <td style="padding: 4px 0; color: #7F8FA4; width: 120px;">Name:</td>
            <td style="padding: 4px 0; color: #FFFFFF; font-weight: 600;">${safeFullName}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0; color: #7F8FA4;">Email:</td>
            <td style="padding: 4px 0; color: #FFFFFF;"><a href="mailto:${safeEmail}" style="color: #00D4FF; text-decoration: none;">${safeEmail}</a></td>
          </tr>
          <tr>
            <td style="padding: 4px 0; color: #7F8FA4;">Phone:</td>
            <td style="padding: 4px 0; color: #FFFFFF;">${safePhone}</td>
          </tr>
        </table>
      </div>

      <div style="margin-bottom: 24px;">
        <h2 style="font-size: 15px; color: #FFFFFF; margin: 0 0 10px; border-bottom: 1px solid #1E2D4A; padding-bottom: 6px;">Query Details</h2>
        <div style="background-color: #0E172A; border-left: 3px solid #00D4FF; padding: 14px 16px; border-radius: 4px; margin-top: 6px; font-size: 14px; line-height: 22px; color: #F0F4F8; white-space: pre-wrap;">${safeQuery}</div>
      </div>

      <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #1E2D4A; text-align: center; font-size: 12px; color: #64748B;">
        <p style="margin: 0 0 6px;">This message was submitted from the <b>COBRA Website Contact Us</b> page.</p>
        <p style="margin: 0;">Reply directly to this email to respond to <a href="mailto:${safeEmail}" style="color: #00D4FF; text-decoration: none;">${safeEmail}</a>.</p>
        <p style="margin: 10px 0 0; font-size: 11px; color: #475569;">&copy; ${new Date().getFullYear()} COBRA - The Real Techknowledgy. All rights reserved.</p>
      </div>
    </div>
  </div>
</body>
</html>`.trim();

  const text = [
    '======================================================',
    'COBRA WEBSITE - CONTACT US INQUIRY',
    '======================================================',
    `Submitted at: ${new Date().toISOString()}`,
    '',
    '--- SENDER INFORMATION ---',
    `Name:  ${fullName}`,
    `Email: ${email}`,
    `Phone: ${phone || 'Not provided'}`,
    '',
    '--- QUERY DETAILS ---',
    queryDetails,
    '',
    '------------------------------------------------------',
    `Reply directly to respond to ${email}.`,
    'COBRA - The Real Techknowledgy.',
  ].join('\n');

  const apiKey = getResendApiKey(env);
  const sendRes = await sendViaResend(apiKey, {
    to: [RESEND_CONFIG.targetEmail],
    replyTo: email,
    subject,
    html,
    text,
  });

  if (!sendRes.success) {
    return {
      status: 500,
      body: {
        success: false,
        error: sendRes.error || 'Failed to deliver inquiry email.',
      },
    };
  }

  return {
    status: 200,
    body: {
      success: true,
      id: sendRes.id,
    },
  };
}

function buildDeletionOtpEmail(otp: string): { html: string; text: string } {
  const text = `Hello,

We received a request to permanently delete your COBRA account.

To verify your identity and authorize this request, please use the One-Time Password (OTP) provided below.

Your Account Deletion Verification OTP:

[${otp}]

This OTP is valid for 5 minutes and can be used only once.

Important Security Notice:
- Do not share this OTP with anyone.
- COBRA will never ask you to disclose your OTP through calls or messages.
- If you did not initiate this request, please ignore this email. Your account will remain active.

Please note that your account will not be deleted until you successfully complete the verification and confirm the deletion process.

Thank you for using COBRA.

COBRA Cyber Vault
Secured by COBRA Cyber Vault

Your data, your control.

This is an automated email. Please do not reply.`;

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>COBRA Account Deletion Verification OTP</title>
</head>
<body style="margin: 0; padding: 20px; background-color: #f4f7fa; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #022A48;">
  <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; border: 1px solid #dcdcdc; overflow: hidden; box-shadow: 0 8px 24px rgba(2,42,72,0.08);">
    <div style="background-color: #022A48; padding: 24px 28px; border-bottom: 4px solid #ED3237;">
      <div style="font-size: 20px; font-weight: 800; letter-spacing: 1.5px; color: #FFFFFF;">COBRA <span style="color: #ED3237;">CYBER VAULT</span></div>
      <div style="margin-top: 6px; font-size: 13px; color: rgba(255,255,255,0.85);">Account Deletion Verification</div>
    </div>

    <div style="padding: 28px;">
      <p style="margin: 0 0 14px; font-size: 15px; line-height: 1.6;">Hello,</p>
      <p style="margin: 0 0 14px; font-size: 15px; line-height: 1.6;">We received a request to permanently delete your COBRA account.</p>
      <p style="margin: 0 0 20px; font-size: 15px; line-height: 1.6;">To verify your identity and authorize this request, please use the One-Time Password (OTP) provided below.</p>

      <div style="background-color: #f8fafc; border: 1.5px solid #022A48; border-radius: 12px; padding: 20px; text-align: center; margin: 0 0 20px;">
        <div style="font-size: 13px; font-weight: 700; color: #022A48; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 10px;">
          Your Account Deletion Verification OTP:
        </div>
        <div style="display: inline-block; background-color: #022A48; color: #FFFFFF; font-size: 28px; font-weight: 800; letter-spacing: 6px; padding: 12px 26px; border-radius: 10px; font-family: monospace;">
          [${escapeHtml(otp)}]
        </div>
        <div style="margin-top: 12px; font-size: 13px; color: #ED3237; font-weight: 600;">
          This OTP is valid for <strong>5 minutes</strong> and can be used only once.
        </div>
      </div>

      <div style="background-color: #fff5f5; border-left: 4px solid #ED3237; border-radius: 6px; padding: 16px 18px; margin-bottom: 20px;">
        <div style="font-size: 14px; font-weight: 700; color: #022A48; margin-bottom: 8px;">Important Security Notice:</div>
        <ul style="margin: 0; padding-left: 18px; font-size: 13.5px; line-height: 1.65; color: #022A48;">
          <li>Do not share this OTP with anyone.</li>
          <li>COBRA will never ask you to disclose your OTP through calls or messages.</li>
          <li>If you did not initiate this request, please ignore this email. Your account will remain active.</li>
        </ul>
      </div>

      <p style="margin: 0 0 18px; font-size: 14px; line-height: 1.6; color: #022A48;">
        Please note that your account will not be deleted until you successfully complete the verification and confirm the deletion process.
      </p>

      <p style="margin: 0 0 18px; font-size: 14px; line-height: 1.6; color: #022A48;">Thank you for using COBRA.</p>

      <div style="border-top: 1px solid #e2e8f0; padding-top: 16px; font-size: 13px; line-height: 1.6; color: #022A48;">
        <div style="font-weight: 800;">COBRA Cyber Vault</div>
        <div style="font-style: italic; color: #475569;">Secured by COBRA Cyber Vault</div>
        <div style="margin-top: 6px; font-weight: 700; color: #ED3237;">Your data, your control.</div>
        <div style="margin-top: 10px; font-size: 12px; color: #64748b;">This is an automated email. Please do not reply.</div>
      </div>
    </div>
  </div>
</body>
</html>`.trim();

  return { html, text };
}

async function verifyUserExistsInSupabase(
  cleanEmail: string,
  env: ServerEnv,
): Promise<{ exists: boolean; error?: string }> {
  if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) || /[%*,]/.test(cleanEmail)) {
    return { exists: false };
  }

  const { url, anonKey } = getSupabaseConfig(env);
  try {
    const endpoint = `${url}/rest/v1/users?select=id,email&email=ilike.${encodeURIComponent(
      cleanEmail,
    )}&limit=1`;
    const res = await fetch(endpoint, {
      method: 'GET',
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
        'Cache-Control': 'no-cache, no-store, must-revalidate',
      },
    });
    if (!res.ok) {
      return { exists: false, error: 'Unable to verify account right now.' };
    }
    const rows = (await res.json()) as Array<{ id?: string; email?: string }>;
    const matched = Array.isArray(rows)
      ? rows.find((r) => (r.email || '').trim().toLowerCase() === cleanEmail)
      : undefined;
    return { exists: Boolean(matched) };
  } catch {
    return { exists: false, error: 'Unable to connect to verification service.' };
  }
}

export async function handleDeleteAccountOtpRequest(
  rawBody: unknown,
  env: ServerEnv,
): Promise<HandlerResponse> {
  const body = (rawBody && typeof rawBody === 'object' ? rawBody : {}) as Record<
    string,
    unknown
  >;

  const action = typeof body.action === 'string' ? body.action.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const now = Date.now();
  pruneUsedNonces(now);

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      status: 400,
      body: { success: false, error: 'A valid registered email address is required.' },
    };
  }

  const secret = getOtpSecret(env);

  if (action === 'send') {
    const check = await verifyUserExistsInSupabase(email, env);
    if (check.error) {
      return { status: 502, body: { success: false, error: check.error } };
    }
    if (!check.exists) {
      return {
        status: 404,
        body: {
          success: false,
          error: 'No COBRA account found with this email address.',
        },
      };
    }

    const otp = String(crypto.randomInt(100000, 1000000));
    const expiresAt = now + 5 * 60 * 1000;
    const nonce = crypto.randomBytes(16).toString('hex');
    const sig = signHmac(`otp-v1:${email}:${otp}:${expiresAt}:${nonce}`, secret);

    const apiKey = getResendApiKey(env);
    const { html, text } = buildDeletionOtpEmail(otp);
    const sendRes = await sendViaResend(apiKey, {
      to: [email],
      subject: 'Your COBRA Account Deletion Verification OTP',
      html,
      text,
    });

    if (!sendRes.success) {
      return {
        status: 500,
        body: {
          success: false,
          error: sendRes.error || 'Failed to send verification OTP email.',
        },
      };
    }

    return {
      status: 200,
      body: {
        success: true,
        expiresAt,
        challenge: { expiresAt, nonce, sig },
      },
    };
  }

  if (action === 'verify') {
    const otp = typeof body.otp === 'string' ? body.otp.trim() : '';
    const challenge = (
      body.challenge && typeof body.challenge === 'object' ? body.challenge : {}
    ) as Record<string, unknown>;

    const expiresAt = Number(challenge.expiresAt || 0);
    const nonce = typeof challenge.nonce === 'string' ? challenge.nonce : '';
    const sig = typeof challenge.sig === 'string' ? challenge.sig : '';

    if (!/^\d{6}$/.test(otp) || !expiresAt || !nonce || !sig) {
      return {
        status: 400,
        body: { success: false, error: 'Please enter the valid 6-digit OTP.' },
      };
    }

    if (now > expiresAt) {
      return {
        status: 400,
        body: {
          success: false,
          error: 'This OTP has expired (valid for 5 minutes). Please request a new OTP.',
        },
      };
    }

    if (usedNonces.has(nonce)) {
      return {
        status: 400,
        body: {
          success: false,
          error: 'This OTP has already been used. Please request a new OTP.',
        },
      };
    }

    const expectedSig = signHmac(`otp-v1:${email}:${otp}:${expiresAt}:${nonce}`, secret);
    if (!safeCompareHex(sig, expectedSig)) {
      return {
        status: 400,
        body: {
          success: false,
          error: 'Invalid OTP. Please check the code and try again.',
        },
      };
    }

    usedNonces.set(nonce, expiresAt);

    const tokenExp = now + 10 * 60 * 1000;
    const tokenNonce = crypto.randomBytes(16).toString('hex');
    const tokenSig = signHmac(
      `del-v1:${email}:${tokenExp}:${tokenNonce}`,
      secret,
    );

    return {
      status: 200,
      body: {
        success: true,
        deleteAuthToken: { expiresAt: tokenExp, nonce: tokenNonce, sig: tokenSig },
      },
    };
  }

  if (action === 'confirm-delete') {
    const token = (
      body.deleteAuthToken && typeof body.deleteAuthToken === 'object'
        ? body.deleteAuthToken
        : {}
    ) as Record<string, unknown>;
    const expiresAt = Number(token.expiresAt || 0);
    const nonce = typeof token.nonce === 'string' ? token.nonce : '';
    const sig = typeof token.sig === 'string' ? token.sig : '';
    const targetId = typeof body.id === 'string' ? body.id.trim() : '';

    if (!expiresAt || !nonce || !sig || now > expiresAt || usedNonces.has(nonce)) {
      return {
        status: 401,
        body: {
          success: false,
          error: 'Verification session expired or invalid. Please verify OTP again.',
        },
      };
    }

    const expectedSig = signHmac(`del-v1:${email}:${expiresAt}:${nonce}`, secret);
    if (!safeCompareHex(sig, expectedSig)) {
      return {
        status: 401,
        body: { success: false, error: 'Invalid deletion authorization token.' },
      };
    }

    usedNonces.set(nonce, expiresAt);

    const { url, secretKey } = getSupabaseConfig(env);
    if (
      secretKey &&
      targetId &&
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(targetId)
    ) {
      try {
        await fetch(`${url}/auth/v1/admin/users/${targetId}`, {
          method: 'DELETE',
          headers: {
            apikey: secretKey,
            Authorization: `Bearer ${secretKey}`,
          },
        });
      } catch {
        // Best-effort auth.users cleanup
      }
    }

    return {
      status: 200,
      body: { success: true },
    };
  }

  return {
    status: 400,
    body: { success: false, error: 'Unsupported action.' },
  };
}
