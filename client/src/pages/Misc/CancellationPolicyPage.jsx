import PolicyLayout from "../../components/General/PolicyLayout";

const sections = [
  {
    id: "overview",
    title: "1. Overview",
    blocks: [
      {
        type: "p",
        text: "This Cancellation Policy explains the rules that apply when an order placed on the NTC Marketplace is cancelled — whether the cancellation is initiated by you (the customer), by the seller, or by NTC Marketplace. It also explains how refunds are handled after a cancellation and when cancellation charges may apply.",
      },
      {
        type: "note",
        text: "In general, you can cancel an order free of charge at any time before it is dispatched. Once an order is dispatched, it can no longer be cancelled and must go through the return process instead.",
      },
    ],
  },
  {
    id: "cancellation-window",
    title: "2. Cancellation Window",
    blocks: [
      {
        type: "p",
        text: "Orders can be cancelled based on their status, as follows:",
      },
      {
        type: "ul",
        items: [
          "Order Placed (Not Yet Processed): You can cancel the order free of charge with a full refund.",
          "Order Confirmed / Being Packed: You can cancel the order free of charge; in some cases the seller may have already initiated packing, in which case cancellation is subject to the seller's acceptance.",
          "Order Shipped / Dispatched: The order cannot be cancelled. Once you receive the product, you can initiate a return under our Return Policy if needed.",
          "Out for Delivery: The order cannot be cancelled. You may refuse to accept the delivery, in which case the order will be returned to the seller and processed as per Section 7.",
          "Delivered: The order is considered complete and can only be handled through the Return Policy.",
        ],
      },
      {
        type: "p",
        text: "The 'Cancel' button is available in the 'My Orders' section of your account as long as the order is eligible for cancellation. If the button is not visible, the order has entered the shipping stage or cannot be cancelled.",
      },
    ],
  },
  {
    id: "how-to-cancel",
    title: "3. How to Cancel an Order",
    blocks: [
      {
        type: "ol",
        items: [
          "Log in to your NTC account and go to 'My Orders'.",
          "Find the order you wish to cancel and click on 'Cancel Order'.",
          "Select the reason for cancellation from the provided list.",
          "Confirm the cancellation. You will receive a confirmation notification via email/SMS.",
          "If you paid online (prepaid order), the refund will be initiated automatically and will follow the timelines in our Refund Policy.",
          "If the order was placed on COD, no payment was collected, so no refund is applicable.",
        ],
      },
      {
        type: "note",
        text: "If you are unable to cancel the order yourself (e.g., the button is unavailable or the seller is not responding), contact our customer support team at support@ntc.com with your order ID and we will assist you.",
      },
    ],
  },
  {
    id: "customer-cancellation-fees",
    title: "4. Customer Cancellations and Charges",
    blocks: [
      {
        type: "p",
        text: "Cancellation is free of charge in the following cases:",
      },
      {
        type: "ul",
        items: [
          "The order is cancelled before the seller starts processing/dispatching it.",
          "The cancellation is due to an error on the platform or the seller's side.",
          "The cancellation is due to payment issues (e.g., payment failure, amount reversal).",
        ],
      },
      {
        type: "p",
        text: "A cancellation charge may apply in the following cases:",
      },
      {
        type: "ul",
        items: [
          "If you cancel an order after the seller has begun processing or packing it, a nominal cancellation charge may be deducted from your refund to compensate the seller and logistics partners for the incurred cost.",
          "If you repeatedly place and cancel orders without a genuine reason, a cancellation fee may apply to subsequent cancellations, and your account may be flagged or restricted.",
          "Any promotional benefits (coupons, cashback, freebies) availed on a cancelled order will be reversed or adjusted as per the promotion terms.",
        ],
      },
      {
        type: "p",
        text: "The applicable cancellation charge (if any) is always displayed to you before you confirm the cancellation.",
      },
    ],
  },
  {
    id: "seller-cancellation",
    title: "5. Cancellation by the Seller",
    blocks: [
      {
        type: "p",
        text: "A seller may cancel an order in the following circumstances:",
      },
      {
        type: "ul",
        items: [
          "The product is out of stock and cannot be sourced or restocked within a reasonable time.",
          "The seller is unable to ship to your pincode or delivery address.",
          "The product listing had a pricing or technical error.",
          "The seller suspects fraud, unauthorised or bulk reseller activity.",
          "Force majeure events (natural disasters, lockdowns, transport disruptions, etc.).",
        ],
      },
      {
        type: "p",
        text: "When a seller cancels an order, you will be notified promptly with the reason for cancellation. For prepaid orders, the full amount (including any shipping charges paid) will be refunded automatically within the timelines specified in our Refund Policy. No cancellation charges apply when the seller or NTC initiates the cancellation.",
      },
    ],
  },
  {
    id: "ntc-cancellation",
    title: "6. Cancellation by NTC Marketplace",
    blocks: [
      {
        type: "p",
        text: "NTC Marketplace may cancel an order without prior notice in the following situations:",
      },
      {
        type: "ul",
        items: [
          "The order is suspected to be fraudulent, or the payment is suspected to be unauthorised or illegitimate.",
          "The order violates these Terms and Conditions or any applicable law.",
          "A technical glitch resulted in an incorrect price, discount or listing.",
          "The order quantity exceeds reasonable limits for personal consumption (bulk/hoarding orders).",
          "The order cannot be fulfilled due to legal or regulatory restrictions.",
          "Verification of the payment or the customer could not be completed.",
        ],
      },
      {
        type: "p",
        text: "In all such cases, you will be notified of the cancellation. For prepaid orders, the full amount paid will be refunded to the original payment method within the timelines in our Refund Policy.",
      },
    ],
  },
  {
    id: "post-cancellation-refunds",
    title: "7. Post-Cancellation Refunds",
    blocks: [
      {
        type: "p",
        text: "After an order is cancelled, the refund is handled as follows:",
      },
      {
        type: "ul",
        items: [
          "Prepaid Orders: The refund is initiated automatically to the original payment method. UPI/wallet refunds reflect in 1-3 business days; card and net banking refunds in 5-7 business days (depending on the bank).",
          "COD Orders: Since no money was collected at the time of ordering, no refund is due. If the order was cancelled after you made any partial payment (where applicable), it will be refunded as per the prepaid rules.",
          "Refused Delivery: If you refuse to accept a delivered order without a valid reason, the order is returned to the seller. You will not be eligible for a refund of shipping charges; the product amount may be refunded after the seller receives the product back, subject to the seller's policies.",
          "Failed Delivery (Not Your Fault): If the order could not be delivered due to reasons beyond your control (e.g., undeliverable pincode, logistics failure), the full amount including shipping will be refunded.",
          "Coupons and Promotions: Any coupon or promotional benefit used on the cancelled order will be reversed. Where permitted by promotion terms, the coupon may be reinstated to your account.",
        ],
      },
      {
        type: "note",
        text: "Refund timelines start from the moment the cancellation is confirmed. You can track the refund status in the 'My Orders' section of your account.",
      },
    ],
  },
  {
    id: "cod-vs-prepaid",
    title: "8. COD vs Prepaid Orders",
    blocks: [
      {
        type: "ul",
        items: [
          "Prepaid Orders (UPI, Card, Net Banking, Wallet): Cancellation before dispatch results in an automatic full refund to the original payment method.",
          "COD Orders: Cancellation before dispatch is free of charge, and no refund is involved since payment is collected only at delivery.",
          "COD Refusal: Repeated refusal to accept COD orders without valid reasons may result in the restriction of COD availability for your account, as it causes losses to sellers and logistics partners.",
          "If a COD order is cancelled by the seller or NTC after the delivery attempt process has started, no charges apply to you.",
        ],
      },
    ],
  },
  {
    id: "repeated-cancellations",
    title: "9. Repeated Cancellations and Misuse",
    blocks: [
      {
        type: "p",
        text: "To protect the interests of sellers, logistics partners and genuine customers, we monitor cancellation patterns. Users who repeatedly cancel orders, particularly large or high-value orders, or who exhibit abusive behaviour, may:",
      },
      {
        type: "ul",
        items: [
          "Incur cancellation charges on future cancellations.",
          "Lose access to certain payment methods (e.g., COD).",
          "Have their account temporarily restricted or permanently terminated.",
          "Be reported to relevant authorities in cases of fraudulent activity.",
        ],
      },
    ],
  },
  {
    id: "contact",
    title: "10. Contact Us",
    blocks: [
      {
        type: "p",
        text: "If you have any questions about cancelling an order, or if you believe your order was cancelled incorrectly, please contact us:",
      },
      {
        type: "ul",
        items: [
          "Email: support@ntc.com (mention your Order ID)",
          "Phone: +91-XXXXXXXXXX (Monday to Saturday, 9:00 AM to 6:00 PM IST)",
          "Help Centre: FAQ section on the Platform",
        ],
      },
    ],
  },
];

const CancellationPolicyPage = () => {
  return (
    <PolicyLayout
      mainTitle="Cancellation Policy"
      page="Cancellation Policy"
      title="Cancellation Policy"
      lastUpdated="August 7, 2026"
      intro={{
        type: "p",
        text: "This Cancellation Policy explains how and when orders placed on the NTC Marketplace can be cancelled, who can cancel an order, the charges (if any) that apply, and how refunds are processed after a cancellation.",
      }}
      sections={sections}
    />
  );
};

export default CancellationPolicyPage;
