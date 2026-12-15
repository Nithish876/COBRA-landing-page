import React from 'react';
import { PRIVACY_POLICY_BLOCKS } from '../data/legalDocuments';
import { LegalDocumentView } from '../components/legal/LegalDocumentView';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <LegalDocumentView
      id="privacy-policy"
      pillTitle="PRIVACY POLICY"
      iconSrc="/assets/COBRA Website - Icons - Privacy.svg"
      iconAlt="COBRA ELDIDI NOTE Privacy Policy"
      headlinePrimary="COBRA ELDIDI NOTE -"
      headlineAccent="PRIVACY POLICY"
      blocks={PRIVACY_POLICY_BLOCKS}
      finalBannerText="Your data, your control. • COBRA ELDIDI NOTE • Secured by COBRA Cyber Vault"
      relatedLinks={[
        {
          label: 'Terms & Conditions',
          page: 'elno-t&c',
          href: '/elno-t&c',
          description: 'Read usage terms & licensing',
        },
        {
          label: 'Delete Your Account',
          page: 'elno-account-deletion',
          href: '/elno-account-deletion',
          description: 'Request permanent account deletion',
        },
      ]}
    />
  );
};

export default PrivacyPolicyPage;
