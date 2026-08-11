import PolicyLayout from "../../components/General/PolicyLayout";

const sections = [
  {
    id: "introduction",
    title: "1. Introduction",
    blocks: [
      {
        type: "p",
        text: "NTC Marketplace ('NTC', 'we', 'our', 'us') is an online multi-vendor e-commerce platform that connects buyers with independent third-party sellers offering a wide range of products including electronics, fashion, home & kitchen, beauty, groceries, toys, books and more. We are committed to protecting the privacy and security of every user who visits our website, mobile application or uses our services.",
      },
      {
        type: "p",
        text: "This Privacy Policy explains what personal information we collect, how we use it, with whom we share it, the choices you have regarding your information, and the measures we take to keep it safe. By accessing or using our platform, registering an account, placing an order, or interacting with our services in any manner, you agree to the collection and use of your information as described in this policy.",
      },
      {
        type: "note",
        text: "If you do not agree with the terms of this Privacy Policy, please do not access or use our platform. This policy is designed to comply with the Digital Personal Data Protection (DPDP) Act, 2023 of India and other applicable data protection laws.",
      },
    ],
  },
  {
    id: "information-we-collect",
    title: "2. Information We Collect",
    blocks: [
      {
        type: "p",
        text: "We collect different categories of information depending on how you interact with our platform. This includes information you provide directly, information we collect automatically, and information we receive from third parties.",
      },
      { type: "h", text: "a) Information You Provide Directly" },
      {
        type: "ul",
        items: [
          "Account Information: Your name, email address, mobile number, date of birth, gender, profile photograph and login credentials (password) when you register as a buyer or seller.",
          "Delivery Information: Shipping address, pincode, landmark, recipient name and phone number required to fulfil your orders.",
          "Payment Information: Payment method details such as UPI ID, card information (processed by our secure payment gateway partners and never stored in plain text by us), net banking details and billing address.",
          "KYC / Business Information (Sellers only): GSTIN, PAN, bank account details for payouts, business name, address, and other information required to onboard and verify sellers on our marketplace.",
          "Communication Data: Information you share when contacting our customer support team, participating in surveys, contests, giveaways or writing product reviews.",
        ],
      },
      { type: "h", text: "b) Information Collected Automatically" },
      {
        type: "ul",
        items: [
          "Device Information: IP address, device type, operating system, browser type and version, unique device identifiers and mobile network information.",
          "Usage Information: Pages visited, products viewed or searched, time spent on pages, clickstream data, referring URLs, items added to cart, wishlist activity and order history.",
          "Location Information: Approximate location derived from your IP address or precise location (with your consent) to show relevant delivery options and offers.",
          "Cookies and Similar Technologies: Cookies, pixel tags, web beacons and analytics identifiers as described in Section 4 of this policy.",
        ],
      },
      { type: "h", text: "c) Information From Third Parties" },
      {
        type: "p",
        text: "We may receive information about you from third-party service providers, including payment gateways, logistics and courier partners, authentication providers, social media platforms (if you choose to log in via social accounts), and publicly available sources. We combine this information with data we already hold to improve our services, prevent fraud and personalise your experience.",
      },
    ],
  },
  {
    id: "how-we-use",
    title: "3. How We Use Your Information",
    blocks: [
      {
        type: "p",
        text: "We use the information we collect for legitimate business purposes, which include the following:",
      },
      {
        type: "ul",
        items: [
          "To create and manage your account, verify your identity, and provide customer support.",
          "To process and fulfil your orders, including payment processing, invoicing, packaging, dispatch, tracking and delivery of products.",
          "To facilitate transactions between buyers and sellers on our marketplace and to enable seller payouts.",
          "To communicate with you about your orders, account activity, service updates and important administrative messages.",
          "To send you promotional communications, offers, coupons and marketing content (only where you have provided consent or where permitted by law), with an easy option to unsubscribe at any time.",
          "To personalise your shopping experience, recommend products, show relevant search results and advertisements.",
          "To maintain, improve and secure our platform, diagnose technical issues, and develop new features.",
          "To detect, prevent and investigate fraud, abuse, security incidents and other illegal or prohibited activities.",
          "To comply with legal, regulatory and contractual obligations, including tax reporting and dispute resolution.",
          "To analyse aggregated and anonymised data for research, analytics and business reporting purposes.",
        ],
      },
      {
        type: "note",
        text: "We do not sell your personal information to third parties. We only share your data with trusted partners as described in Section 5 of this policy, and only to the extent necessary to provide our services.",
      },
    ],
  },
  {
    id: "cookies",
    title: "4. Cookies and Tracking Technologies",
    blocks: [
      {
        type: "p",
        text: "Cookies are small text files stored on your device when you visit a website. We, along with our analytics and advertising partners, use cookies and similar technologies (such as pixel tags, web beacons and SDKs in mobile apps) to enhance your browsing experience.",
      },
      {
        type: "ul",
        items: [
          "Essential Cookies: Required for core functionality such as logging in, maintaining your cart, and processing secure checkouts. These cannot be disabled.",
          "Preference Cookies: Remember your settings, language, currency and preferences to provide a personalised experience.",
          "Analytics Cookies: Help us understand how visitors use our platform (e.g., Google Analytics) so we can improve performance and usability.",
          "Advertising / Marketing Cookies: Used to show you relevant ads on our platform and across the web, and to measure the effectiveness of marketing campaigns.",
          "Third-Party Cookies: Set by partners such as payment gateways, analytics providers and advertising networks for their own legitimate purposes.",
        ],
      },
      {
        type: "p",
        text: "You can control or delete cookies through your browser settings. Please note that disabling certain cookies may affect the functionality of our platform, such as your ability to log in or complete a purchase. For mobile apps, you can manage tracking preferences through your device settings.",
      },
    ],
  },
  {
    id: "sharing",
    title: "5. How We Share Your Information",
    blocks: [
      {
        type: "p",
        text: "We share your personal information only in the following circumstances and with appropriate safeguards:",
      },
      {
        type: "ul",
        items: [
          "With Sellers: When you place an order, we share your name, delivery address and phone number with the relevant seller solely for the purpose of fulfilling and delivering your order.",
          "With Service Providers: We engage trusted third parties for payment processing (e.g., Razorpay), logistics and courier delivery, cloud hosting, customer support, analytics, marketing and fraud prevention. These partners are bound by data processing agreements and may access your data only to perform services on our behalf.",
          "With Business Transfers: In the event of a merger, acquisition, restructuring or sale of assets, your information may be transferred as part of the business assets, subject to this policy continuing to govern your data.",
          "With Legal Authorities: We may disclose your information where required by law, regulation, court order, or government request, or where necessary to protect our rights, property, safety and the safety of our users.",
          "With Your Consent: We may share your information with third parties in any other manner, only with your explicit consent.",
        ],
      },
      {
        type: "p",
        text: "We require all recipients of your data to maintain confidentiality and to use your information only for the specific purpose for which it was shared.",
      },
    ],
  },
  {
    id: "data-security",
    title: "6. Data Security",
    blocks: [
      {
        type: "p",
        text: "The security of your personal information is of paramount importance to us. We implement a comprehensive set of technical, organisational and administrative safeguards designed to protect your data against unauthorised access, alteration, disclosure or destruction.",
      },
      {
        type: "ul",
        items: [
          "Encryption: All data transmitted between your device and our servers is protected using Secure Sockets Layer (SSL) / Transport Layer Security (TLS) encryption. Sensitive payment data is encrypted at rest and in transit.",
          "Access Controls: Access to personal information is restricted to authorised employees and contractors on a need-to-know basis.",
          "Secure Payment Processing: Card and payment details are processed by PCI-DSS compliant payment gateway partners (such as Razorpay). We do not store your full card numbers or CVV on our servers.",
          "Security Monitoring: We continuously monitor our systems for vulnerabilities, unauthorised access attempts and potential security threats.",
          "Regular Audits: We conduct periodic security reviews and penetration tests to strengthen our defences.",
        ],
      },
      {
        type: "note",
        text: "While no method of transmission over the internet is 100% secure, we strive to use commercially acceptable means to protect your personal information. You are responsible for safeguarding your account credentials and for any activity that occurs under your account.",
      },
    ],
  },
  {
    id: "data-retention",
    title: "7. Data Retention",
    blocks: [
      {
        type: "p",
        text: "We retain your personal information only for as long as necessary to fulfil the purposes described in this policy, unless a longer retention period is required or permitted by law. The retention periods are determined based on the following factors:",
      },
      {
        type: "ul",
        items: [
          "The duration of your account relationship with us.",
          "Legal, tax, accounting and regulatory requirements (for example, transaction records may be retained for up to 8 years to comply with tax and audit obligations).",
          "Ongoing or potential legal disputes, investigations or fraud prevention needs.",
          "The legitimate business need to maintain records for operational purposes.",
        ],
      },
      {
        type: "p",
        text: "When your data is no longer required, it is securely deleted or anonymised so that it can no longer be linked to you. You may request deletion of your account and associated data at any time, subject to legal retention obligations.",
      },
    ],
  },
  {
    id: "your-rights",
    title: "8. Your Rights and Choices",
    blocks: [
      {
        type: "p",
        text: "In line with the Digital Personal Data Protection (DPDP) Act, 2023 and other applicable privacy laws, you have the following rights regarding your personal information:",
      },
      {
        type: "ul",
        items: [
          "Right to Access: Request a summary of the personal data we hold about you and how it is processed.",
          "Right to Correction: Update, correct or complete inaccurate or incomplete information through your account settings or by contacting us.",
          "Right to Erasure: Request deletion of your personal data, subject to legal retention requirements.",
          "Right to Withdraw Consent: Withdraw consent previously given for specific processing activities (such as marketing communications) at any time.",
          "Right to Grievance Redressal: Lodge a complaint with our Grievance Officer or with the Data Protection Board of India (DPBI) if you believe your rights have been violated.",
          "Right to Opt-Out: Opt out of marketing emails, push notifications and personalised advertisements through the preference centres in your account or device settings.",
        ],
      },
      {
        type: "h", text: "How to exercise your rights" },
      {
        type: "p",
        text: "You can exercise any of the above rights by visiting the account settings section of our platform, or by writing to our Grievance Officer at the contact details provided in Section 12. We will respond to your request within a reasonable period, typically within 30 days, after verifying your identity. Where required by law, we may impose a nominal fee for repetitive or excessive requests.",
      },
    ],
  },
  {
    id: "children-privacy",
    title: "9. Children's Privacy",
    blocks: [
      {
        type: "p",
        text: "Our platform is intended for use by individuals who are at least 18 years of age. We do not knowingly collect personal information from children under the age of 18 without the consent of a parent or legal guardian. If you are a parent or guardian and believe your child has provided us with personal information, please contact us immediately and we will take steps to delete such information from our records.",
      },
      {
        type: "note",
        text: "In compliance with the DPDP Act, 2023, verifiable parental consent is required before processing the personal data of children. We never knowingly market our services to children.",
      },
    ],
  },
  {
    id: "third-party-links",
    title: "10. Third-Party Links and Services",
    blocks: [
      {
        type: "p",
        text: "Our platform may contain links to third-party websites, applications, social media pages, and services that are not operated or controlled by us. This includes links to seller stores, payment gateways, and external advertisements. Once you leave our platform, this Privacy Policy no longer applies, and we are not responsible for the privacy practices or content of third-party sites. We encourage you to review the privacy policies of any third-party website you visit.",
      },
    ],
  },
  {
    id: "changes",
    title: "11. Changes to This Privacy Policy",
    blocks: [
      {
        type: "p",
        text: "We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors. When we make material changes, we will notify you by posting the revised policy on this page, updating the 'Last updated' date, and where appropriate, sending you a notification via email or in-app alert. Your continued use of our platform after any changes take effect constitutes your acceptance of the revised policy.",
      },
    ],
  },
  {
    id: "contact",
    title: "12. Contact Us and Grievance Officer",
    blocks: [
      {
        type: "p",
        text: "If you have any questions, concerns, or complaints regarding this Privacy Policy or the handling of your personal information, you may reach out to us through the following channels:",
      },
      {
        type: "ul",
        items: [
          "Email: support@ntc.com (Customer Support)",
          "Email: grievance@ntc.com (Grievance Officer)",
          "Phone: +91-XXXXXXXXXX (Monday to Saturday, 9:00 AM to 6:00 PM IST)",
          "Address: NTC Marketplace, [Registered Office Address], India",
        ],
      },
      {
        type: "p",
        text: "We have appointed a Grievance Officer in accordance with the DPDP Act, 2023, who shall acknowledge your complaint within 24 hours and endeavour to resolve it within 30 days from the date of receipt.",
      },
    ],
  },
];

const PrivacyPolicyPage = () => {
  return (
    <PolicyLayout
      mainTitle="Privacy Policy"
      page="Privacy Policy"
      title="Privacy Policy"
      lastUpdated="August 7, 2026"
      intro={{
        type: "p",
        text: "At NTC Marketplace, your trust matters to us. This Privacy Policy describes how NTC collects, uses, stores, shares and protects the personal information of visitors, buyers and sellers who use our multi-vendor e-commerce platform. Please read this document carefully to understand our practices.",
      }}
      sections={sections}
    />
  );
};

export default PrivacyPolicyPage;
