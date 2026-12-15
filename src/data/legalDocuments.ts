export type LegalBlock =
  | { type: "title"; text: string }
  | { type: "meta"; label: string; value: string }
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string; bold?: boolean }
  | { type: "bullets"; items: string[] };

export const PRIVACY_POLICY_BLOCKS: LegalBlock[] = [
  { type: "title", text: "COBRA ELDIDI NOTE – Privacy Policy" },
  { type: "meta", label: "Effective Date:", value: "December 13th, 2026" },
  { type: "meta", label: "Last Updated:", value: "December 13th, 2026" },

  { type: "heading", text: "1. Introduction" },
  {
    type: "paragraph",
    text: 'COBRA ELDIDI NOTE ("ELDIDI NOTE", "the App", "we", "our", or "us") is a privacy-focused digital diary and personal information management application developed and operated by BABKRISH ELEGANT SOFTWARE TECHKNOWLOGY, operating under the brand name COBRA.',
  },
  {
    type: "paragraph",
    text: "ELDIDI NOTE is designed to provide users with a secure and private environment for storing and managing their personal information, notes, diary entries, reminders and other content.",
  },
  {
    type: "paragraph",
    text: "We believe that personal information belongs to the individual who creates it. Our business is not built upon collecting, accessing, selling, analysing or monetising users' personal diary contents.",
  },
  {
    type: "paragraph",
    text: "This Privacy Policy explains what information we collect, why we collect it, how it is protected, where it is stored, and the choices available to our users.",
  },
  { type: "paragraph", text: "Our fundamental privacy principle is:" },
  { type: "paragraph", text: "Your data, your control.", bold: true },

  { type: "heading", text: "2. Scope of This Privacy Policy" },
  { type: "paragraph", text: "This Privacy Policy applies to:" },
  {
    type: "bullets",
    items: [
      "The COBRA ELDIDI NOTE mobile application.",
      "User registration and account management.",
      "Subscription and plan management.",
      "Security and application configuration.",
      "Communication with COBRA.",
      "Voluntary feedback, crash reports and diagnostic information.",
      "Our official websites and related communication channels, where applicable.",
    ],
  },
  {
    type: "paragraph",
    text: "This Privacy Policy should be read together with our Terms & Conditions.",
  },

  { type: "heading", text: "3. Information We Collect" },
  {
    type: "paragraph",
    text: "We collect only the information necessary to operate ELDIDI NOTE, maintain user accounts, provide relevant services, protect account security and improve the application.",
  },
  { type: "heading", text: "3.1 Profile Information" },
  {
    type: "paragraph",
    text: "During registration, users may provide the following information:",
  },
  {
    type: "bullets",
    items: [
      "First Name",
      "Last Name",
      "Date of Birth",
      "Gender",
      "Mobile Number",
      "Occupation",
      "Nationality",
      "State of Residence",
    ],
  },
  {
    type: "paragraph",
    text: "Mandatory information: First Name, Last Name, Date of Birth and the information required to establish an account.",
  },
  {
    type: "paragraph",
    text: "Other profile information is optional. Users may choose not to provide optional information.",
  },
  {
    type: "paragraph",
    text: "We do not require users to disclose optional personal details merely to use the application unless a particular feature specifically requires such information.",
  },
  { type: "heading", text: "3.2 Account Information" },
  {
    type: "paragraph",
    text: "We collect and maintain information associated with a user's account, including:",
  },
  {
    type: "bullets",
    items: [
      "Email address",
      "User ID / Account identification",
      "Account credentials",
      "Subscription or plan information",
      "Account registration information",
      "Account status",
    ],
  },
  {
    type: "paragraph",
    text: "Account credentials are protected using the security mechanisms implemented by our authentication and account-management infrastructure. We do not intend to store account passwords in readable plain text.",
  },
  { type: "heading", text: "3.3 Account and Application Information" },
  {
    type: "paragraph",
    text: "To operate the application and maintain account functionality, we may store:",
  },
  {
    type: "bullets",
    items: [
      "Account registration date and time",
      "Account creation and update information",
      "Last account update information",
      "Subscription status and plan",
      "Security configuration",
      "Application configuration",
      "Relevant account verification information",
    ],
  },
  {
    type: "paragraph",
    text: "Security settings and application settings stored on our server are protected through encryption and are not intended to be stored as readable plain text.",
  },
  { type: "heading", text: "3.4 Basic Device Information" },
  {
    type: "paragraph",
    text: "ELDIDI NOTE may collect limited basic device information required for application compatibility, account security, operational functionality and troubleshooting.",
  },
  {
    type: "paragraph",
    text: "This information relates to the device and application environment and is not intended to collect the user's private personal content.",
  },
  {
    type: "paragraph",
    text: "Where additional or more detailed diagnostic information may help us identify technical issues, users may voluntarily choose to share such information.",
  },

  { type: "heading", text: "4. Information We Do Not Collect" },
  {
    type: "paragraph",
    text: "Privacy is a core principle of ELDIDI NOTE's architecture and business model.",
  },
  {
    type: "paragraph",
    text: "We do not collect, upload or store the contents of users' personal diary entries, notes or other private information created and stored within the application as part of our account-management server services.",
  },
  {
    type: "paragraph",
    text: "The following personal content is designed to remain under the user's control on their device:",
  },
  {
    type: "bullets",
    items: [
      "Personal diary entries",
      "Notes and written content",
      "Private information recorded by the user",
      "Personal content stored within ELDIDI NOTE",
      "The contents of users' private records and entries",
    ],
  },
  {
    type: "paragraph",
    text: "COBRA does not operate its business by accessing, collecting, analysing, selling or monetising this personal content.",
  },
  {
    type: "paragraph",
    text: "We do not use users' private diary contents for advertising, marketing, profiling, AI training or any other commercial purpose.",
  },

  { type: "heading", text: "5. Local Storage and Offline Functionality" },
  {
    type: "paragraph",
    text: "ELDIDI NOTE is designed with an offline-first approach.",
  },
  {
    type: "paragraph",
    text: "Users can access and manage supported personal information within the application without requiring an active internet connection.",
  },
  {
    type: "paragraph",
    text: "Personal diary contents and private records are stored locally on the user's device rather than being uploaded to COBRA's account-management servers.",
  },
  {
    type: "paragraph",
    text: "Internet connectivity may be required for certain account-related or online functions, including:",
  },
  {
    type: "bullets",
    items: [
      "Account registration and verification",
      "Sign-in and account authentication",
      "Account information updates",
      "Subscription or plan verification",
      "Communication with COBRA",
      "Feedback or voluntarily submitted information",
      "Other functions that specifically require online connectivity",
    ],
  },
  {
    type: "paragraph",
    text: "The availability of offline functionality may depend on the feature, device, application version and previously completed account verification.",
  },

  { type: "heading", text: "6. Data Storage and Third-Party Infrastructure" },
  { type: "heading", text: "6.1 Supabase" },
  {
    type: "paragraph",
    text: "ELDIDI NOTE currently uses Supabase as its backend infrastructure for account-related information and application services.",
  },
  {
    type: "paragraph",
    text: "Information stored through Supabase may include:",
  },
  {
    type: "bullets",
    items: [
      "Account and profile information",
      "User ID and account-related identifiers",
      "Subscription or plan information",
      "Account registration and update information",
      "Encrypted security settings",
      "Encrypted application settings",
      "Other necessary account-management information",
    ],
  },
  {
    type: "paragraph",
    text: "We do not use Supabase to store users' personal diary contents or private note contents as part of our intended ELDIDI NOTE architecture.",
  },
  {
    type: "paragraph",
    text: "Supabase acts as an infrastructure and service provider for our account-related services. Its processing of information is subject to its own terms, privacy practices, infrastructure and applicable contractual arrangements.",
  },
  { type: "heading", text: "6.2 Google Play" },
  {
    type: "paragraph",
    text: "ELDIDI NOTE is distributed through Google Play.",
  },
  {
    type: "paragraph",
    text: "Google Play may process information in connection with:",
  },
  {
    type: "bullets",
    items: [
      "Application downloads and installation",
      "Purchase transactions",
      "Subscription and plan payments",
      "Payment verification",
      "Refunds",
      "Platform security",
      "Application distribution and updates",
    ],
  },
  {
    type: "paragraph",
    text: "Pro Plan purchases are processed through Google Play's payment infrastructure.",
  },
  {
    type: "paragraph",
    text: "COBRA does not directly collect or store users' complete payment card details, banking credentials or other sensitive payment authentication information through ELDIDI NOTE.",
  },
  {
    type: "paragraph",
    text: "Google's processing of information is governed by Google's own privacy policies and applicable platform terms.",
  },
  { type: "heading", text: "6.3 No Other Third-Party Integration Currently" },
  {
    type: "paragraph",
    text: "At the time of this Privacy Policy, ELDIDI NOTE's primary external service providers are:",
  },
  {
    type: "bullets",
    items: [
      "Supabase – account-related backend and storage infrastructure.",
      "Google Play – application distribution and purchase processing.",
    ],
  },
  {
    type: "paragraph",
    text: "ELDIDI NOTE does not currently integrate third-party advertising networks, advertising platforms or unrelated third-party services for tracking users or monetising their personal information.",
  },
  {
    type: "paragraph",
    text: "If additional service providers are introduced in the future, this Privacy Policy will be updated as appropriate.",
  },

  { type: "heading", text: "7. Passwords, Master Password and Security" },
  {
    type: "paragraph",
    text: "ELDIDI NOTE uses multiple security mechanisms to protect user accounts and personal information.",
  },
  { type: "heading", text: "7.1 Account Password" },
  {
    type: "paragraph",
    text: "The account password is used for account authentication and access to account-related services.",
  },
  {
    type: "paragraph",
    text: "Account passwords are protected through the security mechanisms of the implemented authentication system. They are not intended to be stored in readable plain text.",
  },
  {
    type: "paragraph",
    text: "Users must maintain the confidentiality of their account credentials and must not share them with others.",
  },
  { type: "heading", text: "7.2 Master Password" },
  {
    type: "paragraph",
    text: "The Master Password is a critical component of ELDIDI NOTE's personal-data security architecture.",
  },
  {
    type: "paragraph",
    text: "It is designed to provide the user with control over access to protected personal information.",
  },
  {
    type: "paragraph",
    text: "COBRA does not provide a mechanism to retrieve or reveal a user's Master Password.",
  },
  {
    type: "paragraph",
    text: "Users are responsible for remembering and safely protecting their Master Password. Losing it may result in the permanent inability to access protected information, depending on the applicable security configuration.",
  },
  {
    type: "paragraph",
    text: "COBRA cannot guarantee recovery of information protected by a Master Password that the user has lost or forgotten.",
  },
  { type: "heading", text: "7.3 Encryption and Security Measures" },
  {
    type: "paragraph",
    text: "ELDIDI NOTE implements security mechanisms intended to protect personal information, including applicable encryption technologies, authentication controls, device security features and access restrictions.",
  },
  {
    type: "paragraph",
    text: "Depending on the device, application version and enabled features, security measures may include:",
  },
  {
    type: "bullets",
    items: [
      "AES-256-GCM encryption",
      "Android Keystore integration",
      "Biometric authentication",
      "Application locking",
      "Auto-lock mechanisms",
      "Encrypted backup functionality",
      "Screenshot restrictions in supported environments",
      "Account authentication and verification",
      "Additional security protections provided through COBRA Cyber Vault",
    ],
  },
  {
    type: "paragraph",
    text: "Security features may vary according to the user's device, operating system, plan and application version.",
  },
  {
    type: "paragraph",
    text: "No digital system can guarantee absolute security. Although we take reasonable steps to protect the information processed by our services, users should also maintain device security and protect their credentials.",
  },

  {
    type: "heading",
    text: "8. Feedback, Crash Reports and Diagnostic Information",
  },
  { type: "heading", text: "8.1 Voluntary Crash Reports" },
  {
    type: "paragraph",
    text: "ELDIDI NOTE provides users with the ability to voluntarily share crash-related information or technical reports to help COBRA identify and resolve application problems.",
  },
  {
    type: "paragraph",
    text: "Sharing such information is the user's choice.",
  },
  {
    type: "paragraph",
    text: "We do not intend to automatically collect private diary contents through voluntary crash reporting.",
  },
  { type: "heading", text: "8.2 Voluntary Diagnostic Information" },
  {
    type: "paragraph",
    text: "Users may choose to provide additional diagnostic information to help us investigate technical issues, improve application stability or provide support.",
  },
  {
    type: "paragraph",
    text: "The amount and type of information shared depends on the diagnostic information selected and submitted by the user.",
  },
  {
    type: "paragraph",
    text: "Users should review the information before submitting it and avoid including unnecessary sensitive personal information.",
  },
  { type: "heading", text: "8.3 Feedback and Suggestions" },
  {
    type: "paragraph",
    text: "Feedback, suggestions, complaints and support requests submitted directly to COBRA are currently received through our designated communication channels, including email.",
  },
  {
    type: "paragraph",
    text: "Such communications may contain information voluntarily provided by the user, including their email address, message content, screenshots or technical details.",
  },
  {
    type: "paragraph",
    text: "We use this information only for the purposes of responding to the user, understanding the reported issue, providing support and improving our services.",
  },
  {
    type: "paragraph",
    text: "We do not currently operate an independent in-app feedback server for collecting and storing feedback submissions.",
  },

  { type: "heading", text: "9. Analytics, Tracking and Advertising" },
  { type: "heading", text: "9.1 Analytics" },
  {
    type: "paragraph",
    text: "At the time of this Privacy Policy, ELDIDI NOTE does not use Google Analytics, Firebase Analytics or similar analytics platforms for user behaviour tracking.",
  },
  {
    type: "paragraph",
    text: "We do not currently analyse users' individual activity inside their private diary to build behavioural profiles.",
  },
  {
    type: "paragraph",
    text: "If analytics services are introduced in the future, we will disclose the relevant information and update this Privacy Policy as appropriate. Where consent is required by applicable law, such consent will be obtained before the relevant processing begins.",
  },
  { type: "heading", text: "9.2 User Tracking" },
  {
    type: "paragraph",
    text: "ELDIDI NOTE does not currently implement user tracking for advertising, behavioural profiling or commercial targeting.",
  },
  {
    type: "paragraph",
    text: "We do not track users across third-party applications or websites for advertising purposes.",
  },
  {
    type: "paragraph",
    text: "If any optional tracking or analytics functionality is introduced in the future, it will be subject to appropriate privacy disclosures, applicable legal requirements and user choices.",
  },
  { type: "heading", text: "9.3 Advertisements" },
  {
    type: "paragraph",
    text: "ELDIDI NOTE does not display third-party advertisements.",
  },
  {
    type: "paragraph",
    text: "We do not share users' personal information with advertising companies for the purpose of delivering advertisements.",
  },
  {
    type: "paragraph",
    text: "We do not sell personal information, private diary contents or user data to advertisers.",
  },
  {
    type: "paragraph",
    text: "Our business is based on providing software, security features and services, not on advertising or monetising users' private information.",
  },

  { type: "heading", text: "10. How We Use Information" },
  {
    type: "paragraph",
    text: "Information collected through ELDIDI NOTE may be used for the following legitimate operational purposes:",
  },
  {
    type: "bullets",
    items: [
      "Creating and maintaining user accounts.",
      "Verifying account identity and credentials.",
      "Providing sign-in and account authentication.",
      "Managing account information and profile settings.",
      "Managing subscription and plan status.",
      "Providing application functionality.",
      "Maintaining security and preventing unauthorised access.",
      "Identifying and resolving technical problems.",
      "Responding to user requests and complaints.",
      "Processing voluntarily submitted feedback.",
      "Improving application stability, compatibility and performance.",
      "Complying with applicable laws and legal obligations.",
    ],
  },
  {
    type: "paragraph",
    text: "We do not use personal diary contents for commercial profiling, advertising, data monetisation or AI training.",
  },

  { type: "heading", text: "11. Data Sharing and Disclosure" },
  {
    type: "paragraph",
    text: "COBRA does not sell, rent or trade users' personal information.",
  },
  {
    type: "paragraph",
    text: "We do not share users' personal diary contents with third parties for advertising, marketing, analytics or commercial purposes.",
  },
  {
    type: "paragraph",
    text: "Information may be processed by the service providers necessary to operate ELDIDI NOTE, particularly Supabase and Google Play, as described in this Privacy Policy.",
  },
  {
    type: "paragraph",
    text: "We may disclose limited information where disclosure is required by applicable law, a valid legal process, a competent governmental authority or a legally binding obligation.",
  },
  {
    type: "paragraph",
    text: "Where legally permitted, we will take reasonable steps to ensure that such disclosure is limited to the information legally required.",
  },

  { type: "heading", text: "12. Data Retention" },
  {
    type: "paragraph",
    text: "We retain account-related information for as long as reasonably necessary to maintain the user's account, provide the requested services, maintain security, administer subscriptions, resolve disputes and comply with applicable legal obligations.",
  },
  {
    type: "paragraph",
    text: "Information may be retained for a longer period where required by law or where necessary for legitimate legal, security or operational purposes.",
  },
  {
    type: "paragraph",
    text: "Users may request account deletion through the available account-management process or by contacting COBRA.",
  },
  {
    type: "paragraph",
    text: "Upon an account deletion request and subject to applicable legal requirements, we will take appropriate steps to delete or remove the account-related information associated with the account from our active systems.",
  },
  {
    type: "paragraph",
    text: "Certain information may be retained where legally required or reasonably necessary to address security issues, legal claims, financial records or other lawful obligations.",
  },

  { type: "heading", text: "13. Account Deletion and User Data" },
  {
    type: "paragraph",
    text: "Users may request deletion of their ELDIDI NOTE account.",
  },
  {
    type: "paragraph",
    text: "Account deletion may result in the permanent loss of access to account services, subscriptions, account-linked information and locally stored personal information, depending on the deletion process and application functionality.",
  },
  {
    type: "paragraph",
    text: "Users should take any necessary backup or export steps before initiating deletion.",
  },
  {
    type: "paragraph",
    text: "Information already stored locally on a user's device is under the user's control. Users should understand the consequences of deleting the application, clearing application storage, resetting their device or deleting their account before proceeding.",
  },
  {
    type: "paragraph",
    text: "Where account deletion is completed, COBRA will process the deletion of associated account information in accordance with our deletion procedures and applicable legal requirements.",
  },

  { type: "heading", text: "14. Backup and Recovery" },
  {
    type: "paragraph",
    text: "ELDIDI NOTE may provide backup and recovery functionality to allow users to preserve or restore their personal information.",
  },
  {
    type: "paragraph",
    text: "Users are responsible for protecting their backup files, choosing secure storage locations and safeguarding any passwords or credentials required to access encrypted backups.",
  },
  {
    type: "paragraph",
    text: "COBRA does not have access to users' private backup contents merely because a user creates or stores a backup file.",
  },
  {
    type: "paragraph",
    text: "Users should never share backup files or related passwords with unauthorised individuals.",
  },

  { type: "heading", text: "15. Children's Privacy" },
  {
    type: "paragraph",
    text: "ELDIDI NOTE is intended for individuals aged 18 years or older.",
  },
  {
    type: "paragraph",
    text: "The application is not intended to be used by children under the age of 18.",
  },
  {
    type: "paragraph",
    text: "We do not knowingly offer account registration to individuals under the minimum age specified in our Terms & Conditions.",
  },
  {
    type: "paragraph",
    text: "If we become aware that an account has been created by an individual who does not meet the applicable minimum age requirement, we may take appropriate steps, including restricting or deleting the account, subject to applicable law.",
  },

  { type: "heading", text: "16. User Rights and Choices" },
  {
    type: "paragraph",
    text: "Subject to applicable law, users may have the right to:",
  },
  {
    type: "bullets",
    items: [
      "Access their account information.",
      "Correct inaccurate account information.",
      "Update their profile information.",
      "Choose not to provide optional profile details.",
      "Request account deletion.",
      "Withdraw consent for optional information sharing.",
      "Decline voluntary crash reports or diagnostic submissions.",
      "Request clarification regarding information processed by COBRA.",
      "Submit privacy-related complaints or requests.",
    ],
  },
  {
    type: "paragraph",
    text: "Users can exercise applicable rights by contacting COBRA through the contact information provided in this Privacy Policy.",
  },
  {
    type: "paragraph",
    text: "We may request reasonable information to verify the identity of a person submitting a privacy-related request and to protect account security.",
  },

  { type: "heading", text: "17. Data Security and Security Incidents" },
  {
    type: "paragraph",
    text: "COBRA takes reasonable technical and organisational measures to protect the information processed through ELDIDI NOTE against unauthorised access, alteration, disclosure, loss or misuse.",
  },
  {
    type: "paragraph",
    text: "Security measures are designed to include appropriate access restrictions, encryption, authentication and operational safeguards.",
  },
  {
    type: "paragraph",
    text: "In the event of a security incident affecting personal information, COBRA will assess the incident and take appropriate steps in accordance with applicable law, including notifications to affected users or relevant authorities where legally required.",
  },
  {
    type: "paragraph",
    text: "Users are encouraged to report suspected security vulnerabilities or privacy concerns through our designated contact channels.",
  },

  { type: "heading", text: "18. International Processing" },
  {
    type: "paragraph",
    text: "Certain service providers, including infrastructure providers, may process information on servers located outside the user's country of residence.",
  },
  {
    type: "paragraph",
    text: "Where account-related information is processed internationally, such processing may be subject to the service provider's infrastructure, contractual arrangements and applicable data-protection laws.",
  },
  {
    type: "paragraph",
    text: "COBRA will take appropriate steps regarding such processing in accordance with applicable legal requirements.",
  },

  {
    type: "heading",
    text: "19. Future Changes to Services and Privacy Practices",
  },
  {
    type: "paragraph",
    text: "ELDIDI NOTE may evolve as COBRA develops additional functionality, improves security, expands its user base or introduces new services.",
  },
  {
    type: "paragraph",
    text: "If future versions introduce additional data collection, analytics, diagnostic services, tracking technologies, third-party integrations or other material changes to privacy practices, this Privacy Policy will be updated accordingly.",
  },
  {
    type: "paragraph",
    text: "Where required by applicable law, we will obtain user consent before introducing processing that requires such consent.",
  },
  {
    type: "paragraph",
    text: "We will not treat a future feature as currently active unless it has actually been implemented and made available.",
  },

  { type: "heading", text: "20. Changes to This Privacy Policy" },
  {
    type: "paragraph",
    text: "COBRA may update this Privacy Policy from time to time to reflect changes in application functionality, security measures, service providers, legal requirements or operational practices.",
  },
  {
    type: "paragraph",
    text: "The updated Privacy Policy will be published through our official website or application.",
  },
  {
    type: "paragraph",
    text: 'The "Last Updated" date will be revised when changes are made.',
  },
  {
    type: "paragraph",
    text: "Users are encouraged to review this Privacy Policy periodically to remain informed about our privacy practices.",
  },

  { type: "heading", text: "21. Grievance Redressal and Privacy Contact" },
  { type: "paragraph", text: "Users may contact COBRA regarding:" },
  {
    type: "bullets",
    items: [
      "Privacy-related questions.",
      "Requests concerning personal information.",
      "Account-related concerns.",
      "Data correction or deletion requests.",
      "Security concerns.",
      "Complaints relating to the application or its services.",
      "Clarification regarding this Privacy Policy.",
    ],
  },
  { type: "paragraph", text: "Grievance Contact Details", bold: true },
  {
    type: "meta",
    label: "Business Name:",
    value: "BABKRISH ELEGANT SOFTWARE TECHKNOWLOGY",
  },
  { type: "meta", label: "Brand:", value: "COBRA" },
  { type: "meta", label: "Grievance Contact Person:", value: "BABKRISH" },
  {
    type: "meta",
    label: "Address:",
    value:
      "COBRA, No. 36, Nethaji Street, M.A. Nagar, Redhills, Chennai – 600052, Tamil Nadu, India.",
  },
  { type: "meta", label: "Email:", value: "contact@cobra.zone" },
  {
    type: "paragraph",
    text: "We will make reasonable efforts to acknowledge and address privacy-related requests and grievances within the timeframes required by applicable law.",
  },

  { type: "heading", text: "22. Governing Law" },
  {
    type: "paragraph",
    text: "This Privacy Policy shall be interpreted in accordance with the applicable laws of India.",
  },
  {
    type: "paragraph",
    text: "Any privacy-related matters shall be subject to applicable Indian data-protection laws and other relevant legal requirements.",
  },

  { type: "heading", text: "23. Our Privacy Commitment" },
  {
    type: "paragraph",
    text: "ELDIDI NOTE is built upon the principle that privacy should be part of the application's design, not merely a promise written in a document.",
  },
  {
    type: "paragraph",
    text: "We believe that personal information stored within a digital diary should remain personal.",
  },
  {
    type: "paragraph",
    text: "COBRA does not build its business around users' private diary contents, and we do not intend to monetise personal information entrusted to ELDIDI NOTE.",
  },
  {
    type: "paragraph",
    text: "Our purpose is to provide technology, security and functionality while respecting the user's privacy and control over their personal information.",
  },
  { type: "paragraph", text: "Your data, your control.", bold: true },
  { type: "paragraph", text: "COBRA ELDIDI NOTE", bold: true },
  { type: "paragraph", text: "Uncompromised Security" },
  { type: "paragraph", text: "Secured by COBRA Cyber Vault" },
];

