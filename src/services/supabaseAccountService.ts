import { createClient } from '@supabase/supabase-js';

const DEFAULT_SUPABASE_URL = 'https://ntzxeeuyqkxyijxfxgwz.supabase.co';
const DEFAULT_SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im50enhlZXV5cWt4eWlqeGZ4Z3d6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUzMTU4NjgsImV4cCI6MjEwMDg5MTg2OH0.U788f6c9wgYub6eiobrgn72BQaTR6_ALblYeCvYghdE';

const rawUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined) || DEFAULT_SUPABASE_URL;
const rawKey =
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) || DEFAULT_SUPABASE_ANON_KEY;

export const supabaseUrl = rawUrl.replace(/[\r\n\s]+/g, '').trim();
export const supabaseKey = rawKey.replace(/[\r\n\s]+/g, '').trim();

const safeWebFetch: typeof fetch = async (input, init) => {
  const url =
    typeof input === 'string'
      ? input
      : input instanceof URL
        ? input.toString()
        : (input as Request).url;

  const newInit: RequestInit = { ...(init || {}) };
  const method = (newInit.method || 'GET').toUpperCase();
  if (method === 'GET' && url.includes('/rest/v1/')) {
    if (newInit.cache === 'no-store' || newInit.cache === 'no-cache') {
      delete newInit.cache;
    }
    const headers = new Headers(newInit.headers);
    headers.set('Cache-Control', 'no-cache, no-store, must-revalidate');
    headers.set('Pragma', 'no-cache');
    headers.set('Expires', '0');
    newInit.headers = headers;
  }
  return fetch(url, newInit);
};

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
    detectSessionInUrl: false,
  },
  global: {
    fetch: safeWebFetch,
  },
});

export interface AccountLookupRow {
  id: string;
  cuid?: string | null;
  crid?: string | null;
  cobra_id?: string | null;
  email: string;
  first_name?: string | null;
  full_name?: string | null;
}

export interface OtpChallenge {
  expiresAt: number;
  nonce: string;
  sig: string;
}

export interface DeleteAuthToken {
  expiresAt: number;
  nonce: string;
  sig: string;
}

/**
 * Mirrors resolveEmailForLogin in modules/auth/utils/supabaseUserService.ts.
 * Resolves an identifier (email, cobraId, mobile, cuid, crid) to the registered email.
 */
export async function resolveEmailForAccountDeletion(
  identifier: string,
): Promise<string | null> {
  const clean = identifier.trim().toLowerCase();
  if (!clean) return null;
  if (clean.includes('@')) {
    return clean;
  }

  // Prevent PostgREST filter syntax characters
  if (/[,()*%]/.test(clean)) {
    return null;
  }

  try {
    const { data: rpcEmail, error: rpcError } = await supabase.rpc(
      'resolve_email_for_login',
      { identifier: clean },
    );
    if (!rpcError && rpcEmail && typeof rpcEmail === 'string') {
      return rpcEmail.toLowerCase().trim();
    }
  } catch {
    // Fallback to table query
  }

  try {
    const { data, error } = await supabase
      .from('users')
      .select('email')
      .or(
        `cobra_id.ilike.${clean},mobile_number.ilike.${clean},cuid.ilike.${clean},crid.ilike.${clean}`,
      )
      .limit(1)
      .maybeSingle();

    if (!error && data?.email) {
      return String(data.email).toLowerCase().trim();
    }
  } catch {
    // Ignore
  }

  return null;
}

/**
 * Mirrors checkEmailRegistrationFresh in modules/auth/utils/supabaseUserService.ts.
 * Verifies against Supabase public.users whether the account exists.
 */
export async function lookupUserForDeletion(identifier: string): Promise<
  | { status: 'exists'; userRow: AccountLookupRow }
  | { status: 'not_found' }
  | { status: 'error'; error: string }
