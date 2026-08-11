import PolicyLayout from "../../components/General/PolicyLayout";

const sections = [
  {
    id: "overview",
    title: "1. Overview",
    blocks: [
      {
        type: "p",
        text: "At NTC Marketplace, customer satisfaction is our top priority. If you are not completely happy with your purchase, you can request a return or replacement of eligible products within the applicable return window. This Return Policy explains the conditions under which products can be returned, the process to initiate a return, and what happens after your return is accepted.",
      },
      {
        type: "note",
        text: "Returns on NTC are 'no questions asked' within the return window, provided the product meets the condition criteria described in Section 3 of this policy. Products are returned to the respective seller, and after inspection you will receive a replacement or refund as applicable.",
      },
    ],
  },
  {
    id: "return-window",
    title: "2. Return Window",
    blocks: [
      {
        type: "p",
        text: "The return window starts from the date of delivery and varies by product category, as set out below:",
      },
      {
        type: "ul",
        items: [
          "Fashion & Lifestyle (clothing, footwear, accessories, watches): 7 days return window.",
          "Electronics & Mobile Phones: 7 days return window (unused devices with factory seal intact, IMEI not activated).",
          "Home & Kitchen, Furniture, Large Appliances: 7 days return window (subject to seller and brand policies).",
          "Beauty & Personal Care: 7 days return window (unopened, sealed products only).",
          "Books, Stationery & Toys: 7 days return window.",
          "Grocery & Perishable Items: 2 days return window (or as displayed on the product page).",
          "Products sold under 'Non-Returnable' category: No returns, except for damaged/defective delivery as provided in Section 4.",
        ],
      },
      {
        type: "p",
        text: "The exact return window applicable to a product is always displayed on the product listing page at the time of purchase and supersedes the general timelines above. In all cases, the return request must be initiated within the applicable window from the date of delivery.",
      },
    ],
  },
  {
    id: "eligibility",
    title: "3. Eligibility and Condition of Return",
    blocks: [
      {
        type: "p",
        text: "To be eligible for a return, the product must satisfy all of the following conditions:",
      },
      {
        type: "ul",
        items: [
          "The return request is initiated within the applicable return window from the date of delivery.",
          "The product is unused, unwashed, unsoiled, undamaged and free from any damage caused by the customer.",
          "The product is returned in its original packaging with all tags, labels, price tags, barcodes, accessories, manuals, warranty cards and free gifts intact.",
          "For electronics: the device is factory-reset, screen lock and all cloud accounts (e.g., Google/iCloud) are disabled, and the IMEI/ESN is not activated on any network.",
          "For sealed products: the original factory seal is unbroken and the box is undamaged.",
          "The product is not a custom-made, personalised or made-to-order item (unless delivered damaged or defective).",
          "The product was not purchased as part of a 'no return' promotion or sale, unless such promotion explicitly allows returns.",
        ],
      },
      {
        type: "note",
        text: "Products that do not meet the above conditions may be rejected during the quality check. In such cases, the product will be returned to you and no refund or replacement will be issued.",
      },
    ],
  },
  {
    id: "non-returnable",
    title: "4. Non-Returnable Items",
    blocks: [
      {
        type: "p",
        text: "The following categories of products are generally not returnable, except in cases of delivery of a damaged, defective or incorrect item:",
      },
      {
        type: "ul",
        items: [
          "Innerwear, lingerie, swimwear and other intimate apparel (for hygiene reasons).",
          "Opened cosmetics, perfumes, deodorants, personal care and grooming products.",
          "Consumables, perishables, frozen items, and food products with a short shelf life.",
          "Digital products, downloadable content, gift cards, vouchers and recharge codes.",
          "Custom-made, personalised, made-to-order or tailored products.",
          "Products explicitly marked 'Non-Returnable' on the product listing page.",
          "Products damaged due to customer misuse, negligence, accident or improper handling.",
          "Products without original packaging, tags, accessories or documentation.",
          "Products returned after the applicable return window.",
        ],
      },
      {
        type: "p",
        text: "Notwithstanding the above, if a non-returnable product is delivered damaged, defective or incorrect, you may raise a return request and we will verify and resolve it in line with our buyer protection framework.",
      },
    ],
  },
  {
    id: "return-process",
    title: "5. How to Initiate a Return",
    blocks: [
      {
        type: "ol",
        items: [
          "Log in to your NTC account and go to 'My Orders' from your account dashboard.",
          "Locate the order and click on 'Return/Replace' next to the item you wish to return.",
          "Select the reason for return from the provided list (e.g., size issue, product defective, wrong item delivered, no longer needed, etc.).",
          "Choose whether you want a Replacement or a Refund. For eligible items, a replacement is generally the default option for electronics and large appliances.",
          "Add any supporting images or details (optional but recommended, especially for defective or damaged items).",
          "Submit the return request. Once approved, you will receive a confirmation with a return pickup slot or drop-off instructions.",
          "Hand over the product in its original condition and packaging to the pickup executive, or drop it at the designated collection point.",
        ],
      },
      {
        type: "note",
        text: "The return pickup executive may perform a basic inspection at the time of pickup. You will receive a pickup confirmation once the item is collected. Please keep the acknowledgment/receipt provided by the pickup executive.",
      },
    ],
  },
  {
    id: "pickup",
    title: "6. Return Pickup and Drop-off",
    blocks: [
      {
        type: "ul",
        items: [
          "For most products, our logistics partner will pick up the product from your delivery address within 2-4 business days of your return request being approved.",
          "You will be notified of the pickup slot via SMS/email. Please be available at the address during the scheduled slot, or reschedule in advance.",
          "If the pickup cannot be completed after multiple attempts due to your unavailability, the return request may be closed, and you may need to re-initiate it.",
          "For large items (furniture, large appliances), the pickup is coordinated separately and may take longer depending on your location and the seller's logistics arrangement.",
          "Alternatively, for certain products you may be asked to drop off the item at a designated courier point or service centre, in which case you will be provided the details and a return label.",
        ],
      },
    ],
  },
  {
    id: "inspection",
    title: "7. Inspection and Quality Check",
    blocks: [
      {
        type: "p",
        text: "After the returned product is received, the seller (or an authorised quality check facility) will inspect the product to verify that it meets the conditions described in Section 3. The inspection typically takes 1-3 business days from the date the product is received.",
      },
      {
        type: "p",
        text: "The possible outcomes of the inspection are:",
      },
      {
        type: "ul",
        items: [
          "Approved: The product meets all return conditions. A replacement is dispatched, or a refund is initiated as per your chosen preference.",
          "Rejected: The product does not meet the return conditions (e.g., used, damaged, missing parts). The product will be returned to you, and no refund/replacement will be issued. You will be informed of the reason for rejection.",
          "Partially Approved: In rare cases (e.g., missing accessory), a partial refund may be offered, which will be communicated to you for your acceptance before processing.",
        ],
      },
    ],
  },
  {
    id: "replacement",
    title: "8. Replacement vs Refund",
    blocks: [
      {
        type: "p",
        text: "Depending on the product category and availability, you can choose between a replacement or a refund:",
      },
      {
        type: "ul",
        items: [
          "Replacement: A new unit of the same product (same colour, size, model) is shipped to you. Replacement is the default option for defective electronics, appliances and similar categories. A replacement is subject to stock availability with the seller.",
          "Refund: The paid amount (product price plus applicable charges, minus any non-refundable charges as per our Refund Policy) is credited back to your original payment method.",
          "If a replacement unit is unavailable, a refund will be processed instead, and we will notify you.",
          "If the replacement unit is also defective or the same issue recurs, we may offer a refund in lieu of a second replacement.",
          "For size-exchanges in fashion products, you may opt for a size exchange where the seller offers this option; otherwise a refund can be requested and a fresh order placed.",
        ],
      },
      {
        type: "note",
        text: "A replacement request is treated as a new return cycle. The replacement unit carries the same return window and warranty benefits as the original purchase.",
      },
    ],
  },
  {
    id: "shipping-costs",
    title: "9. Return Shipping Costs",
    blocks: [
      {
        type: "p",
        text: "Return shipping is free for returns initiated due to reasons attributable to the seller or the platform, such as:",
      },
      {
        type: "ul",
        items: [
          "Delivered product is damaged, defective or does not work.",
          "Wrong product, wrong size, wrong colour or wrong variant delivered.",
          "Missing items or accessories.",
          "Product not as described in the listing.",
          "Quality issues with the product.",
        ],
      },
      {
        type: "p",
        text: "For returns initiated for customer-requested reasons (e.g., 'no longer needed', 'size not suitable', 'changed my mind'), a nominal reverse shipping/restocking fee may be deducted from your refund, as displayed at the time of initiating the return. This fee covers the cost of logistics, quality check and restocking.",
      },
    ],
  },
  {
    id: "refund-timeline",
    title: "10. Refund Timeline After Return",
    blocks: [
      {
        type: "p",
        text: "Once your return is approved after inspection, the refund is processed as follows:",
      },
      {
        type: "ul",
        items: [
          "UPI / Wallets: 1-3 business days.",
          "Credit/Debit Cards & Net Banking: 5-7 business days (dependent on your bank's processing time).",
          "Cash on Delivery (COD): Within 5-7 business days to your bank account/UPI after you provide the required details.",
          "Store Credit / Gift Voucher (if opted): Within 24 hours of approval.",
        ],
      },
      {
        type: "p",
        text: "The detailed timelines are available in our Refund Policy. You can track the status of your return and refund in the 'My Orders' section of your account.",
      },
    ],
  },
  {
    id: "exceptions",
    title: "11. Special Cases and Exceptions",
    blocks: [
      {
        type: "ul",
        items: [
          "Damaged or Defective at Delivery: If the product or its packaging appears damaged at the time of delivery, please refuse to accept the delivery and inform the delivery executive. For products accepted and found defective later, raise a return request within the return window with supporting photos/videos.",
          "Seller Not Responding: If a seller fails to respond to your return or replacement request, you can escalate the issue to our customer support team at support@ntc.com.",
          "Force Majeure: Return timelines may be extended during force majeure events (e.g., natural disasters, lockdowns, transport strikes). We will keep you informed of any delays.",
          "Fraudulent Returns: Repeated or fraudulent return requests (e.g., returning used products, returning items not purchased, or abusing the return policy) may lead to restriction or termination of your account, and legal action where appropriate.",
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
        text: "If you need any help with returns, or if your return request is not resolved satisfactorily, please contact our customer support team:",
      },
      {
        type: "ul",
        items: [
          "Email: support@ntc.com",
          "Phone: +91-XXXXXXXXXX (Monday to Saturday, 9:00 AM to 6:00 PM IST)",
          "Help Centre: FAQ section on the Platform",
        ],
      },
    ],
  },
];

const ReturnPolicyPage = () => {
  return (
    <PolicyLayout
      mainTitle="Return Policy"
      page="Return Policy"
      title="Return Policy"
      lastUpdated="August 7, 2026"
      intro={{
        type: "p",
        text: "This Return Policy explains when and how you can return products purchased from sellers on the NTC Marketplace, the conditions for a successful return, and how replacements and refunds work after a return is accepted.",
      }}
      sections={sections}
    />
  );
};

export default ReturnPolicyPage;