export const TERMS_CONDITIONS_BLOCKS: LegalBlock[] = [
  { type: "title", text: "COBRA ELDIDI NOTE" },
  { type: "title", text: "TERMS & CONDITIONS" },
  {
    type: "meta",
    label: "Effective Date:",
    value: "December 13th, 2026",
  },
  { type: "paragraph", text: "Welcome to COBRA ELDIDI NOTE." },
  {
    type: "paragraph",
    text: "These Terms & Conditions govern your access to, installation, purchase, and use of COBRA ELDIDI NOTE, its associated features, account services, and related functionalities.",
  },
  {
    type: "paragraph",
    text: 'ELDIDI NOTE is developed and provided by BABKRISH ELEGANT SOFTWARE TECHKNOWLOGY, operating under the COBRA brand ("COBRA", "we", "us", or "our").',
  },
  {
    type: "paragraph",
    text: "ELDIDI NOTE is designed to provide users with a private digital space to maintain personal notes, records, information, and other content with a focus on privacy, security, and user control.",
  },
  {
    type: "paragraph",
    text: "By downloading, installing, registering for, accessing, or using ELDIDI NOTE, you acknowledge that you have read, understood, and agreed to these Terms & Conditions. If you do not agree with these Terms, please do not use the application.",
  },

  { type: "heading", text: "1. Acceptance of Terms" },
  {
    type: "paragraph",
    text: "These Terms & Conditions constitute the agreement between you and COBRA concerning your use of ELDIDI NOTE.",
  },
  {
    type: "paragraph",
    text: "By creating or accessing your COBRA account or using ELDIDI NOTE, you agree to:",
  },
  {
    type: "bullets",
    items: [
      "Use the application in accordance with these Terms.",
      "Provide accurate and truthful information wherever required.",
      "Maintain the confidentiality of your account credentials and security information.",
      "Take responsibility for the information you enter, store, export, import, or maintain through the application.",
      "Respect applicable laws and the rights of others while using ELDIDI NOTE.",
    ],
  },
  {
    type: "paragraph",
    text: "These Terms apply to all users, including users of the Starter Plan, Pro Plan, Explorer access, and any other version or entitlement made available by COBRA.",
  },

  { type: "heading", text: "2. About COBRA ELDIDI NOTE" },
  {
    type: "paragraph",
    text: "COBRA ELDIDI NOTE is a privacy-focused digital diary and personal information management application developed to help users securely organize and maintain their personal information.",
  },
  {
    type: "paragraph",
    text: "The application may provide features such as:",
  },
  {
    type: "bullets",
    items: [
      "Personal notes and diary entries.",
      "Information management and categorization.",
      "Personal, confidential, financial, banking, internet-related, and other information records.",
      "Security locks and access-control features.",
      "Master Password protection.",
      "Biometric authentication, where supported.",
      "Backup and restoration functionality.",
      "Account authentication and verification.",
      "Additional security features available under the Pro Plan.",
      "Future features, improvements, and upgrades introduced by COBRA.",
    ],
  },
  {
    type: "paragraph",
    text: "The availability of specific features may depend on your subscription or purchase entitlement, device compatibility, operating system, application version, and other technical requirements.",
  },
  {
    type: "paragraph",
    text: "ELDIDI NOTE is intended for personal information management. It is not a substitute for professional legal, financial, medical, cybersecurity, or emergency services.",
  },

  { type: "heading", text: "3. Eligibility and Age Requirement" },
  {
    type: "paragraph",
    text: "ELDIDI NOTE is strictly intended for individuals aged 18 years or older.",
  },
  {
    type: "paragraph",
    text: "Individuals under the age of 18 are not permitted to create an account, purchase a plan, or use ELDIDI NOTE.",
  },
  {
    type: "paragraph",
    text: "By accessing or registering for ELDIDI NOTE, you confirm that:",
  },
  {
    type: "bullets",
    items: [
      "You are at least 18 years of age.",
      "You have the legal capacity to accept these Terms.",
      "You are using the application for lawful purposes.",
      "The information you provide during registration is accurate and belongs to you or is provided with appropriate authorization.",
    ],
  },
  {
    type: "paragraph",
    text: "COBRA reserves the right to restrict, suspend, or terminate access if we reasonably determine that a user does not meet the eligibility requirements.",
  },

  { type: "heading", text: "4. COBRA Account and Registration" },
  {
    type: "paragraph",
    text: "ELDIDI NOTE does not maintain a separate, independent account system exclusively for ELDIDI NOTE.",
  },
  {
    type: "paragraph",
    text: "ELDIDI NOTE operates under the unified COBRA account system. Your COBRA account may be used to access ELDIDI NOTE and other current or future COBRA products and services, subject to their respective terms.",
  },
  {
    type: "paragraph",
    text: "Account registration may require certain basic information, including information necessary for identification, account verification, authentication, communication, and account management.",
  },
  { type: "paragraph", text: "You agree to:" },
  {
    type: "bullets",
    items: [
      "Provide accurate and valid account information.",
      "Keep your registered email address and other required details updated.",
      "Complete account verification when required.",
      "Protect your credentials from unauthorized access.",
      "Notify COBRA if you become aware of unauthorized use of your account.",
    ],
  },
  {
    type: "paragraph",
    text: "COBRA may use account-related information to verify your identity, maintain account integrity, provide access to authorized features, communicate essential service information, and support the development and operation of COBRA products.",
  },
  {
    type: "paragraph",
    text: "Your COBRA account is personal to you. You must not sell, transfer, share, or provide unauthorized access to your account.",
  },

  { type: "heading", text: "5. Account Credentials and Security" },
  {
    type: "paragraph",
    text: "You are responsible for maintaining the confidentiality and security of your account credentials, including your registered email address, password, verification information, and any other authentication details.",
  },
  {
    type: "paragraph",
    text: "You must take reasonable precautions to prevent unauthorized persons from accessing your account or device.",
  },
  {
    type: "paragraph",
    text: "COBRA will not be responsible for unauthorized access resulting from compromised credentials, user negligence, shared devices, insecure device settings, unauthorized applications, or circumstances beyond our reasonable control, except where liability cannot lawfully be excluded.",
  },
  {
    type: "paragraph",
    text: "Account verification and authentication are designed to help ensure that the person accessing the application is the legitimate account holder.",
  },
  {
    type: "paragraph",
    text: "You should never disclose your credentials, Master Password, authentication codes, or other sensitive security information to anyone.",
  },

  { type: "heading", text: "6. Master Password and Security Protection" },
  {
    type: "paragraph",
    text: "ELDIDI NOTE provides security features intended to help protect your personal information.",
  },
  {
    type: "paragraph",
    text: 'The Master Password ("MP") is an important component of the application\'s data-protection and encryption architecture. It is designed to protect your information and control access to data secured using the relevant encryption mechanism.',
  },
  {
    type: "paragraph",
    text: "The Master Password is personal and confidential. You are solely responsible for remembering, maintaining, and protecting it.",
  },
  {
    type: "paragraph",
    text: "COBRA does not have access to your Master Password in a form that enables us to recover it or decrypt your protected personal information.",
  },
  {
    type: "paragraph",
    text: "If you forget, lose, or become unable to use your Master Password, COBRA cannot recover your Master Password or decrypt your previously protected data on your behalf.",
  },
  {
    type: "paragraph",
    text: "Depending on the security mechanism and data involved, loss of the Master Password may permanently prevent access to your information.",
  },
  { type: "paragraph", text: "You acknowledge and accept that:" },
  {
    type: "bullets",
    items: [
      "Your Master Password must be kept confidential.",
      "COBRA cannot provide a recovery service for encrypted data protected by a lost Master Password.",
      "Resetting, changing, or recreating credentials may not restore access to previously encrypted information.",
      "You must maintain your own backup and recovery arrangements.",
      "Security features may depend on your device, operating system, hardware, and application version.",
    ],
  },
  {
    type: "paragraph",
    text: "Any future recovery feature, if introduced, will be subject to separate technical requirements, user consent, and applicable terms. No such recovery capability is promised under these Terms.",
  },

  { type: "heading", text: "7. Starter Plan" },
  {
    type: "paragraph",
    text: "The Starter Plan is provided free of charge and is intended to remain available without a recurring subscription fee.",
  },
  {
    type: "paragraph",
    text: "Starter users may access the basic ELDIDI NOTE functionality, subject to the limitations and feature restrictions applicable to the Starter Plan.",
  },
  {
    type: "paragraph",
    text: "Certain advanced security protections, additional security locks, or premium functionality may be available exclusively through the Pro Plan.",
  },
  {
    type: "paragraph",
    text: "COBRA may improve, modify, reorganize, or introduce additional features within the Starter Plan as part of future application updates, provided such changes are subject to applicable law and any commitments made to users.",
  },
  {
    type: "paragraph",
    text: "The Starter Plan does not include every security feature available under the Pro Plan.",
  },

  { type: "heading", text: "8. Pro Plan — Lifetime Purchase" },
  {
    type: "paragraph",
    text: "The Pro Plan is offered as a one-time purchase and is not a recurring subscription.",
  },
  { type: "paragraph", text: "The current standard price of the Pro Plan is:" },
  {
    type: "paragraph",
    text: "₹699 (Indian Rupees Six Hundred and Ninety-Nine only).",
    bold: true,
  },
  {
    type: "paragraph",
    text: "The purchase is made through Google Play Store using the payment methods supported by Google Play.",
  },
  {
    type: "paragraph",
    text: "Upon successful purchase and verification, the user receives the Pro Plan entitlement associated with their eligible COBRA account.",
  },
  { type: "heading", text: "8.1 Lifetime Entitlement" },
  {
    type: "paragraph",
    text: "The Pro Plan is intended to provide lifetime access to the purchased Pro entitlement without recurring renewal charges.",
  },
  {
    type: "paragraph",
    text: "Once successfully purchased, the Pro entitlement does not expire merely because time passes, and COBRA's routine application updates or upgrades will not intentionally remove the user's valid Pro entitlement.",
  },
  {
    type: "paragraph",
    text: "The lifetime entitlement refers to the duration of the purchased entitlement. It does not constitute a guarantee that every individual feature, operating system compatibility, third-party platform, server, or application version will remain available indefinitely.",
  },
  { type: "heading", text: "8.2 Purchase Verification" },
  {
    type: "paragraph",
    text: "COBRA may verify the Pro purchase through Google Play purchase records and the COBRA account system to confirm the validity of the entitlement.",
  },
  {
    type: "paragraph",
    text: "Users must access the Pro Plan using the account associated with their valid purchase, subject to the applicable account and purchase verification procedures.",
  },
  { type: "heading", text: "8.3 Promotional Pricing" },
  {
    type: "paragraph",
    text: "COBRA may introduce promotional prices, special offers, discounts, or limited-time purchase benefits.",
  },
  {
    type: "paragraph",
    text: "The promotional Pro Plan price may differ from the standard price. For example, an eligible first-time user may be offered the Pro Plan at a promotional price of ₹490 instead of ₹699, subject to the availability and conditions of the offer displayed in the application.",
  },
  {
    type: "paragraph",
    text: "Promotional offers may have eligibility requirements, limited durations, or other conditions. The applicable price and offer conditions will be displayed before purchase.",
  },
  {
    type: "paragraph",
    text: "A promotional price is not guaranteed to be available to every user or at all times.",
  },

  { type: "heading", text: "9. Explorer Access and Pro Plan Purchase" },
  {
    type: "paragraph",
    text: "COBRA may provide eligible users with a limited Explorer period to experience selected Pro Plan features before making a purchase decision.",
  },
  {
    type: "paragraph",
    text: "Explorer access is intended to allow users to understand the application, explore its features, evaluate its usability, and make an informed purchasing decision.",
  },
  {
    type: "paragraph",
    text: "Explorer access is limited to the period and features displayed within the application.",
  },
  {
    type: "paragraph",
    text: "Explorer access does not constitute a permanent Pro entitlement, and it does not automatically guarantee a Pro Plan purchase or continued access to Pro features after the Explorer period ends.",
  },
  {
    type: "paragraph",
    text: "Unless expressly displayed otherwise during the purchase process, Explorer access does not automatically charge the user or convert into a paid subscription.",
  },
  {
    type: "paragraph",
    text: "Any purchase must be voluntarily completed by the user through the applicable Google Play purchase process.",
  },

  { type: "heading", text: "10. Payments, Purchases and Refunds" },
  {
    type: "paragraph",
    text: "All Pro Plan purchases are currently processed through Google Play Store.",
  },
  {
    type: "paragraph",
    text: "COBRA does not currently offer an independent payment or direct purchase method for the ELDIDI NOTE Pro Plan.",
  },
  {
    type: "paragraph",
    text: "The purchase price, applicable taxes, payment confirmation, and other transaction details will be presented through the Google Play purchase process.",
  },
  {
    type: "paragraph",
    text: "By completing a purchase, you agree to the applicable Google Play payment terms and conditions.",
  },
  { type: "heading", text: "10.1 Refund Policy" },
  {
    type: "paragraph",
    text: "COBRA currently does not provide a voluntary refund facility for completed Pro Plan purchases.",
  },
  {
    type: "paragraph",
    text: "The Explorer period is provided to allow users to evaluate the application before purchasing. Users are encouraged to carefully explore the available functionality, evaluate the application, and review the features and limitations before making a purchase.",
  },
  {
    type: "paragraph",
    text: "All purchase decisions should be made after the user has had the opportunity to evaluate the application and understands the features being purchased.",
  },
  {
    type: "paragraph",
    text: "However, this policy does not restrict any refund, cancellation, withdrawal, remedy, or other right that may be required under applicable law or Google Play's applicable policies.",
  },
  {
    type: "paragraph",
    text: "Where a refund request is eligible under applicable Google Play policies or applicable law, users may submit the request through the relevant official process.",
  },
  {
    type: "paragraph",
    text: "COBRA reserves the right to respond to purchase-related enquiries and refund requests in accordance with applicable policies and legal obligations.",
  },

  { type: "heading", text: "11. Ownership of User Information and Content" },
  {
    type: "paragraph",
    text: "All notes, diary entries, personal records, text, information, files, and other content that you create or store using ELDIDI NOTE remain your responsibility and, where applicable, your property.",
  },
  {
    type: "paragraph",
    text: "COBRA does not claim ownership of your personal content.",
  },
  {
    type: "paragraph",
    text: "ELDIDI NOTE is provided as a tool for you to maintain your own information. You decide what information to enter, how to organize it, whether to protect it with security features, and whether to create, retain, export, or delete backups.",
  },
  {
    type: "paragraph",
    text: "You are responsible for ensuring that you have the legal right to store any information you enter into the application.",
  },
  {
    type: "paragraph",
    text: "You must not use ELDIDI NOTE to store, process, or manage content in violation of applicable laws or the rights of another person.",
  },

  {
    type: "heading",
    text: "12. Privacy, Personal Data and COBRA's Access to Your Notes",
  },
  {
    type: "paragraph",
    text: "Your privacy is a fundamental principle of COBRA ELDIDI NOTE.",
  },
  {
    type: "paragraph",
    text: "ELDIDI NOTE is designed so that your personal notes, diary entries, and private information are maintained within your device's local application environment and are not uploaded to COBRA servers as part of the application's normal note-storage functionality.",
  },
  {
    type: "paragraph",
    text: "COBRA does not intentionally access, read, collect, upload, or store the contents of your personal notes, diary entries, or private records.",
  },
  {
    type: "paragraph",
    text: "We do not require your personal entries to operate our business, and we do not use your personal note contents for advertising, profiling, marketing, or commercial purposes.",
  },
  { type: "heading", text: "12.1 Information COBRA May Maintain" },
  {
    type: "paragraph",
    text: "COBRA may maintain limited account-related and basic user information necessary for:",
  },
  {
    type: "bullets",
    items: [
      "Account registration and verification.",
      "Identity and account authentication.",
      "Account security and integrity.",
      "Account recovery and changes to registered information.",
      "Purchase and Pro Plan entitlement verification.",
      "Communication regarding COBRA products and services.",
      "Supporting current products and developing future COBRA products.",
      "Responding to user enquiries, feedback, and requests.",
      "Compliance with applicable legal obligations.",
    ],
  },
  {
    type: "paragraph",
    text: "This account-related information is distinct from the private information and entries stored within ELDIDI NOTE.",
  },
  { type: "heading", text: "12.2 No Sale of Personal Note Data" },
  {
    type: "paragraph",
    text: "COBRA does not sell, rent, trade, or commercially distribute users' personal note contents.",
  },
  {
    type: "paragraph",
    text: "We do not use your private ELDIDI NOTE entries to generate advertising revenue.",
  },
  {
    type: "paragraph",
    text: "ELDIDI NOTE currently does not display third-party advertisements, and COBRA does not collaborate with advertising networks to display advertisements within ELDIDI NOTE.",
  },
  { type: "heading", text: "12.3 Third-Party Processing" },
  {
    type: "paragraph",
    text: "Certain account, authentication, purchase, verification, communication, distribution, or platform-related functions may rely on infrastructure or services necessary to operate the application, including Google Play and related service providers.",
  },
  {
    type: "paragraph",
    text: "Such services may process limited information necessary for their respective functions, subject to their own applicable terms and privacy policies.",
  },
  {
    type: "paragraph",
    text: "COBRA does not authorize such services to access your personal note contents through COBRA's account services, and ELDIDI NOTE's personal note contents are not intentionally uploaded to COBRA's account infrastructure.",
  },
  { type: "heading", text: "12.4 Legal Requirements" },
  {
    type: "paragraph",
    text: "COBRA may disclose limited account-related information where such disclosure is legally required, legally authorized, or necessary to respond to valid legal processes or protect legitimate legal rights.",
  },
  {
    type: "paragraph",
    text: "Any such disclosure will be limited to the information reasonably required for the relevant purpose, subject to applicable law.",
  },
  {
    type: "paragraph",
    text: "For additional information regarding account information, privacy practices, and data handling, please refer to the COBRA ELDIDI NOTE Privacy Policy.",
  },

  {
    type: "heading",
    text: "13. User Data, Backup, Restoration and Data Loss",
  },
  {
    type: "paragraph",
    text: "ELDIDI NOTE is designed to keep your personal information under your control.",
  },
  {
    type: "paragraph",
    text: "Your data is maintained locally within the application environment and is not stored in a COBRA cloud database as personal note content.",
  },
  {
    type: "paragraph",
    text: "COBRA does not maintain a copy of your personal notes or entries that can be used to restore your information if your device or data is lost.",
  },
  { type: "heading", text: "13.1 User Responsibility for Data" },
  { type: "paragraph", text: "You are solely responsible for:" },
  {
    type: "bullets",
    items: [
      "The accuracy and completeness of the information you enter.",
      "Protecting your device and its access credentials.",
      "Maintaining your Master Password and other required security information.",
      "Creating backups of important information.",
      "Keeping backup files in a safe and accessible location.",
      "Ensuring that your backup files are not lost, damaged, corrupted, deleted, or accessed by unauthorized persons.",
      "Verifying that your backup process has been completed successfully.",
      "Maintaining appropriate recovery arrangements for information you consider important.",
    ],
  },
  {
    type: "paragraph",
    text: "ELDIDI NOTE provides backup and restoration functionality to assist users in managing and transferring their own information. The availability of these features does not constitute a guarantee that every backup will be successful, complete, compatible, or recoverable in every circumstance.",
  },
  { type: "heading", text: "13.2 Backup Storage" },
  {
    type: "paragraph",
    text: "Users may choose to store their backup files in locations they control, including their device storage or other storage services of their choice.",
  },
  {
    type: "paragraph",
    text: "When a user chooses to store a backup through an external storage service, the storage, security, availability, retention, and privacy of that service are governed by the respective provider's terms and policies.",
  },
  {
    type: "paragraph",
    text: "COBRA does not control external storage providers and is not responsible for the loss, deletion, unauthorized access, modification, corruption, unavailability, or failure of backup files maintained through external services, except where liability cannot lawfully be excluded.",
  },
  {
    type: "paragraph",
    text: "Users should maintain more than one secure backup where appropriate and should not assume that a single backup file is sufficient for permanent preservation of important information.",
  },
  { type: "heading", text: "13.3 Restoration and Data Verification" },
  {
    type: "paragraph",
    text: "When you restore information from a backup, ELDIDI NOTE may perform account, identity, credential, and data-integrity verification procedures designed to confirm that the backup belongs to the appropriate user and is compatible with the application.",
  },
  {
    type: "paragraph",
    text: "The application may cross-check information associated with your COBRA account and the backup data package before permitting restoration.",
  },
  {
    type: "paragraph",
    text: "Internet connectivity may be required for account verification and related security checks.",
  },
  {
    type: "paragraph",
    text: "You must use the correct account credentials and any required Master Password or security information to complete restoration.",
  },
  {
    type: "paragraph",
    text: "A backup may not be restored successfully if:",
  },
  {
    type: "bullets",
    items: [
      "The backup file is damaged or incomplete.",
      "The backup file has been modified or is incompatible.",
      "The required account or verification information is unavailable.",
      "The Master Password or other required credentials are incorrect or lost.",
      "The application version or device environment does not support the backup.",
      "The required online verification process cannot be completed.",
      "Other technical or security restrictions prevent restoration.",
    ],
  },
  {
    type: "paragraph",
    text: "COBRA does not guarantee that every backup can be restored under every circumstance.",
  },
  {
    type: "heading",
    text: "13.4 Data Loss, Damage or Unrecoverable Information",
  },
  {
    type: "paragraph",
    text: "You acknowledge that personal information stored through ELDIDI NOTE may be lost, damaged, corrupted, deleted, inaccessible, or permanently unrecoverable due to circumstances including, but not limited to:",
  },
  {
    type: "bullets",
    items: [
      "Device failure, physical damage, theft, loss, or replacement.",
      "Operating system failures, resets, updates, or device changes.",
      "Application removal, installation failure, or unexpected application errors.",
      "Incorrect user actions or accidental deletion.",
      "Forgotten, lost, or incorrect passwords or credentials.",
      "Master Password loss.",
      "Missing, damaged, corrupted, incomplete, or outdated backups.",
      "Failed backup or restoration procedures.",
      "Malware, unauthorized access, or security incidents affecting the device.",
      "Storage failures or insufficient storage.",
      "Compatibility issues.",
      "Network or verification failures.",
      "Circumstances beyond COBRA's reasonable control.",
    ],
  },
  {
    type: "paragraph",
    text: "COBRA does not maintain your private notes as recoverable server-side data and cannot restore, reconstruct, retrieve, or replace personal entries that have been permanently lost or become inaccessible.",
  },
  {
    type: "paragraph",
    text: "You understand that ELDIDI NOTE is a personal information management tool and that the preservation and recovery of your personal data depend primarily on your device, your credentials, and your own backup arrangements.",
  },
  {
    type: "paragraph",
    text: "To the maximum extent permitted by applicable law, COBRA shall not be liable for loss, damage, deletion, corruption, or permanent inaccessibility of your personal data resulting from the circumstances described in this section, except where such loss results from liability that cannot lawfully be excluded.",
  },
  { type: "heading", text: "13.5 No Guaranteed Data Recovery" },
  {
    type: "paragraph",
    text: "COBRA does not provide a guaranteed data-recovery service.",
  },
  {
    type: "paragraph",
    text: "If your information is lost, inaccessible, or permanently damaged, COBRA may not have the technical capability or access necessary to recover it.",
  },
  {
    type: "paragraph",
    text: "You must not rely on COBRA as a recovery provider for your private information.",
  },
  {
    type: "paragraph",
    text: "We strongly recommend that you create and maintain secure backups of important data and periodically verify that your backup files are available.",
  },

  {
    type: "heading",
    text: "14. Account Sign-Out, Account Switching and Permanent Account Deletion",
  },
  {
    type: "paragraph",
    text: "COBRA provides account-management functionality, including signing out, changing account access, and permanently deleting an account.",
  },
  {
    type: "paragraph",
    text: "These actions have different consequences and must not be treated as interchangeable.",
  },
  { type: "heading", text: "14.1 Signing Out" },
  {
    type: "paragraph",
    text: "Signing out of your COBRA account does not, by itself, mean that your COBRA account has been permanently deleted.",
  },
  {
    type: "paragraph",
    text: "Where supported by the application's account-switching functionality, signing out or changing users is intended to preserve the existing user's locally maintained data so that it is not unnecessarily destroyed merely because another user signs in.",
  },
  {
    type: "paragraph",
    text: "Users must follow the application's instructions when switching accounts and should create a backup before changing accounts or devices.",
  },
  { type: "heading", text: "14.2 Permanent Account Deletion" },
  {
    type: "paragraph",
    text: 'When you choose "Delete my account permanently", you are requesting the permanent deletion of your COBRA account.',
  },
  {
    type: "paragraph",
    text: "Before completing this action, ELDIDI NOTE provides a confirmation process and warning intended to give you an opportunity to reconsider and back up your information.",
  },
  {
    type: "paragraph",
    text: "You are strongly encouraged to export and securely retain any information you may need in the future before proceeding.",
  },
  {
    type: "paragraph",
    text: "Upon confirmation of permanent account deletion:",
  },
  {
    type: "bullets",
    items: [
      "Your COBRA account will be permanently deleted from COBRA's account database, subject to any retention required by law.",
      "Your account will no longer be available for normal sign-in or account-based access.",
      "Your locally stored ELDIDI NOTE data associated with the account will be permanently deleted as part of the account-deletion process, as designed by the application.",
      "Information stored in local application storage that is subject to the deletion process will be removed.",
      "The account deletion cannot be reversed.",
      "Your deleted account cannot be reactivated.",
      "If you wish to use COBRA products again, you must register a new account.",
    ],
  },
  {
    type: "paragraph",
    text: "Permanent account deletion is different from signing out. It is a destructive action that may result in permanent loss of your ELDIDI NOTE information.",
  },
  {
    type: "paragraph",
    text: "COBRA will not be able to recover the deleted account's locally stored personal entries after the deletion process has been completed.",
  },
  {
    type: "paragraph",
    text: "Any backup files previously exported and stored outside the application are not automatically deleted by COBRA. You remain responsible for managing and securely deleting such external backup files if you no longer wish to retain them.",
  },
  {
    type: "paragraph",
    text: "Certain limited records may be retained where necessary to meet legal obligations, resolve disputes, prevent fraud, or maintain required business records, subject to applicable law and COBRA's privacy practices.",
  },

  {
    type: "heading",
    text: "15. Internet Connectivity and Offline-First Functionality",
  },
  {
    type: "paragraph",
    text: "ELDIDI NOTE is designed around a privacy-first, local-data architecture.",
  },
  {
    type: "paragraph",
    text: "Personal note contents are intended to be maintained within the local application environment rather than uploaded to COBRA's servers.",
  },
  {
    type: "paragraph",
    text: "However, ELDIDI NOTE also uses an online COBRA account system for authentication, identity verification, account management, purchase verification, and other necessary account-related processes.",
  },
  {
    type: "paragraph",
    text: "Internet connectivity may therefore be required to:",
  },
  {
    type: "bullets",
    items: [
      "Register or verify your COBRA account.",
      "Sign in and authenticate your account.",
      "Verify account ownership.",
      "Verify certain data or backup ownership.",
      "Recover or change eligible account information.",
      "Verify Pro Plan purchase entitlements.",
      "Access certain account-related functions.",
      "Receive application updates and information regarding COBRA products.",
    ],
  },
  {
    type: "paragraph",
    text: "The availability of specific functionality without an internet connection may depend on your account status, device, application version, security configuration, and the nature of the operation being performed.",
  },
  {
    type: "paragraph",
    text: "ELDIDI NOTE's offline-first data architecture does not mean that every application function is available without internet connectivity.",
  },
  {
    type: "paragraph",
    text: "COBRA may require an internet connection for security-related account verification and access-control procedures. You acknowledge that connectivity limitations may temporarily affect your ability to use certain functions.",
  },

  { type: "heading", text: "16. Acceptable Use and Prohibited Activities" },
  {
    type: "paragraph",
    text: "You agree to use ELDIDI NOTE responsibly, lawfully, and in accordance with its intended purpose.",
  },
  { type: "paragraph", text: "You must not:" },
  {
    type: "bullets",
    items: [
      "Use ELDIDI NOTE for unlawful activities.",
      "Store or manage information that you are not legally authorized to possess or access.",
      "Attempt to compromise, bypass, disable, or interfere with security mechanisms.",
      "Attempt unauthorized access to COBRA accounts, systems, services, or infrastructure.",
      "Exploit bugs or vulnerabilities for malicious purposes.",
      "Use the application to facilitate fraud, harassment, threats, abuse, or other unlawful conduct.",
      "Reverse engineer, decompile, disassemble, or modify the application except where such restriction is prohibited by applicable law.",
      "Distribute unauthorized copies or modified versions of the application.",
      "Attempt to circumvent plan restrictions, purchase verification, or security controls.",
      "Use the application in a way that damages, disrupts, or negatively affects other users, COBRA, or its services.",
    ],
  },
  {
    type: "paragraph",
    text: "COBRA may take appropriate action where misuse, security risks, fraudulent activity, or violations of these Terms are identified.",
  },

  { type: "heading", text: "17. Intellectual Property Rights" },
  {
    type: "paragraph",
    text: "ELDIDI NOTE, including its design, user interface, branding, logos, graphics, software, source code, application structure, text, visual elements, and associated intellectual property, is owned by COBRA or its respective licensors, except for user-generated content.",
  },
  {
    type: "paragraph",
    text: "The COBRA name, brand identity, and associated marks are protected intellectual property and may not be used without appropriate authorization.",
  },
  {
    type: "paragraph",
    text: "You are granted a limited, personal, non-exclusive, non-transferable license to install and use ELDIDI NOTE for its intended purpose in accordance with these Terms.",
  },
  {
    type: "paragraph",
    text: "This license does not grant you ownership of the application or any of its intellectual property.",
  },
  {
    type: "paragraph",
    text: "You must not copy, redistribute, sell, sublicense, commercially exploit, or create unauthorized derivative works of ELDIDI NOTE or its protected components.",
  },
  {
    type: "paragraph",
    text: "Nothing in these Terms transfers ownership of your personal notes or information to COBRA.",
  },

  { type: "heading", text: "18. Third-Party Services and Platforms" },
  {
    type: "paragraph",
    text: "ELDIDI NOTE may rely on third-party platforms, operating systems, payment systems, infrastructure, or services to support certain application functions.",
  },
  {
    type: "paragraph",
    text: "Examples may include Google Play Store, supported device operating systems, account verification infrastructure, and other technical services required for the operation or distribution of the application.",
  },
  {
    type: "paragraph",
    text: "Your use of such third-party services may be subject to their respective terms, privacy policies, availability, and operational requirements.",
  },
  {
    type: "paragraph",
    text: "COBRA does not own or control independent third-party services and cannot guarantee their uninterrupted availability, performance, security, compatibility, or future operation.",
  },
  {
    type: "paragraph",
    text: "Any issues arising directly from third-party services may need to be addressed through the relevant provider's support or dispute-resolution process.",
  },

  { type: "heading", text: "19. Security Limitations and User Awareness" },
  {
    type: "paragraph",
    text: "COBRA continuously works to improve ELDIDI NOTE's security, privacy protections, usability, and reliability.",
  },
  {
    type: "paragraph",
    text: "Security technologies and software systems are subject to evolving risks, technical limitations, vulnerabilities, device-specific conditions, and changing threat environments.",
  },
  {
    type: "paragraph",
    text: "Although ELDIDI NOTE is designed with security-focused features and protective mechanisms, no software, device, encryption system, authentication mechanism, or digital storage environment can be guaranteed to be completely secure under every possible circumstance.",
  },
  {
    type: "paragraph",
    text: "Users must take reasonable precautions, including:",
  },
  {
    type: "bullets",
    items: [
      "Using a secure device.",
      "Keeping their device operating system updated.",
      "Protecting their device with appropriate security settings.",
      "Using strong and confidential credentials.",
      "Maintaining secure backups.",
      "Avoiding unauthorized or malicious applications.",
      "Not sharing sensitive credentials.",
      "Taking care when accessing information on shared or compromised devices.",
    ],
  },
  {
    type: "paragraph",
    text: "COBRA does not promise absolute immunity from unauthorized access, malware, device compromise, technical vulnerabilities, or other security incidents.",
  },
  {
    type: "paragraph",
    text: "The security of information also depends on the user's device, behavior, credentials, and environment.",
  },

  {
    type: "heading",
    text: "20. Application Updates, Improvements and Changes",
  },
  {
    type: "paragraph",
    text: "COBRA may periodically release updates, upgrades, improvements, security enhancements, bug fixes, feature modifications, or compatibility changes to ELDIDI NOTE.",
  },
  {
    type: "paragraph",
    text: "Updates may be introduced to improve:",
  },
  {
    type: "bullets",
    items: [
      "Application security.",
      "Stability and performance.",
      "Compatibility.",
      "User experience.",
      "Existing functionality.",
      "New features and services.",
    ],
  },
  {
    type: "paragraph",
    text: "COBRA aims to implement updates in a manner that protects existing user data and valid Pro Plan entitlements.",
  },
  {
    type: "paragraph",
    text: "However, users should always maintain backups of important information before performing major application updates, operating system updates, device migrations, or other operations that may affect their stored data.",
  },
  {
    type: "paragraph",
    text: "COBRA does not guarantee that every update will be compatible with every device, operating system, third-party service, or previously created backup.",
  },
  {
    type: "paragraph",
    text: "Certain features may be changed, replaced, enhanced, restricted, or discontinued where reasonably necessary for technical, security, legal, operational, or business reasons, subject to applicable law and valid purchase commitments.",
  },

  {
    type: "heading",
    text: "21. Application Availability and Service Interruptions",
  },
  {
    type: "paragraph",
    text: "COBRA aims to provide a reliable and useful application experience.",
  },
  {
    type: "paragraph",
    text: "However, ELDIDI NOTE may occasionally experience interruptions, delays, errors, technical issues, maintenance periods, connectivity problems, compatibility limitations, or other operational circumstances.",
  },
  {
    type: "paragraph",
    text: "Availability of account-related services may depend on internet connectivity, third-party infrastructure, device functionality, and other factors outside COBRA's direct control.",
  },
  {
    type: "paragraph",
    text: "COBRA does not guarantee uninterrupted, error-free, or permanently available access to every application function or online account service.",
  },
  {
    type: "paragraph",
    text: "We may temporarily restrict, suspend, modify, or discontinue certain functions where reasonably necessary for maintenance, security, technical improvements, legal compliance, or operational reasons.",
  },
  {
    type: "paragraph",
    text: "We will endeavor to handle such changes responsibly and consider their impact on users, subject to applicable law.",
  },

  { type: "heading", text: "22. Account Suspension and Termination" },
  {
    type: "paragraph",
    text: "COBRA may suspend, restrict, or terminate access to a COBRA account or certain application functions where reasonably necessary, including circumstances involving:",
  },
  {
    type: "bullets",
    items: [
      "Violation of these Terms.",
      "Fraudulent or unauthorized account activity.",
      "Security threats or attempts to compromise the application.",
      "Misuse of COBRA services.",
      "Legal or regulatory requirements.",
      "Activities that threaten the safety, integrity, or operation of COBRA services.",
    ],
  },
  {
    type: "paragraph",
    text: "Where reasonably practicable, COBRA may provide notice or an opportunity to address the issue before taking action, except where immediate action is necessary to protect users, systems, legal interests, or security.",
  },
  {
    type: "paragraph",
    text: "Account suspension or termination may affect your access to online account-related functions and certain application features.",
  },
  {
    type: "paragraph",
    text: "You remain responsible for maintaining backups of your personal information.",
  },
  {
    type: "paragraph",
    text: "Nothing in this section authorizes COBRA to claim ownership of your personal data or permits the unlawful destruction of information.",
  },

  { type: "heading", text: "23. Disclaimer of Warranties" },
  {
    type: "paragraph",
    text: 'ELDIDI NOTE is provided on an "as available" basis, subject to applicable law.',
  },
  {
    type: "paragraph",
    text: "COBRA makes reasonable efforts to develop, maintain, and improve the application. However, to the maximum extent permitted by applicable law, COBRA does not warrant or guarantee that:",
  },
  {
    type: "bullets",
    items: [
      "The application will always be available without interruption.",
      "Every feature will operate without errors or defects.",
      "The application will be compatible with every device or operating system.",
      "Every backup or restoration process will succeed.",
      "Every stored item will remain permanently accessible.",
      "Every security mechanism will prevent every possible threat.",
      "All technical issues can be resolved immediately.",
      "Every future update will provide identical functionality across all devices.",
    ],
  },
  {
    type: "paragraph",
    text: "Nothing in these Terms excludes any warranty, consumer right, remedy, or legal protection that cannot lawfully be excluded under applicable law.",
  },

  { type: "heading", text: "24. Limitation of Liability" },
  {
    type: "paragraph",
    text: "ELDIDI NOTE is a personal information management application. Users choose the information they store, the security measures they use, and the backup arrangements they maintain.",
  },
  {
    type: "paragraph",
    text: "To the maximum extent permitted by applicable law, COBRA shall not be liable for indirect, incidental, special, consequential, exemplary, or punitive losses, damages, expenses, or claims arising from or related to the use of, inability to use, or reliance upon ELDIDI NOTE.",
  },
  {
    type: "paragraph",
    text: "This includes, where legally permissible, losses arising from:",
  },
  {
    type: "bullets",
    items: [
      "Loss or inaccessibility of personal information.",
      "Lost, damaged, corrupted, deleted, or incomplete notes or records.",
      "Failure to create, maintain, or restore backups.",
      "Forgotten or lost Master Passwords or credentials.",
      "Device loss, theft, failure, damage, or replacement.",
      "Unauthorized access resulting from compromised user credentials or devices.",
      "User errors, accidental deletion, or incorrect operations.",
      "Third-party storage services or platform failures.",
      "Internet connectivity or account-verification interruptions.",
      "Incompatibility, software errors, or technical limitations.",
      "Reliance on information stored within ELDIDI NOTE for financial, legal, professional, personal, or other decisions.",
      "Other circumstances beyond COBRA's reasonable control.",
    ],
  },
  {
    type: "paragraph",
    text: "Users acknowledge that ELDIDI NOTE is not designed to provide guaranteed data preservation, emergency access, professional advice, or a guaranteed recovery service.",
  },
  {
    type: "paragraph",
    text: "You are responsible for maintaining independent and secure backups of information that is important to you.",
  },
  {
    type: "paragraph",
    text: "To the maximum extent permitted by applicable law, COBRA's total liability for claims arising from the application or these Terms shall be limited to the amount paid by you for the ELDIDI NOTE Pro Plan during the twelve (12) months preceding the event giving rise to the claim, where such limitation is legally permitted.",
  },
  {
    type: "paragraph",
    text: "For users who have not paid for the application, any applicable liability limitation shall be determined in accordance with applicable law.",
  },
  {
    type: "paragraph",
    text: "Nothing in this section limits liability for fraud, willful misconduct, gross negligence, statutory obligations, or any liability that cannot lawfully be limited or excluded.",
  },
  {
    type: "paragraph",
    text: "This section does not limit any mandatory consumer rights or remedies available under applicable law.",
  },

  { type: "heading", text: "25. Indemnification" },
  {
    type: "paragraph",
    text: "To the maximum extent permitted by applicable law, you agree to be responsible for claims, liabilities, damages, losses, costs, and expenses arising from:",
  },
  {
    type: "bullets",
    items: [
      "Your unlawful use of ELDIDI NOTE.",
      "Your violation of these Terms.",
      "Your infringement of the rights of another person.",
      "Your unauthorized use of another person's information.",
      "Your misuse of the application or COBRA services.",
      "Your fraudulent, malicious, or unauthorized activities.",
    ],
  },
  {
    type: "paragraph",
    text: "Where such actions directly result in claims against COBRA, you agree to indemnify and hold COBRA harmless from the resulting legally recoverable losses, liabilities, and reasonable costs, to the extent permitted by applicable law.",
  },
  {
    type: "paragraph",
    text: "This provision does not apply to claims or losses caused by COBRA's own conduct where responsibility cannot lawfully be transferred or excluded.",
  },
  {
    type: "paragraph",
    text: "COBRA reserves the right to respond to legal claims, investigate alleged violations, and take appropriate legal action where necessary.",
  },
  {
    type: "paragraph",
    text: "Nothing in this section removes or restricts your rights under applicable consumer-protection or other mandatory laws.",
  },

  { type: "heading", text: "26. Governing Law and Jurisdiction" },
  {
    type: "paragraph",
    text: "These Terms & Conditions shall be governed by and interpreted in accordance with the laws of India, subject to applicable mandatory legal protections.",
  },
  {
    type: "paragraph",
    text: "Any dispute arising out of or relating to ELDIDI NOTE or these Terms shall be addressed in accordance with applicable Indian laws and the competent legal forums having jurisdiction.",
  },
  {
    type: "paragraph",
    text: "Nothing in these Terms prevents a user from exercising any mandatory consumer rights or approaching a competent consumer forum or authority available under applicable law.",
  },

  { type: "heading", text: "27. Changes to These Terms" },
  {
    type: "paragraph",
    text: "COBRA may periodically revise, update, or modify these Terms & Conditions to reflect:",
  },
  {
    type: "bullets",
    items: [
      "Changes in application features or functionality.",
      "New services or products.",
      "Security or technical improvements.",
      "Changes in business operations.",
      "Legal or regulatory requirements.",
      "Other reasonable operational needs.",
    ],
  },
  {
    type: "paragraph",
    text: "The latest version will be made available through the appropriate COBRA website or application interface.",
  },
  {
    type: "paragraph",
    text: "Where a change materially affects users' rights or obligations, COBRA will endeavor to provide appropriate notice through available communication channels or the application.",
  },
  {
    type: "paragraph",
    text: "Your continued use of ELDIDI NOTE after revised Terms become effective constitutes acceptance of the revised Terms, to the extent permitted by applicable law.",
  },
  {
    type: "paragraph",
    text: "If you do not agree with revised Terms, you may discontinue your use of ELDIDI NOTE.",
  },

  {
    type: "heading",
    text: "28. Contact Information, Feedback and Legal Requests",
  },
  {
    type: "paragraph",
    text: "COBRA welcomes genuine user feedback, suggestions, questions, concerns, and reports that help improve ELDIDI NOTE.",
  },
  { type: "paragraph", text: "Users may contact us regarding:" },
  {
    type: "bullets",
    items: [
      "Application-related enquiries.",
      "Suggestions and feedback.",
      "Technical issues.",
      "Security concerns or vulnerability reports.",
      "Account-related requests.",
      "Privacy-related enquiries.",
      "Pro Plan purchase enquiries.",
      "Complaints.",
      "Legal requests and notices.",
      "Other matters relating to COBRA or ELDIDI NOTE.",
    ],
  },
  { type: "paragraph", text: "Official Contact Email:", bold: true },
  { type: "paragraph", text: "contact@cobra.zone", bold: true },
  {
    type: "paragraph",
    text: "Please use the above email address for all official communication relating to ELDIDI NOTE.",
  },
  {
    type: "paragraph",
    text: "When contacting COBRA, please provide sufficient details to help us understand and respond to your enquiry. Do not include your Master Password, confidential note contents, authentication codes, or other highly sensitive information in your email unless specifically necessary and through an appropriate secure process.",
  },
  {
    type: "paragraph",
    text: "COBRA will endeavor to review and respond to genuine enquiries within a reasonable timeframe.",
  },

  { type: "heading", text: "29. Effective Date" },
  {
    type: "paragraph",
    text: "These Terms & Conditions shall become effective from the date specified below and shall apply to users accessing or using COBRA ELDIDI NOTE from that date, subject to applicable law.",
  },
  {
    type: "meta",
    label: "Effective Date:",
    value: "December 13th, 2026",
  },

  { type: "heading", text: "Final Acknowledgement" },
  {
    type: "paragraph",
    text: "COBRA ELDIDI NOTE is developed with a commitment to privacy, security, usability, and user control.",
  },
  {
    type: "paragraph",
    text: "We believe your personal information belongs to you. ELDIDI NOTE is designed to help you manage your information while maintaining control over your entries, credentials, and backups.",
  },
  {
    type: "paragraph",
    text: "By using ELDIDI NOTE, you acknowledge that you understand the application's functionality, security limitations, account requirements, backup and restoration responsibilities, and these Terms & Conditions.",
  },
  { type: "paragraph", text: "Thank you for choosing COBRA ELDIDI NOTE." },
  { type: "paragraph", text: "Your data. Your control.", bold: true },
  { type: "paragraph", text: "COBRA — The Real Techknowledgy.", bold: true },
];