> {
  const cleanInput = identifier.trim().toLowerCase();
  if (!cleanInput) {
    return { status: 'not_found' };
  }

  const resolvedEmail = await resolveEmailForAccountDeletion(cleanInput);
  if (!resolvedEmail || !resolvedEmail.includes('@') || /[%*,]/.test(resolvedEmail)) {
    return { status: 'not_found' };
  }

  try {
    let { data, error } = await supabase
      .from('users')
      .select('id, cuid, crid, cobra_id, email, first_name, full_name')
      .ilike('email', resolvedEmail)
      .limit(1)
      .maybeSingle();

    if (
      error &&
      /jwt|sub claim|invalid claim|session/i.test(error.message || '')
    ) {
      await supabase.auth.signOut({ scope: 'local' }).catch(() => {});
      const retry = await supabase
        .from('users')
        .select('id, cuid, crid, cobra_id, email, first_name, full_name')
        .ilike('email', resolvedEmail)
        .limit(1)
        .maybeSingle();
      data = retry.data;
      error = retry.error;
    }

    if (error) {
      return {
        status: 'error',
        error:
          'Unable to verify your account right now. Please check your internet connection and try again.',
      };
    }

    if (data?.email && String(data.email).trim().toLowerCase() === resolvedEmail) {
      return {
        status: 'exists',
        userRow: data as AccountLookupRow,
      };
    }

    return { status: 'not_found' };
  } catch (err) {
    return {
      status: 'error',
      error:
        err instanceof Error
          ? err.message
          : 'Unable to verify your account right now. Please try again.',
    };
  }
}

export async function sendAccountDeletionOtp(email: string): Promise<{
  success: boolean;
  mode?: 'resend' | 'supabase';
  challenge?: OtpChallenge;
  expiresAt?: number;
  error?: string;
}> {
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail) {
    return { success: false, error: 'Email address is required.' };
  }

  try {
    const res = await fetch('/api/delete-account-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'send', email: cleanEmail }),
    });

    if (res.status !== 404) {
      const data = (await res.json().catch(() => ({}))) as {
        success?: boolean;
        challenge?: OtpChallenge;
        expiresAt?: number;
        error?: string;
      };
      if (res.ok && data.success && data.challenge) {
        return {
          success: true,
          mode: 'resend',
          challenge: data.challenge,
          expiresAt: data.expiresAt,
        };
      }
      return {
        success: false,
        error: data.error || 'Failed to send verification OTP. Please try again.',
      };
    }
  } catch {
    // Fall through to Supabase Auth OTP fallback only if API route is unreachable
  }

  // Fallback to Supabase Auth OTP if server API route is not present
  try {
    const { error } = await supabase.auth.signInWithOtp({
      email: cleanEmail,
      options: { shouldCreateUser: false },
    });

    if (error) {
      if (error.message.toLowerCase().includes('rate limit')) {
        return {
          success: false,
          error:
            'Email rate limit exceeded. Please wait a few minutes before requesting another OTP.',
        };
      }
      return { success: false, error: error.message };
    }

    return {
      success: true,
      mode: 'supabase',
      expiresAt: Date.now() + 5 * 60 * 1000,
    };
  } catch (err) {
    return {
      success: false,
      error:
        err instanceof Error ? err.message : 'Failed to send verification OTP.',
    };
  }
}

export async function verifyAccountDeletionOtp(params: {
  email: string;
  otp: string;
  mode: 'resend' | 'supabase';
  challenge?: OtpChallenge | null;
}): Promise<{
  success: boolean;
  deleteAuthToken?: DeleteAuthToken;
  error?: string;
}> {
  const cleanEmail = params.email.trim().toLowerCase();
  const cleanOtp = params.otp.trim();

  if (!cleanEmail || !/^\d{6}$/.test(cleanOtp)) {
    return { success: false, error: 'Please enter a valid 6-digit OTP.' };
  }

  if (params.mode === 'resend') {
    try {
      const res = await fetch('/api/delete-account-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'verify',
          email: cleanEmail,
          otp: cleanOtp,
          challenge: params.challenge,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        success?: boolean;
        deleteAuthToken?: DeleteAuthToken;
        error?: string;
      };
      if (res.ok && data.success && data.deleteAuthToken) {
        return { success: true, deleteAuthToken: data.deleteAuthToken };
      }
      return { success: false, error: data.error || 'Invalid or expired OTP.' };
    } catch {
      return {
        success: false,
        error: 'Unable to verify OTP right now. Please try again.',
      };
    }
  }

  // Supabase Auth OTP verification (mirrors verifySignupOtp / verifyRecoveryOtp)
  try {
    let result = await supabase.auth.verifyOtp({
      email: cleanEmail,
      token: cleanOtp,
      type: 'email',
    });

    if (result.error) {
      const recoveryAttempt = await supabase.auth.verifyOtp({
        email: cleanEmail,
        token: cleanOtp,
        type: 'recovery',
      });
      if (!recoveryAttempt.error) {
        result = recoveryAttempt;
      }
    }

    if (result.error) {
      const signupAttempt = await supabase.auth.verifyOtp({
        email: cleanEmail,
        token: cleanOtp,
        type: 'signup',
      });
      if (!signupAttempt.error) {
        result = signupAttempt;
      }
    }

    if (!result.error && (result.data?.session || result.data?.user)) {
      return { success: true };
    }

    return {
      success: false,
      error: result.error?.message || 'Invalid or expired OTP.',
    };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Failed to verify OTP.',
    };
  }
}

