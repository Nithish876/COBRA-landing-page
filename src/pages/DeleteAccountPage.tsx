import React, { useEffect, useState } from 'react';
import {
  deleteUserAccountFromSupabase,
  lookupUserForDeletion,
  sendAccountDeletionOtp,
  verifyAccountDeletionOtp,
  type AccountLookupRow,
  type DeleteAuthToken,
  type OtpChallenge,
} from '../services/supabaseAccountService';
import { useNavStore } from '../stores/useNavStore';
import type { PageType } from '../types';

type DeletionStep = 'request' | 'otp' | 'confirm' | 'deleted';

function maskEmailAddress(email: string): string {
  const [local, domain] = email.split('@');
  if (!local || !domain) return email;
  if (local.length <= 2) return `${local[0] || '*'}***@${domain}`;
  return `${local.slice(0, 2)}${'*'.repeat(Math.min(6, local.length - 2))}@${domain}`;
}

export const DeleteAccountPage: React.FC = () => {
  const setCurrentPage = useNavStore((state) => state.setCurrentPage);

  const [step, setStep] = useState<DeletionStep>('request');
  const [identifier, setIdentifier] = useState('');
  const [matchedUser, setMatchedUser] = useState<AccountLookupRow | null>(null);
  const [otpMode, setOtpMode] = useState<'resend' | 'supabase'>('resend');
  const [otpChallenge, setOtpChallenge] = useState<OtpChallenge | null>(null);
  const [deleteAuthToken, setDeleteAuthToken] = useState<DeleteAuthToken | null>(null);
  const [otpCode, setOtpCode] = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);
  const [otpSecondsLeft, setOtpSecondsLeft] = useState(0);
  const [deleteCountdown, setDeleteCountdown] = useState(7);

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  // Resend cooldown timer (matches EditProfilePasswordModal.tsx 30s cooldown)
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const t = setTimeout(() => setResendCooldown((prev) => prev - 1), 1000);
    return () => clearTimeout(t);
  }, [resendCooldown]);

  // 5-minute OTP validity countdown
  useEffect(() => {
    if (step !== 'otp' || otpSecondsLeft <= 0) return;
    const t = setTimeout(() => setOtpSecondsLeft((prev) => prev - 1), 1000);
    return () => clearTimeout(t);
  }, [step, otpSecondsLeft]);

  // 7-second final confirmation safety countdown (mirrors ProfileScreen.tsx)
  useEffect(() => {
    if (step !== 'confirm' || deleteCountdown <= 0) return;
    const t = setTimeout(() => setDeleteCountdown((prev) => (prev > 0 ? prev - 1 : 0)), 1000);
    return () => clearTimeout(t);
  }, [step, deleteCountdown]);

  const navigateTo = (e: React.MouseEvent, page: PageType) => {
    e.preventDefault();
    setCurrentPage(page);
  };

  const resetToStart = () => {
    setStep('request');
    setMatchedUser(null);
    setOtpChallenge(null);
    setDeleteAuthToken(null);
    setOtpCode('');
    setResendCooldown(0);
    setOtpSecondsLeft(0);
    setDeleteCountdown(7);
    setErrorMsg(null);
    setStatusMsg(null);
  };

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanInput = identifier.trim();
    if (!cleanInput) {
      setErrorMsg('Please enter your registered email address or COBRA ID.');
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    setStatusMsg(null);

    try {
      const lookupRes = await lookupUserForDeletion(cleanInput);
      if (lookupRes.status === 'error') {
        setErrorMsg(lookupRes.error);
        return;
      }
      if (lookupRes.status === 'not_found') {
        setErrorMsg(
          'No COBRA account was found with this email address or COBRA ID. Please verify your details and try again.',
        );
        return;
      }

      const otpRes = await sendAccountDeletionOtp(lookupRes.userRow.email);
      if (!otpRes.success) {
        setErrorMsg(otpRes.error || 'Failed to send verification OTP. Please try again.');
        return;
      }

      setMatchedUser(lookupRes.userRow);
      setOtpMode(otpRes.mode || 'resend');
      setOtpChallenge(otpRes.challenge || null);
      setOtpCode('');
      setResendCooldown(30);
      setOtpSecondsLeft(300);
      setStatusMsg(
        `A 6-digit verification OTP has been sent to ${maskEmailAddress(lookupRes.userRow.email)}. Valid for 5 minutes.`,
      );
      setStep('otp');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (!matchedUser?.email || isLoading || resendCooldown > 0) return;
    setIsLoading(true);
    setErrorMsg(null);
    setStatusMsg(null);

    try {
      const otpRes = await sendAccountDeletionOtp(matchedUser.email);
      if (!otpRes.success) {
        setErrorMsg(otpRes.error || 'Failed to resend verification OTP.');
        return;
      }
      setOtpMode(otpRes.mode || 'resend');
      setOtpChallenge(otpRes.challenge || null);
      setOtpCode('');
      setResendCooldown(30);
      setOtpSecondsLeft(300);
      setStatusMsg(
        `A new 6-digit OTP has been sent to ${maskEmailAddress(matchedUser.email)}. Valid for 5 minutes.`,
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!matchedUser?.email) return;

    const cleanOtp = otpCode.trim();
    if (!/^\d{6}$/.test(cleanOtp)) {
      setErrorMsg('Please enter the 6-digit OTP sent to your registered email.');
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    setStatusMsg(null);

    try {
      const verifyRes = await verifyAccountDeletionOtp({
        email: matchedUser.email,
        otp: cleanOtp,
        mode: otpMode,
        challenge: otpChallenge,
      });

      if (!verifyRes.success) {
        setErrorMsg(verifyRes.error || 'Invalid or expired OTP. Please try again.');
        return;
      }

      setDeleteAuthToken(verifyRes.deleteAuthToken || null);
      setDeleteCountdown(7);
      setStep('confirm');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirmPermanentDeletion = async () => {
    if (!matchedUser || isLoading || deleteCountdown > 0) return;
    setIsLoading(true);
    setErrorMsg(null);

    try {
      const deleteRes = await deleteUserAccountFromSupabase(
        matchedUser,
        deleteAuthToken,
      );

      if (!deleteRes.success) {
        setErrorMsg(
          deleteRes.error ||
            'Could not complete account deletion from our servers. Please try again or contact contact@cobra.zone.',
        );
        return;
      }

      setIdentifier('');
      setOtpCode('');
      setOtpChallenge(null);
      setDeleteAuthToken(null);
      setStep('deleted');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setIsLoading(false);
    }
  };

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins}:${String(rem).padStart(2, '0')}`;
  };

  return (
    <div className="legal-page-wrapper" id="delete-account">
      <div className="legal-inner-container">
        {/* Top Centered Icon & Pill Title */}
        <div className="privacy-top-badge-group">
          <div className="privacy-icon-box">
            <img
              src="/assets/COBRA Website - Icons - Security.svg"
              alt="COBRA Account Deletion"
              style={{ width: '42px', height: '42px', display: 'block' }}
            />
          </div>
          <div className="privacy-pill-title">ACCOUNT DELETION</div>
        </div>

        {/* STEP 3: FINAL WARNING BEFORE DELETION */}
        {step === 'confirm' && matchedUser && (
          <section className="delete-warning-card">
            <div className="delete-warning-badge">FINAL WARNING BEFORE DELETION</div>
            <h1 className="delete-warning-title">Are You Absolutely Sure?</h1>
            <p className="delete-warning-lead">
              You are about to permanently delete your COBRA account (
              <strong>{maskEmailAddress(matchedUser.email)}</strong>).
            </p>

            <div className="delete-warning-list-box">
              <p className="delete-warning-subhead">This action will:</p>
              <ul className="legal-bullet-list">
                <li>
                  <span className="legal-bullet-diamond">◆</span>
                  <span>Permanently delete your COBRA account.</span>
                </li>
                <li>
                  <span className="legal-bullet-diamond">◆</span>
                  <span>Deactivate your COBRA Unique ID.</span>
                </li>
                <li>
                  <span className="legal-bullet-diamond">◆</span>
                  <span>Remove your associated account information and cloud-stored data.</span>
                </li>
                <li>
                  <span className="legal-bullet-diamond">◆</span>
                  <span>Revoke your access to COBRA services.</span>
                </li>
              </ul>
            </div>

            <p className="delete-warning-strong">
              This action is permanent and cannot be undone. Your account and deleted information cannot be recovered.
            </p>
            <p className="legal-para">
              If you wish to use COBRA again, you must register as a new user with a new COBRA Unique ID.
            </p>
            <p className="legal-para">
              Please make sure you have secured any important locally stored information before continuing.
            </p>
            <p className="delete-warning-question">
              Do you really want to permanently delete your account?
            </p>

            {errorMsg && <div className="delete-error-banner">{errorMsg}</div>}

            <div className="delete-confirm-actions">
              <button
                type="button"
                className="delete-btn-cancel"
                onClick={resetToStart}
                disabled={isLoading}
              >
                Cancel
              </button>
              <button
                type="button"
                className="delete-btn-danger"
                onClick={handleConfirmPermanentDeletion}
                disabled={isLoading || deleteCountdown > 0}
              >
                {isLoading
                  ? 'Deleting Account...'
                  : deleteCountdown > 0
                    ? `Permanently Delete My Account (${deleteCountdown}s)`
                    : 'Permanently Delete My Account'}
              </button>
            </div>
          </section>
        )}

        {/* STEP 4: ACCOUNT SUCCESSFULLY DELETED CONFIRMATION PAGE */}
        {step === 'deleted' && (
          <section className="delete-success-card">
            <div className="success-icon-badge" style={{ width: '56px', height: '56px', fontSize: '26px' }}>
              ✓
            </div>
            <h1 className="privacy-foundation-title" style={{ marginBottom: '16px' }}>
              Your COBRA Account Has Been{' '}
              <span className="text-red">Successfully Deleted</span>
            </h1>

            <p className="legal-para">
              Your COBRA account deletion request has been completed successfully.
            </p>
            <p className="legal-para">
              Your account and associated information have been permanently deleted from COBRA services.
            </p>

            <div className="delete-remember-box">
              <h2 className="delete-remember-heading">Please remember:</h2>
              <ul className="legal-bullet-list">
                <li>
                  <span className="legal-bullet-diamond">◆</span>
                  <span>Your previous COBRA Unique ID is permanently deactivated.</span>
                </li>
                <li>
                  <span className="legal-bullet-diamond">◆</span>
                  <span>Your deleted account cannot be restored.</span>
                </li>
                <li>
                  <span className="legal-bullet-diamond">◆</span>
                  <span>You will no longer have access to your previous account.</span>
                </li>
                <li>
                  <span className="legal-bullet-diamond">◆</span>
                  <span>
                    If you wish to return to COBRA in the future, you must register again as a new user and obtain a new COBRA Unique ID.
                  </span>
                </li>
              </ul>
            </div>

            <p className="legal-para">Thank you for being a part of the COBRA journey.</p>
            <p className="legal-para">We appreciate the trust you placed in us.</p>
            <p className="legal-para is-bold" style={{ marginTop: '12px' }}>
              We wish you all the best!
            </p>
            <p className="legal-para is-bold" style={{ marginBottom: '4px' }}>
              — Team COBRA
            </p>
            <p className="legal-para" style={{ fontStyle: 'italic', color: 'var(--accent-red)', fontWeight: 600 }}>
              The Real Techknowledgy
            </p>

            <div className="form-submit-row" style={{ marginTop: '24px' }}>
              <button
                type="button"
                className="btn-submit-pill"
                onClick={(e) => navigateTo(e, 'home')}
              >
                Return to Home
              </button>
            </div>
          </section>
        )}

        {/* STEPS 1 & 2: OVERVIEW + INTERACTIVE REQUEST / OTP VERIFICATION */}
        {(step === 'request' || step === 'otp') && (
          <>
            {/* Card 1: Delete Your COBRA Account Overview (Exact copy from prompt) */}
            <section className="privacy-foundation-card" style={{ marginBottom: '28px' }}>
              <h1 className="privacy-foundation-title">
                Delete Your <span className="text-red">COBRA Account</span>
              </h1>
              <p className="privacy-foundation-text">We&apos;re sorry to see you go.</p>
              <p className="privacy-foundation-text">
                Deleting your COBRA account is a permanent action that will remove your account and its associated information from COBRA services, including your <strong>ELDIDI NOTE</strong> account-related data.
              </p>

              <p className="legal-para is-bold" style={{ marginTop: '18px' }}>
                Before proceeding, please understand the following:
              </p>
              <ul className="legal-bullet-list">
                <li>
                  <span className="legal-bullet-diamond">◆</span>
                  <span>Your COBRA account and associated profile information will be permanently deleted.</span>
                </li>
                <li>
                  <span className="legal-bullet-diamond">◆</span>
                  <span>Your COBRA Unique ID will no longer be valid.</span>
                </li>
                <li>
                  <span className="legal-bullet-diamond">◆</span>
                  <span>Your ELDIDI NOTE account-related information and associated cloud-stored data will be permanently removed.</span>
                </li>
                <li>
                  <span className="legal-bullet-diamond">◆</span>
                  <span>You will lose access to your account and its associated services.</span>
                </li>
                <li>
                  <span className="legal-bullet-diamond">◆</span>
                  <span>This action cannot be reversed, and your deleted account cannot be restored.</span>
                </li>
                <li>
                  <span className="legal-bullet-diamond">◆</span>
                  <span>
                    If you wish to use COBRA services again in the future, you must register as a new user and receive a new COBRA Unique ID.
                  </span>
                </li>
              </ul>

              <p className="privacy-foundation-text" style={{ marginTop: '16px' }}>
                Please ensure that you have exported or backed up any important information stored locally in ELDIDI NOTE before proceeding.
              </p>
              <p className="privacy-foundation-text">
                If you are certain about your decision, you can continue with the account deletion process.
              </p>
              <p className="privacy-foundation-highlight">
                Your privacy and security remain our priority.
              </p>
              <p className="legal-para is-bold" style={{ marginBottom: 0 }}>
                — Team COBRA
              </p>
            </section>

            {/* Card 2: Clear Account Deletion Request Submission Form */}
            <section className="delete-form-card" style={{ marginBottom: '28px' }}>
              <h2 className="delete-section-title">
                SUBMIT <span className="text-red">ACCOUNT DELETION REQUEST</span>
              </h2>
              <p className="delete-section-subtitle">
                To protect your account against unauthorized deletion, we verify your identity with a single-use 6-digit One-Time Password (OTP) sent to your registered email address before deletion proceeds.
              </p>

              {step === 'request' ? (
                <form onSubmit={handleRequestOtp} className="delete-request-form">
                  <div className="form-field-group">
                    <label htmlFor="delete-identifier" className="form-red-label">
                      Registered Email Address or COBRA ID
                    </label>
                    <input
                      id="delete-identifier"
                      type="text"
                      value={identifier}
                      onChange={(e) => {
                        setIdentifier(e.target.value);
                        if (errorMsg) setErrorMsg(null);
                      }}
                      placeholder="Enter your registered email or COBRA ID"
                      className="form-rounded-input"
                      autoComplete="email"
                      disabled={isLoading}
                      required
                    />
                  </div>

                  {errorMsg && <div className="delete-error-banner">{errorMsg}</div>}

                  <div className="form-submit-row">
                    <button
                      type="submit"
                      id="delete-send-otp-btn"
                      className="delete-btn-danger"
                      disabled={isLoading}
                    >
                      {isLoading ? 'Verifying Account & Sending OTP...' : 'Send Deletion Verification OTP'}
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp} className="delete-request-form">
                  {statusMsg && <div className="delete-status-banner">{statusMsg}</div>}

                  <div className="delete-otp-meta-row">
                    <span>
                      Account: <strong>{matchedUser ? maskEmailAddress(matchedUser.email) : ''}</strong>
                    </span>
                    <span className="delete-otp-timer">
                      {otpSecondsLeft > 0
                        ? `Expires in ${formatTimer(otpSecondsLeft)}`
                        : 'OTP expired — please resend'}
                    </span>
                  </div>

                  <div className="form-field-group">
                    <label htmlFor="delete-otp-input" className="form-red-label">
                      6-Digit Verification OTP
                    </label>
                    <input
                      id="delete-otp-input"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={otpCode}
                      onChange={(e) => {
                        setOtpCode(e.target.value.replace(/[^0-9]/g, ''));
                        if (errorMsg) setErrorMsg(null);
                      }}
                      placeholder="Enter 6-digit OTP"
                      className="form-rounded-input delete-otp-input"
                      disabled={isLoading}
                      required
                    />
                  </div>

                  {errorMsg && <div className="delete-error-banner">{errorMsg}</div>}

                  <div className="delete-otp-actions">
                    <button
                      type="submit"
                      id="delete-verify-otp-btn"
                      className="delete-btn-danger"
                      disabled={isLoading || otpCode.trim().length !== 6}
                    >
                      {isLoading ? 'Verifying OTP...' : 'Verify OTP & Continue'}
                    </button>

                    <button
                      type="button"
                      className="delete-btn-secondary"
                      onClick={handleResendOtp}
                      disabled={isLoading || resendCooldown > 0}
                    >
                      {resendCooldown > 0 ? `Resend OTP (${resendCooldown}s)` : 'Resend OTP'}
                    </button>

                    <button
                      type="button"
                      className="delete-btn-link"
                      onClick={resetToStart}
                      disabled={isLoading}
                    >
                      Use a different account
                    </button>
                  </div>
                </form>
              )}
            </section>

            {/* Card 3: How to Request Account Deletion */}
            <section className="legal-section-card" style={{ marginBottom: '28px' }}>
              <h2 className="legal-section-heading">How to Request COBRA Account Deletion</h2>
              <p className="legal-para">
                You can permanently delete your COBRA account and ELDIDI NOTE cloud-stored account records using any of the following official methods:
              </p>
              <ul className="legal-bullet-list">
                <li>
                  <span className="legal-bullet-diamond">◆</span>
                  <span>
                    <strong>Online Deletion Portal (Above):</strong> Enter your registered email address or COBRA ID, verify your identity with the 6-digit single-use OTP (valid for 5 minutes), confirm the final warning, and permanently delete your account immediately.
                  </span>
                </li>
                <li>
                  <span className="legal-bullet-diamond">◆</span>
                  <span>
                    <strong>In-App Account Management (ELDIDI NOTE App):</strong> Open ELDIDI NOTE → navigate to <strong>Profile</strong> → scroll to <strong>Account Management</strong> → tap <strong>Unlock with Master Password</strong> → confirm with your <strong>Account Password</strong> → complete the confirmation countdown to permanently delete your account (an encrypted local backup is saved to your device first).
                  </span>
                </li>
                <li>
                  <span className="legal-bullet-diamond">◆</span>
                  <span>
                    <strong>Email Support Request:</strong> If you need assistance, email{' '}
                    <a href="mailto:contact@cobra.zone" className="legal-inline-link">
                      contact@cobra.zone
                    </a>{' '}
                    from your registered email address with the subject &ldquo;COBRA Account Deletion Request&rdquo;.
                  </span>
                </li>
              </ul>
            </section>

            {/* Two Navy Cards: What Data Will Be Deleted & Retention Exceptions */}
            <div className="security-two-cards-grid" style={{ marginBottom: '28px' }}>
              <div className="security-navy-card">
                <div className="security-navy-content">
                  <h2 className="security-navy-title">
                    DATA THAT <span className="text-red">WILL BE DELETED</span>
                  </h2>
                  <p className="security-navy-intro">
                    Upon confirmation of your verified deletion request, the following account information and associated cloud data are permanently removed from COBRA&apos;s active systems:
                  </p>
                  <ul className="security-points-list">
                    <li>
                      <span className="point-title-red">Account Identity &amp; Credentials</span> — Your COBRA account record, email address, hashed password, COBRA Unique ID, COBRA Relationship ID (CR_ID), CUID, and referral code.
                    </li>
                    <li>
                      <span className="point-title-red">Profile Information</span> — Your first name, last name, full name, date of birth, gender, nationality, state, occupation, and mobile number.
                    </li>
                    <li>
                      <span className="point-title-red">Cloud-Stored Profile Media</span> — Any profile avatar image files uploaded to COBRA cloud storage (avatars bucket).
                    </li>
                    <li>
                      <span className="point-title-red">Server Settings &amp; Entitlements</span> — Encrypted security settings, application preferences, onboarding flags, and account plan linkage stored on our backend.
                    </li>
                  </ul>
                </div>
                <div className="security-navy-banner-red">
                  Local ELDIDI NOTE entries stay on your device under your control; previously exported external backups are not automatically deleted by COBRA.
                </div>
              </div>

              <div className="security-navy-card">
                <div className="security-navy-content">
                  <h2 className="security-navy-title">
                    RETENTION <span className="text-red">EXCEPTIONS</span>
                  </h2>
                  <p className="security-navy-intro">
                    Consistent with our Privacy Policy and Terms &amp; Conditions, certain limited records may be retained only where legally required or reasonably necessary for legitimate purposes:
                  </p>
                  <ul className="security-points-list">
                    <li>
                      <span className="point-title-red">Legal &amp; Regulatory Obligations</span> — Limited records required to comply with applicable Indian laws, tax or accounting rules, court orders, or lawful government requests.
                    </li>
                    <li>
                      <span className="point-title-red">Google Play Transaction Records</span> — Purchase, billing, and refund records administered through Google Play Store remain subject to Google Play&apos;s policies and statutory financial retention rules.
                    </li>
                    <li>
                      <span className="point-title-red">Security, Fraud Prevention &amp; Disputes</span> — Minimal audit or communication records needed to investigate abuse, resolve active disputes, prevent fraud, or enforce legal rights.
                    </li>
                  </ul>
                </div>
                <div className="security-navy-banner-red">
                  Any retained exception records are strictly limited in scope and never include your private local notes or Master Password.
                </div>
              </div>
            </div>

            {/* Bottom Related Links */}
            <div className="delete-footer-links-row">
              <a
                href="/privacy-policy"
                onClick={(e) => navigateTo(e, 'privacy-policy')}
                className="legal-quick-link-chip"
              >
                <span className="legal-quick-link-title">Privacy Policy</span>
                <span className="legal-quick-link-desc">Review how COBRA handles and protects data</span>
              </a>
              <a
                href="/terms-and-conditions"
                onClick={(e) => navigateTo(e, 'terms-and-conditions')}
                className="legal-quick-link-chip"
              >
                <span className="legal-quick-link-title">Terms &amp; Conditions</span>
                <span className="legal-quick-link-desc">Review Section 14 on Account Deletion</span>
              </a>
              <a
                href="/#contact"
                onClick={(e) => navigateTo(e, 'contact')}
                className="legal-quick-link-chip"
              >
                <span className="legal-quick-link-title">Contact Support</span>
                <span className="legal-quick-link-desc">Reach Team COBRA at contact@cobra.zone</span>
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default DeleteAccountPage;
