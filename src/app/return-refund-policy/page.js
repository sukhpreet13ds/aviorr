"use client";

import PolicyPageLayout from "@/components/PolicyPageLayout";
import { useWebsiteSettings } from "@/lib/useWebsiteSettings";

export default function ReturnRefundPolicyPage() {
  const siteSettings = useWebsiteSettings();
  return (
    <PolicyPageLayout
      title="Return and Refund Policy"
      updatedAt="Last Updated: November 27, 2026"
    >
      <p>
        At Aviorr, customer satisfaction is important to us. We take care to
        ensure that our automotive fragrance products, car perfumes, aroma oils,
        and accessories reach you in good condition.
      </p>
      <p>
        If you experience any issue with your order, this policy explains how
        returns, replacements, and refunds are handled.
      </p>

      <h2>1. Return Eligibility</h2>
      <p>
        A product may be eligible for return or replacement under the following
        circumstances:
      </p>
      <ul>
        <li>You received a damaged product.</li>
        <li>You received a defective or non-functional product.</li>
        <li>You received an incorrect product that does not match your order.</li>
        <li>Your order is missing an item.</li>
      </ul>
      <p>
        To help us resolve the issue, please report it within 48 hours of
        receiving your order.
      </p>

      <h2>2. Non-Returnable Products</h2>
      <p>
        Due to the nature of fragrance and aroma products, certain items may not
        be eligible for return or exchange once opened or used. The following
        products are generally not eligible for return unless they are damaged,
        defective, incorrect, or otherwise covered by applicable consumer
        protection laws:
      </p>
      <ul>
        <li>Opened or used car perfumes.</li>
        <li>Opened fragrance bottles and aroma oils.</li>
        <li>Products with damaged, removed, or tampered seals.</li>
        <li>Products damaged due to improper handling or usage by the customer.</li>
        <li>Products returned without their original packaging or included accessories.</li>
      </ul>
      <p>
        Unopened products may be considered for return subject to approval and
        the applicable product-specific return conditions. Nothing in this policy
        limits your statutory consumer rights.
      </p>

      <h2>3. How to Request a Return</h2>
      <ul>
        <li>Contact our customer support team through email or phone.</li>
        <li>Provide your order number and registered contact details.</li>
        <li>Explain the reason for your return request.</li>
        <li>Share clear photographs or videos showing the issue, if applicable.</li>
      </ul>
      <p>
        Our team will review your request and provide further instructions. Please
        do not send products back without receiving return instructions from our
        support team.
      </p>

      <h2>4. Damaged or Incorrect Products</h2>
      <p>
        If you receive a damaged, defective, or incorrect product, please notify
        us within 48 hours of delivery. After reviewing your request, we may offer
        a replacement product, a refund to your original payment method, or
        another appropriate resolution depending on the circumstances.
      </p>

      <h2>5. Refund Policy</h2>
      <p>
        Once a return or refund request has been approved, the refund will be
        initiated through the applicable payment method. Refund processing may
        take approximately 5–10 business days after approval, depending on the
        payment gateway, bank, and payment provider.
      </p>

      <h2>6. Cancellation Policy</h2>
      <p>
        Customers may request cancellation before their order has been
        dispatched. Once an order has been shipped, cancellation may no longer be
        possible. In such cases, customers can contact our support team for
        assistance under the applicable return policy. If an order is
        successfully cancelled after payment, the eligible refund will be
        processed through the original payment method.
      </p>

      <h2>7. Return Shipping Charges</h2>
      <p>
        If the return is due to a damaged, defective, or incorrect product,
        Aviorr will coordinate an appropriate return or replacement arrangement.
        For other approved return requests, return shipping charges, if
        applicable, will be communicated to the customer before the return is
        processed.
      </p>

      <h2>8. Refund Exceptions</h2>
      <ul>
        <li>The product has been used or altered by the customer.</li>
        <li>The damage occurred due to improper handling after delivery.</li>
        <li>The return request does not meet the applicable eligibility conditions.</li>
        <li>The returned product is incomplete or missing its original accessories.</li>
      </ul>
      <p>
        These exceptions do not apply where a refund or other remedy is required
        under applicable law.
      </p>

      <h2>9. Contact Our Support Team</h2>
      <p>
        Brand: Aviorr
        <br />
        Email: {siteSettings.email}
        <br />
        Phone: {siteSettings.phone}
      </p>
      <p>
        Please include your order number in all return and refund inquiries so
        our team can assist you efficiently.
      </p>
    </PolicyPageLayout>
  );
}
