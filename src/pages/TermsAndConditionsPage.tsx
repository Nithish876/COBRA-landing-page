import React from 'react';
import { TERMS_CONDITIONS_BLOCKS } from '../data/legalDocuments';
import { LegalDocumentView } from '../components/legal/LegalDocumentView';

export const TermsAndConditionsPage: React.FC = () => {
  return (
    <LegalDocumentView
      id="terms-and-conditions"
      pillTitle="TERMS & CONDITIONS"
      iconSrc="/assets/COBRA Website - Icons - Security.svg"
      iconAlt="COBRA ELDIDI NOTE Terms and Conditions"
      headlinePrimary="COBRA ELDIDI NOTE -"
      headlineAccent="TERMS & CONDITIONS"
      blocks={TERMS_CONDITIONS_BLOCKS}
      finalBannerText="Your data. Your control. • COBRA — The Real Techknowledgy."
      relatedLinks={[
        {
          label: 'Privacy Policy',
          page: 'elno-privacy',
          href: '/elno-privacy',
          description: 'How COBRA handles your information',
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

export default TermsAndConditionsPage;
