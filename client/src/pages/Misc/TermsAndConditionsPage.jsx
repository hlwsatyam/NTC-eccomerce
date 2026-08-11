import PolicyLayout from "../../components/General/PolicyLayout";

const sections = [
  {
    id: "introduction",
    title: "1. Introduction and Acceptance of Terms",
    blocks: [
      {
        type: "p",
        text: "Welcome to NTC Marketplace ('NTC', 'we', 'our', 'us'). These Terms and Conditions ('Terms') constitute a legally binding agreement between you ('user', 'you', 'your') and NTC Marketplace governing your access to and use of our website, mobile application, and related services (collectively, the 'Platform').",
      },
      {
        type: "p",
        text: "The Platform is a multi-vendor e-commerce marketplace that enables registered third-party sellers to list and sell products to buyers, and enables buyers to browse, purchase, pay for and receive those products. By accessing, browsing, registering on, or using the Platform in any manner, you acknowledge that you have read, understood and agreed to be bound by these Terms, along with our Privacy Policy, Return Policy, Refund Policy, Cancellation Policy and any other policies published on the Platform.",
      },
      {
        type: "note",
        text: "If you do not agree with any part of these Terms, please do not use the Platform. Your continued use of the Platform after any changes to these Terms constitutes acceptance of the revised Terms.",
      },
    ],
  },
  {
    id: "eligibility",
    title: "2. Eligibility and Account Registration",
    blocks: [
      {
        type: "ul",
        items: [
          "You must be at least 18 years of age to use the Platform and to enter into a binding contract. If you are under 18, you may use the Platform only under the supervision of a parent or legal guardian who agrees to be bound by these Terms.",
          "You must provide accurate, current and complete information during registration and keep your account information updated at all times.",
          "You are solely responsible for maintaining the confidentiality of your account credentials (username, password, OTP) and for all activities that occur under your account.",
          "You agree to notify us immediately of any unauthorised use of your account or any other security breach. We are not liable for any loss or damage arising from your failure to protect your credentials.",
          "We reserve the right to suspend, deactivate or terminate any account, at our sole discretion, if we believe it has been created fraudulently, violates these Terms, or for any lawful reason.",
        ],
      },
      {
        type: "note",
        text: "One individual may maintain only one buyer account and one seller account. Creating multiple accounts to abuse offers, coupons or referral programmes may result in permanent suspension.",
      },
    ],
  },
  {
    id: "marketplace",
    title: "3. Marketplace Platform (Intermediary Role)",
    blocks: [
      {
        type: "p",
        text: "NTC Marketplace is an intermediary platform that connects independent third-party sellers with buyers. We facilitate the listing, discovery, ordering, payment and logistics of products, but we do not manufacture, warehouse or own the majority of the products listed on our Platform.",
      },
      {
        type: "p",
        text: "When you purchase a product, the contract of sale is entered into directly between you and the respective seller. NTC acts as an intermediary that facilitates the transaction. While we take measures to ensure a safe and reliable marketplace, each seller is solely responsible for the quality, authenticity, description, pricing, delivery and after-sales service of the products they list, subject to applicable law and our buyer protection framework.",
      },
      {
        type: "note",
        text: "This clause does not limit your statutory rights as a consumer under the Consumer Protection Act, 2019 and other applicable laws. Our buyer protection policies (Return, Refund and Cancellation Policies) are designed to protect your interests in case of any issue with a seller or product.",
      },
    ],
  },
  {
    id: "products-pricing",
    title: "4. Products, Pricing and Listings",
    blocks: [
      {
        type: "p",
        text: "Product listings on the Platform are created by sellers and may include descriptions, images, specifications, prices, and availability information. While we work with sellers to maintain accuracy, we do not independently verify every listing. Product images are for illustration purposes and actual products may vary slightly.",
      },
      {
        type: "ul",
        items: [
          "All prices listed on the Platform are in Indian Rupees (INR) unless otherwise stated, and are inclusive of applicable taxes where indicated.",
          "Prices may change at any time before an order is confirmed. The price applicable to your order is the price displayed at the time of order confirmation.",
          "We and our sellers reserve the right to correct typographical errors, inaccuracies or omissions relating to product descriptions, pricing and availability at any time without prior notice.",
          "In the event of a pricing error (for example, a product listed at a significantly incorrect price due to a technical glitch), we or the seller may cancel the order and issue a full refund of the amount paid.",
          "Availability of products is subject to stock with the respective seller. If a product becomes unavailable after you place an order, the order may be cancelled with a full refund.",
          "Product warranties, if any, are provided by the manufacturer or seller and are governed by the manufacturer's warranty terms, unless stated otherwise in the product listing.",
        ],
      },
    ],
  },
  {
    id: "orders",
    title: "5. Orders and Order Acceptance",
    blocks: [
      {
        type: "p",
        text: "When you place an order on the Platform, you receive an order confirmation notification. Please note that an order confirmation does not constitute acceptance of your order by the seller.",
      },
      {
        type: "p",
        text: "The seller's acceptance of your order occurs when the seller confirms and ships the product (or, for certain categories, when the order is dispatched from the seller's facility). We or the seller may decline or cancel an order at any time for reasons including, but not limited to:",
      },
      {
        type: "ul",
        items: [
          "Unavailability of the product or failure to source the item.",
          "Inaccuracies or errors in product or pricing information.",
          "Suspected fraud, unauthorised or illegal activity, or violations of these Terms.",
          "Payment failure, payment disputes, or inability to verify the payment details.",
          "Restrictions under applicable law or delivery serviceability constraints in your area.",
        ],
      },
      {
        type: "p",
        text: "You agree to provide complete and accurate shipping and contact information. We are not responsible for delivery failures caused by incorrect or incomplete addresses provided by you.",
      },
    ],
  },
  {
    id: "payments",
    title: "6. Payments and Taxes",
    blocks: [
      {
        type: "ul",
        items: [
          "We accept multiple payment methods, including UPI, credit/debit cards, net banking, digital wallets (processed securely through our payment gateway partner Razorpay) and Cash on Delivery (COD) where available.",
          "Payment transactions are processed by PCI-DSS compliant third-party payment gateways. We do not store your full card numbers, CVV or other sensitive payment credentials.",
          "All payments made through the Platform are subject to verification and authorisation by the payment gateway and your bank. We are not liable for any delay or failure caused by your bank or the payment gateway.",
          "GST and other applicable taxes are collected as per the prevailing rates and remitted to the appropriate authorities as required by law. Sellers are responsible for issuing valid GST invoices for their sales.",
          "Cash on Delivery (COD) orders require payment in full at the time of delivery. A nominal COD handling fee may apply, which will be displayed before you confirm your order.",
          "Coupon codes and promotional discounts, where applicable, are subject to the specific terms and conditions of each promotion.",
        ],
      },
      {
        type: "note",
        text: "By using the Platform, you agree that all payments you make are lawful and that you are the authorised user of the payment instrument used. Any fraudulent or unauthorised transactions will be reported to the appropriate authorities.",
      },
    ],
  },
  {
    id: "shipping",
    title: "7. Shipping and Delivery",
    blocks: [
      {
        type: "p",
        text: "We work with our sellers and trusted logistics partners to deliver your orders. Shipping timelines are estimates provided by sellers and may vary depending on your location, the product category, and unforeseen circumstances such as weather, natural disasters or transport disruptions.",
      },
      {
        type: "ul",
        items: [
          "Shipping charges, if any, will be clearly displayed at checkout before you confirm your order.",
          "Estimated delivery dates are indicative and not guaranteed. We will keep you informed of the delivery status through order tracking.",
          "You must be available to receive the delivery at the address provided. If delivery is not completed due to your unavailability, repeated failed attempts may result in the order being returned to the seller.",
          "Please inspect the product at the time of delivery. If the package appears damaged, tampered or open, you may refuse to accept the delivery and report it to us immediately.",
          "For orders placed on Cash on Delivery, the delivery partner will collect the payment at the time of delivery.",
        ],
      },
    ],
  },
  {
    id: "returns-refunds",
    title: "8. Returns, Refunds and Cancellations",
    blocks: [
      {
        type: "p",
        text: "Our Return Policy, Refund Policy and Cancellation Policy govern all returns, refunds and order cancellations on the Platform. These policies form an integral part of these Terms and are available at the following links:",
      },
      {
        type: "ul",
        items: [
          "Return Policy: /return-policy",
          "Refund Policy: /refund-policy",
          "Cancellation Policy: /cancellation-policy",
        ],
      },
      {
        type: "p",
        text: "In summary: most products can be returned within 7 days of delivery (or the category-specific return window) provided they are unused and in original condition. Refunds are processed to the original payment method within the timelines specified in the Refund Policy. Orders can be cancelled before dispatch without any charges.",
      },
    ],
  },
  {
    id: "ip",
    title: "9. Intellectual Property Rights",
    blocks: [
      {
        type: "p",
        text: "The Platform, including its design, layout, graphics, logos, text, software, source code, databases, trademarks, service marks and all other content (collectively, 'NTC IP'), is the exclusive property of NTC Marketplace or its licensors and is protected by applicable intellectual property laws.",
      },
      {
        type: "ul",
        items: [
          "You may not copy, reproduce, modify, distribute, republish, download, display, post, transmit or create derivative works of the NTC IP in any form or by any means, without our prior written consent.",
          "You may not use any meta tags or other hidden text utilising NTC's name or trademarks without our express written permission.",
          "All product names, logos, brands and trademarks displayed on the Platform belong to their respective owners and are used for identification purposes only.",
          "Unauthorised use of any NTC IP may violate copyright, trademark and other laws, and may result in legal action.",
        ],
      },
    ],
  },
  {
    id: "user-content",
    title: "10. User Content, Reviews and Communications",
    blocks: [
      {
        type: "p",
        text: "The Platform may allow you to submit reviews, ratings, feedback, questions, photographs and other content ('User Content'). By submitting User Content, you grant NTC a non-exclusive, royalty-free, perpetual, irrevocable, worldwide licence to use, reproduce, modify, publish and display such content in connection with the Platform.",
      },
      {
        type: "ul",
        items: [
          "You are solely responsible for the User Content you submit. You confirm that your content does not violate any law or the rights of any third party.",
          "You agree not to post content that is unlawful, defamatory, obscene, hateful, harassing, fraudulent, misleading, or that infringes on the intellectual property or privacy rights of others.",
          "We reserve the right (but have no obligation) to review, moderate, edit, remove or refuse to publish any User Content at our sole discretion.",
          "Reviews and ratings must be based on genuine experience with the product or seller. Fake, incentivised or malicious reviews are strictly prohibited and may result in account action.",
          "Your communications with sellers through the Platform are subject to these Terms. We may monitor communications for quality, security and compliance purposes.",
        ],
      },
    ],
  },
  {
    id: "prohibited",
    title: "11. Prohibited Conduct",
    blocks: [
      {
        type: "p",
        text: "You agree not to engage in any of the following activities while using the Platform:",
      },
      {
        type: "ul",
        items: [
          "Violating any applicable law, regulation, or these Terms.",
          "Creating fake, duplicate or fraudulent accounts, or misrepresenting your identity.",
          "Placing orders with no intention to pay, or repeatedly failing to accept COD deliveries.",
          "Engaging in fraudulent transactions, chargeback abuse, or payment manipulation.",
          "Reselling, hoarding or bulk-purchasing products for commercial resale without our permission.",
          "Attempting to interfere with, disrupt, hack, reverse-engineer or compromise the security or functionality of the Platform.",
          "Scraping, harvesting or collecting data from the Platform without authorisation.",
          "Uploading viruses, malware, or any code designed to harm the Platform or other users.",
          "Impersonating NTC, its employees, sellers or other users.",
          "Using the Platform for any unlawful, harmful or commercial purposes not authorised by these Terms.",
        ],
      },
      {
        type: "note",
        text: "Violation of any of the above may result in immediate suspension or termination of your account, cancellation of orders, forfeiture of pending benefits, and legal action where appropriate.",
      },
    ],
  },
  {
    id: "seller-terms",
    title: "12. Seller Obligations (Multi-Vendor Marketplace)",
    blocks: [
      {
        type: "p",
        text: "Sellers who register on NTC Marketplace are additionally bound by the seller agreement and the following key obligations:",
      },
      {
        type: "ul",
        items: [
          "Sellers must provide accurate business and KYC information and maintain valid registrations, licences and GSTIN as applicable.",
          "Sellers must list only genuine, legal and non-counterfeit products that comply with applicable safety, labelling and legal standards.",
          "Sellers must honour orders placed on the Platform, maintain adequate stock, and ship products within the committed timelines.",
          "Sellers must adhere to our quality standards, pricing policies and prohibited items list.",
          "Sellers are responsible for the accuracy of product descriptions, images, prices and delivery timelines.",
          "Sellers must promptly process returns and refunds as per our Return and Refund Policies.",
          "Sellers must not engage in manipulation of ratings, reviews, search ranking, or sales data.",
          "Sellers must maintain the confidentiality of buyer information shared for order fulfilment.",
          "Sellers acknowledge that NTC may withhold or adjust payouts to settle refunds, penalties, or amounts owed to NTC or buyers.",
        ],
      },
      {
        type: "p",
        text: "NTC reserves the right to delist products, suspend seller accounts, and recover damages for violation of these obligations, subject to the seller agreement and applicable law.",
      },
    ],
  },
  {
    id: "coupons",
    title: "13. Coupons, Promotions and Offers",
    blocks: [
      {
        type: "p",
        text: "From time to time, we and our sellers may offer coupons, discounts, cashback, flash sales, and other promotional offers on the Platform. Such promotions are subject to their specific terms and conditions, which will be communicated at the time of the offer.",
      },
      {
        type: "ul",
        items: [
          "Coupons are non-transferable, non-exchangeable and have no cash value unless explicitly stated.",
          "A coupon can typically be used only once per user/account, and only for eligible products and payment methods.",
          "We reserve the right to modify, suspend or withdraw any promotion at any time without prior notice.",
          "Promotions obtained through fraudulent means or in violation of the offer terms may be revoked, and associated orders may be cancelled.",
        ],
      },
    ],
  },
  {
    id: "liability",
    title: "14. Limitation of Liability",
    blocks: [
      {
        type: "p",
        text: "To the maximum extent permitted by applicable law:",
      },
      {
        type: "ul",
        items: [
          "The Platform and all products and services provided through it are provided on an 'as is' and 'as available' basis, without warranties of any kind, whether express or implied, including implied warranties of merchantability, fitness for a particular purpose, title and non-infringement.",
          "NTC shall not be liable for any indirect, incidental, special, consequential, punitive or exemplary damages, including loss of profits, revenue, data, goodwill or business opportunity, arising out of or in connection with your use of the Platform.",
          "To the extent permitted by law, NTC's total aggregate liability to you for all claims arising out of or relating to the Platform shall not exceed the total amount paid by you to NTC during the three (3) months preceding the event giving rise to the claim.",
          "Nothing in these Terms excludes or limits liability for fraud, death or personal injury caused by negligence, or any other liability that cannot be excluded or limited under applicable law.",
          "NTC shall not be liable for any delay or failure to perform its obligations due to events beyond its reasonable control, including force majeure events such as natural disasters, pandemics, strikes, government actions, network failures or power outages.",
        ],
      },
    ],
  },
  {
    id: "indemnification",
    title: "15. Indemnification",
    blocks: [
      {
        type: "p",
        text: "You agree to indemnify, defend and hold harmless NTC Marketplace, its directors, officers, employees, agents, affiliates and partners from and against any claims, losses, damages, liabilities, costs and expenses (including reasonable attorney's fees) arising out of or in connection with:",
      },
      {
        type: "ul",
        items: [
          "Your use of the Platform.",
          "Your violation of these Terms or any applicable law.",
          "Your User Content or any activity conducted through your account.",
          "Your breach of any rights of a third party, including intellectual property or privacy rights.",
          "Any dispute between you and a seller on the Platform.",
        ],
      },
    ],
  },
  {
    id: "governing-law",
    title: "16. Governing Law and Dispute Resolution",
    blocks: [
      {
        type: "p",
        text: "These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising out of or in connection with these Terms or your use of the Platform shall be subject to the exclusive jurisdiction of the courts at [Your City], India, subject to the arbitration clause below.",
      },
      {
        type: "h", text: "Arbitration" },
      {
        type: "p",
        text: "Any dispute, controversy or claim arising out of or relating to these Terms shall first be attempted to be resolved through good-faith negotiations between the parties. If the dispute cannot be resolved within thirty (30) days, it shall be referred to and finally resolved by a sole arbitrator appointed in accordance with the Arbitration and Conciliation Act, 1996. The seat of arbitration shall be [Your City], India, and the language of arbitration shall be English. The arbitration award shall be final and binding on both parties.",
      },
      {
        type: "h", text: "Consumer Disputes" },
      {
        type: "p",
        text: "Nothing in this clause prevents you from approaching the appropriate consumer forum or other competent authority under the Consumer Protection Act, 2019 or other applicable laws for the redressal of consumer grievances.",
      },
    ],
  },
  {
    id: "severability",
    title: "17. Severability and Waiver",
    blocks: [
      {
        type: "p",
        text: "If any provision of these Terms is found to be unlawful, void or unenforceable, that provision shall be deemed severable and shall not affect the validity and enforceability of the remaining provisions. The failure of NTC to exercise or enforce any right or provision of these Terms shall not constitute a waiver of such right or provision. No waiver shall be effective unless it is in writing and signed by an authorised representative of NTC.",
      },
    ],
  },
  {
    id: "changes",
    title: "18. Changes to These Terms",
    blocks: [
      {
        type: "p",
        text: "We may revise these Terms at any time by updating this page. Material changes will be notified through the Platform or by email. The 'Last updated' date at the top of this page indicates when these Terms were last revised. Your continued use of the Platform after such changes constitutes your acceptance of the revised Terms. We encourage you to review these Terms periodically.",
      },
    ],
  },
  {
    id: "contact",
    title: "19. Contact Us",
    blocks: [
      {
        type: "p",
        text: "If you have any questions, complaints or feedback regarding these Terms or the Platform, please contact us at:",
      },
      {
        type: "ul",
        items: [
          "Email: support@ntc.com",
          "Phone: +91-XXXXXXXXXX (Monday to Saturday, 9:00 AM to 6:00 PM IST)",
          "Address: NTC Marketplace, [Registered Office Address], India",
        ],
      },
    ],
  },
];

const TermsAndConditionsPage = () => {
  return (
    <PolicyLayout
      mainTitle="Terms & Conditions"
      page="Terms & Conditions"
      title="Terms & Conditions"
      lastUpdated="August 7, 2026"
      intro={{
        type: "p",
        text: "These Terms and Conditions govern your use of the NTC Marketplace platform and the purchase of products from third-party sellers through it. Please read them carefully before using our services.",
      }}
      sections={sections}
    />
  );
};

export default TermsAndConditionsPage;
