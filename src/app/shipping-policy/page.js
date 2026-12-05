"use client";

import PolicyPageLayout from "@/components/PolicyPageLayout";
import { useWebsiteSettings } from "@/lib/useWebsiteSettings";

export default function ShippingPolicyPage() {
  const siteSettings = useWebsiteSettings();
  return (
    <PolicyPageLayout title="Shipping Policy" updatedAt="Last Updated: November 27, 2026">
      <p>
        At Aviorr, we aim to deliver your favourite automotive fragrances, car
        perfumes, aroma oils, and accessories safely and conveniently to your
        doorstep.
      </p>
      <p>This Shipping Policy explains how we process, ship, and deliver your orders.</p>

      <h2>1. Order Processing</h2>
      <ul>
        <li>Once your order is successfully placed, our team begins processing it.</li>
        <li>Orders are generally processed within 1–2 business days.</li>
        <li>Orders placed on Sundays or public holidays may be processed on the next working day.</li>
        <li>Orders may require additional processing time during sales, promotions, or peak seasons.</li>
        <li>You will receive an order confirmation once your order has been successfully placed.</li>
      </ul>

      <h2>2. Shipping and Delivery Time</h2>
      <p>Our estimated delivery timelines are:</p>
      <ul>
        <li>Standard Delivery: 24 hour UAE delivery.</li>
        <li>
          Remote Locations: Delivery may take additional time depending on the
          serviceability of the location.
        </li>
      </ul>
      <p>
        Delivery timelines are estimates and may vary due to courier operations,
        weather conditions, public holidays, or other unforeseen circumstances.
      </p>

      <h2>3. Shipping Charges</h2>
      <p>
        Shipping charges, if applicable, will be displayed during checkout before
        you complete your purchase. Any free shipping offers or promotional
        delivery benefits will be communicated through our website or promotional
        campaigns.
      </p>

      <h2>4. Order Tracking</h2>
      <p>
        Once your order has been dispatched, tracking details may be shared
        through SMS, email, or WhatsApp, depending on the available courier
        service. You can use the provided tracking information to check your
        shipment status.
      </p>

      <h2>5. Incorrect Shipping Information</h2>
      <p>
        Customers are responsible for providing accurate shipping details,
        including their name, phone number, complete address, PIN code, and other
        required information. Aviorr will not be responsible for delivery delays
        or failed deliveries caused by incorrect or incomplete information
        provided during checkout.
      </p>
      <p>
        Please contact our customer support team as soon as possible if you
        notice an error in your shipping details.
      </p>

      <h2>6. Delayed or Lost Shipments</h2>
      <p>
        Although we work with reliable delivery partners, delays can occasionally
        occur due to circumstances beyond our control. If your order has not
        arrived within the estimated delivery period, please contact our support
        team. We will coordinate with the courier partner and assist you in
        resolving the issue.
      </p>

      <h2>7. Damaged Packages</h2>
      <p>If your package arrives damaged, please:</p>
      <ul>
        <li>Take clear photographs or videos of the outer packaging.</li>
        <li>Capture images of the damaged product.</li>
        <li>Contact our customer support team as soon as possible after delivery.</li>
      </ul>
      <p>
        Our team will review the issue and assist you according to our Return and
        Refund Policy.
      </p>

      <h2>8. Delivery Restrictions</h2>
      <p>
        Certain automotive fragrance products and aroma oils may be subject to
        courier-specific transportation restrictions due to their ingredients,
        packaging, or liquid contents. Delivery availability may therefore vary
        depending on the destination and courier service.
      </p>

      <h2>9. Contact Us</h2>
      <p>
        Brand: Aviorr
        <br />
        Email: {siteSettings.email}
        <br />
        Phone: {siteSettings.phone}
      </p>
    </PolicyPageLayout>
  );
}