/**
 * Mirrors deleteUserAccountFromSupabase in modules/auth/utils/supabaseUserService.ts.
 * Permanently deletes user's record from Supabase "users" table, removes any uploaded avatars,
 * invokes optional backend auth cleanup RPCs/endpoint, and verifies complete removal.
 */
export async function deleteUserAccountFromSupabase(
  userRecord: AccountLookupRow,
  deleteAuthToken?: DeleteAuthToken | null,
): Promise<{ success: boolean; error?: string }> {
  try {
    const cleanEmail = (userRecord.email || '').trim().toLowerCase();
    const targetCuid = (userRecord.cuid || '').trim();
    const targetId = (userRecord.id || '').trim();

    if (!cleanEmail && !targetCuid) {
      return { success: false, error: 'User identifier not found.' };
    }

    // 1. Best-effort cleanup of avatar files in storage bucket
    if (targetCuid) {
      try {
        const { data: avatarFiles } = await supabase.storage
          .from('avatars')
          .list(targetCuid);
        if (avatarFiles && avatarFiles.length > 0) {
          const paths = avatarFiles.map((f) => `${targetCuid}/${f.name}`);
          await supabase.storage.from('avatars').remove(paths);
        }
      } catch {
        // Skip storage cleanup if unavailable
      }
    }

    // 2. Delete matching rows from public.users table
    if (cleanEmail) {
      const { error: emailDeleteErr } = await supabase
        .from('users')
        .delete()
        .ilike('email', cleanEmail);
      if (emailDeleteErr) {
        console.warn('Supabase email row delete warning:', emailDeleteErr.message);
      }
    }

    if (targetCuid) {
      await supabase.from('users').delete().eq('cuid', targetCuid);
      const isUuid =
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
          targetCuid,
        );
      if (isUuid) {
        await supabase.from('users').delete().eq('id', targetCuid);
      }
    }

    if (
      targetId &&
      targetId !== targetCuid &&
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        targetId,
      )
    ) {
      await supabase.from('users').delete().eq('id', targetId);
    }

    // 3. Optional RPC to also purge auth.users if configured on Supabase backend
    for (const rpcName of [
      'delete_user_account',
      'delete_own_account',
      'delete_user',
    ]) {
      try {
        const { error: rpcErr } = await supabase.rpc(rpcName);
        if (!rpcErr) break;
      } catch {
        // Ignore if RPC not defined
      }
    }

    // 4. Optional server-side auth.users cleanup if verified with Resend OTP token
    if (deleteAuthToken && cleanEmail) {
      try {
        await fetch('/api/delete-account-otp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'confirm-delete',
            email: cleanEmail,
            id: targetId || targetCuid,
            deleteAuthToken,
          }),
        });
      } catch {
        // Best-effort auth cleanup
      }
    }

    // 5. Verify no record remains in public.users table
    if (cleanEmail) {
      const { data: remainingByEmail, error: checkEmailErr } = await supabase
        .from('users')
        .select('id, email')
        .ilike('email', cleanEmail)
        .limit(1)
        .maybeSingle();

      if (checkEmailErr) {
        return {
          success: false,
          error:
            checkEmailErr.message ||
            'Failed to verify account deletion in database.',
        };
      }
      if (remainingByEmail) {
        return {
          success: false,
          error:
            'Account record could not be removed from database. Please check database delete permissions.',
        };
      }
    }

    if (targetCuid) {
      const { data: remainingByCuid, error: checkCuidErr } = await supabase
        .from('users')
        .select('id, cuid')
        .eq('cuid', targetCuid)
        .limit(1)
        .maybeSingle();

      if (!checkCuidErr && remainingByCuid) {
        return {
          success: false,
          error: 'Account record could not be removed from database.',
        };
      }
    }

    await supabase.auth.signOut().catch(() => {});
    return { success: true };
  } catch (err) {
    return {
      success: false,
      error:
        err instanceof Error
          ? err.message
          : 'Failed to delete account from server.',
    };
  }
}
