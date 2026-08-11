import PolicyLayout from "../../components/General/PolicyLayout";

const sections = [
  {
    id: "overview",
    title: "1. Overview",
    blocks: [
      {
        type: "p",
        text: "This Refund Policy explains how refunds work on the NTC Marketplace, including when refunds are applicable, the methods and timelines for refunds, and the charges that may be deducted. A refund may arise from a return of a product, the cancellation of an order, a failed delivery, or a pricing/dispatch error by the seller or the platform.",
      },
      {
        type: "note",
        text: "Refunds are processed to the original payment method used at the time of purchase, unless a different mode is agreed. Please ensure your payment/bank details are accurate to avoid delays.",
      },
    ],
  },
  {
    id: "when-refunds-apply",
    title: "2. When Refunds Apply",
    blocks: [
      {
        type: "p",
        text: "A refund is applicable in the following scenarios:",
      },
      {
        type: "ul",
        items: [
          "Return Approved: Your return request has been approved after inspection, and you have opted for a refund instead of a replacement.",
          "Order Cancelled by Customer: You cancelled your order before dispatch (and no cancellation charges apply).",
          "Order Cancelled by Seller/NTC: The seller or NTC cancelled your order due to unavailability, pricing errors, fraud suspicion, or other reasons.",
          "Failed Delivery: The order could not be delivered and was returned to the seller, for reasons not attributable to you.",
          "Defective/Damaged Replacement: The replacement unit was also defective or damaged, and a refund is offered in lieu.",
          "Partial Refund: A partial refund is offered for cases like a missing accessory or a minor defect, and you accept the offer.",
          "Unclaimed COD / Return to Origin: A COD order that you did not accept and that is returned to the seller, where applicable refund rules apply.",
        ],
      },
    ],
  },
  {
    id: "refund-methods",
    title: "3. Refund Methods",
    blocks: [
      {
        type: "p",
        text: "Refunds are generally credited back to the original payment method used for the transaction:",
      },
      {
        type: "ul",
        items: [
          "UPI: Refund is initiated to the same UPI ID used for payment.",
          "Credit/Debit Cards: Refund is initiated to the same card. Please note that refunds to cards may take additional time depending on the issuing bank.",
          "Net Banking: Refund is credited to the bank account linked to the net banking transaction.",
          "Digital Wallets (e.g., Paytm, PhonePe, Google Pay): Refund is credited to the same wallet account.",
          "Cash on Delivery (COD): Refund is transferred to your bank account via NEFT/IMPS, for which you need to provide valid bank account details (Account Number, IFSC Code) or UPI ID.",
          "Store Credit / Gift Voucher: If you opt for store credit, it is credited to your NTC wallet/voucher balance, usable on your next purchase.",
          "Mixed Payments: If an order was paid using a combination of methods (e.g., wallet + card), the refund is split proportionately across the methods.",
        ],
      },
      {
        type: "note",
        text: "Refunds cannot be transferred to a different payment method or to another person's account. If the original payment method is no longer valid (e.g., card expired), please contact our support team for assistance.",
      },
    ],
  },
  {
    id: "refund-timelines",
    title: "4. Refund Timelines by Payment Method",
    blocks: [
      {
        type: "p",
        text: "Once your refund is initiated (after return approval or cancellation), the amount is expected to reflect in your account within the following timelines:",
      },
      {
        type: "ul",
        items: [
          "UPI / Digital Wallets: 1-3 business days.",
          "Credit/Debit Cards: 5-7 business days (subject to the issuing bank's processing cycle).",
          "Net Banking: 3-5 business days (subject to bank processing).",
          "Cash on Delivery (bank transfer): 5-7 business days after you provide valid bank details.",
          "Store Credit / Gift Voucher: Within 24 hours of refund approval.",
          "Prepaid Card / Virtual Card: 5-7 business days.",
        ],
      },
      {
        type: "p",
        text: "'Business days' means Monday to Friday, excluding public holidays. The timelines above are indicative; the actual credit time depends on the payment gateway and your bank/UPI provider. In rare cases, delays of up to 7-10 additional days may occur due to bank-side processing.",
      },
    ],
  },
  {
    id: "partial-refunds",
    title: "5. Partial Refunds and Deductions",
    blocks: [
      {
        type: "p",
        text: "In certain situations, a partial refund may be applicable:",
      },
      {
        type: "ul",
        items: [
          "Missing Accessories or Parts: If the returned product is missing an accessory (e.g., charger, cable, manual), a deduction may be made from the refund amount.",
          "Product Damage: If the returned product shows minor damage not attributable to the seller, a deduction may be applied.",
          "Reverse Shipping/Restocking Fee: For customer-initiated returns (e.g., 'no longer needed'), a nominal fee may be deducted as per our Return Policy.",
          "Promotional Benefits: If a promotional discount or freebie was availed on the order, the refund may be adjusted to recover the promotional benefit.",
          "COD Handling Fee: The nominal COD fee charged at the time of purchase is not refundable unless the order is cancelled by the seller or NTC.",
        ],
      },
      {
        type: "note",
        text: "Any deduction is communicated to you transparently before the refund is processed. If you do not accept the partial refund, the product will be returned to you instead.",
      },
    ],
  },
  {
    id: "non-refundable",
    title: "6. Non-Refundable Charges",
    blocks: [
      {
        type: "ul",
        items: [
          "Shipping charges paid at the time of purchase are non-refundable for customer-initiated returns/cancellations, unless the return is due to a seller/platform error (wrong, damaged or defective item).",
          "COD handling fees are non-refundable for customer-initiated cancellations.",
          "Convenience fees or payment gateway charges, where applicable, are non-refundable.",
          "GST and taxes are refundable only to the extent the underlying transaction is refunded; tax invoices issued will be adjusted or cancelled as per applicable law.",
          "Gift cards, vouchers and digital products are non-refundable once redeemed or delivered, except as required by law.",
        ],
      },
      {
        type: "p",
        text: "When a refund is issued for a full order (e.g., seller-initiated cancellation), all charges including shipping and COD fees paid by you will be refunded in full.",
      },
    ],
  },
  {
    id: "cod-refunds",
    title: "7. Cash on Delivery (COD) Refunds",
    blocks: [
      {
        type: "ol",
        items: [
          "For COD orders, a refund arises when the order is cancelled before delivery, fails delivery, or is returned after an approved return.",
          "Since no electronic payment was made, the refund is transferred to your bank account via NEFT/IMPS or to your UPI ID.",
          "You must provide valid and complete bank account details (beneficiary name, account number, IFSC code) or UPI ID through the refund form in your account.",
          "Refunds to invalid or inactive bank accounts may fail; in such cases we will contact you to provide corrected details.",
          "Once the bank transfer is initiated, it typically reflects within 3-5 business days, depending on the bank.",
        ],
      },
    ],
  },
  {
    id: "failed-charges",
    title: "8. Failed, Extra and Duplicate Charges",
    blocks: [
      {
        type: "ul",
        items: [
          "Payment Failed but Amount Debited: If a payment fails but your account was debited, the amount is automatically reversed by the payment gateway/bank within 5-7 business days. If the reversal does not happen, contact us with your transaction reference and we will investigate.",
          "Double/Duplicate Charges: If you were charged twice for the same order, the duplicate amount will be refunded automatically to the same payment method, typically within 5-7 business days.",
          "Pre-Authorisation Holds: When using a card or UPI, a pre-authorisation hold may be placed for the order amount. This is not a charge and is released by your bank as per its policy (usually 3-7 business days).",
          "COD Amount Differences: If the delivery executive collects a different amount than the order value, report it to us within 48 hours with proof, and we will verify and resolve the discrepancy.",
        ],
      },
      {
        type: "note",
        text: "For any charge-related query, keep your transaction ID, order ID and bank statement handy when contacting support. This helps us resolve your issue faster.",
      },
    ],
  },
  {
    id: "tracking",
    title: "9. Tracking Your Refund",
    blocks: [
      {
        type: "p",
        text: "You can track the status of your refund in the 'My Orders' section of your account. The status will show one of the following stages:",
      },
      {
        type: "ul",
        items: [
          "Refund Initiated: The refund process has started and the amount has been sent to the payment gateway.",
          "Refund in Process: The payment gateway/bank is processing the credit to your account.",
          "Refund Completed: The amount has been credited to your account (please allow up to 24-48 hours for it to reflect, depending on your bank).",
          "Refund Failed: The refund could not be processed (e.g., invalid account details). We will contact you to resolve this.",
        ],
      },
    ],
  },
  {
    id: "delays",
    title: "10. Delayed Refunds and Escalation",
    blocks: [
      {
        type: "p",
        text: "If your refund has not been credited within the timelines specified in Section 4, please first check with your bank/payment provider, as some delays are bank-side. If the refund status shows 'Refund Initiated' or 'Refund in Process' for more than 10 business days, contact our support team with your order ID and we will escalate the issue with the payment gateway.",
      },
      {
        type: "p",
        text: "NTC will make all reasonable efforts to ensure refunds are processed accurately and on time. In the event of a dispute regarding a refund, our team will investigate and provide a resolution within 7-10 business days of receiving your complaint.",
      },
    ],
  },
  {
    id: "fraud",
    title: "11. Fraudulent Refund Claims",
    blocks: [
      {
        type: "p",
        text: "Refund requests are subject to verification. We take fraudulent claims seriously. Any attempt to obtain a refund through false claims, returning items not purchased, abusing the refund system, or providing false payment details may result in:",
      },
      {
        type: "ul",
        items: [
          "Rejection of the refund request.",
          "Restriction or permanent suspension of your NTC account.",
          "Recovery of amounts wrongfully refunded.",
          "Reporting of the activity to relevant authorities.",
        ],
      },
    ],
  },
  {
    id: "contact",
    title: "12. Contact Us",
    blocks: [
      {
        type: "p",
        text: "For any refund-related assistance, please reach out to us:",
      },
      {
        type: "ul",
        items: [
          "Email: support@ntc.com (mention your Order ID and Transaction ID)",
          "Phone: +91-XXXXXXXXXX (Monday to Saturday, 9:00 AM to 6:00 PM IST)",
          "Help Centre: FAQ section on the Platform",
        ],
      },
    ],
  },
];

const RefundPolicyPage = () => {
  return (
    <PolicyLayout
      mainTitle="Refund Policy"
      page="Refund Policy"
      title="Refund Policy"
      lastUpdated="August 7, 2026"
      intro={{
        type: "p",
        text: "This Refund Policy describes the circumstances under which you are entitled to a refund on the NTC Marketplace, the methods and timelines for receiving your money back, and the charges that may apply. Refunds on NTC are simple, transparent and fully trackable.",
      }}
      sections={sections}
    />
  );
};

export default RefundPolicyPage;
