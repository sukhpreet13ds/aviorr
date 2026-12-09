"use client";

import PolicyPageLayout from "@/components/PolicyPageLayout";
import { useWebsiteSettings } from "@/lib/useWebsiteSettings";
import { useLanguage } from "@/context/LanguageContext";

export default function ShippingPolicyPage() {
  const siteSettings = useWebsiteSettings();
  const { lang } = useLanguage();

  if (lang === "AR") {
    return (
      <PolicyPageLayout title="سياسة الشحن" updatedAt="آخر تحديث: 27 نوفمبر 2026">
        <p>
          في Aviorr، نسعى لتوصيل عطور السيارات المفضلة لديك والزيوت العطرية والإكسسوارات بأمان وسهولة إلى باب منزلك.
        </p>
        <p>توضح سياسة الشحن هذه كيفية معالجة طلباتك وشحنها وتوصيلها.</p>

        <h2>1. معالجة الطلبات</h2>
        <ul>
          <li>بمجرد تقديم طلبك بنجاح، يبدأ فريقنا في معالجته.</li>
          <li>تتم معالجة الطلبات عادةً خلال 1 إلى 2 يوم عمل.</li>
          <li>الطلبات المقدمة في أيام الآحاد أو العطلات الرسمية قد تُعالج في يوم العمل التالي.</li>
          <li>قد تتطلب الطلبات وقت معالجة إضافي خلال فترات التخفيضات أو العروض أو المواسم المزدحمة.</li>
          <li>ستتلقى تأكيداً للطلب فور إتمام طلبك بنجاح.</li>
        </ul>

        <h2>2. أوقات الشحن والتوصيل</h2>
        <p>مواعيد التوصيل المقدرة لدينا هي:</p>
        <ul>
          <li>التوصيل القياسي: توصيل خلال 24 ساعة داخل الإمارات العربية المتحدة.</li>
          <li>المناطق البعيدة: قد يستغرق التوصيل وقتاً إضافياً حسب توفر الخدمة في المنطقة.</li>
        </ul>
        <p>مواعيد التوصيل تقديرية وقد تختلف بسبب عمليات شركة الشحن أو الأحوال الجوية أو العطلات الرسمية أو ظروف غير متوقعة.</p>

        <h2>3. رسوم الشحن</h2>
        <p>
          تُعرض رسوم الشحن، إن وجدت، أثناء إتمام الطلب قبل الدفع. سيتم الإعلان عن أي عروض شحن مجاني أو مزايا توصيل ترويجية عبر موقعنا أو حملاتنا الترويجية.
        </p>

        <h2>4. تتبع الطلب</h2>
        <p>
          بمجرد شحن طلبك، قد يتم مشاركة تفاصيل التتبع عبر الرسائل النصية أو البريد الإلكتروني أو واتساب حسب شركة الشحن المتاحة. يمكنك استخدام رقم التتبع للتحقق من حالة شحنتك.
        </p>

        <h2>5. معلومات الشحن غير الصحيحة</h2>
        <p>
          يتحمل العملاء مسؤولية تقديم تفاصيل شحن دقيقة، بما في ذلك الاسم ورقم الهاتف والعنوان الكامل والرمز البريدي. لن تكون Aviorr مسؤولة عن تأخير أو فشل التوصيل الناتج عن معلومات غير صحيحة أو غير مكتملة.
        </p>
        <p>يرجى التواصل مع فريق دعم العملاء في أقرب وقت ممكن إذا لاحظت خطأً في تفاصيل الشحن.</p>

        <h2>6. الشحنات المتأخرة أو المفقودة</h2>
        <p>
          على الرغم من تعاملنا مع شركاء توصيل موثوقين، قد تحدث تأخيرات أحياناً بسبب ظروف خارجة عن إرادتنا. إذا لم يصل طلبك خلال الفترة المقدرة، تواصل مع فريق الدعم وسننسق مع شركة الشحن لحل المشكلة.
        </p>

        <h2>7. الطرود التالفة</h2>
        <p>إذا وصل طردك تالفاً، يرجى:</p>
        <ul>
          <li>التقاط صور أو مقاطع فيديو واضحة للتغليف الخارجي.</li>
          <li>التقاط صور للمنتج التالف.</li>
          <li>التواصل مع فريق دعم العملاء في أقرب وقت ممكن بعد الاستلام.</li>
        </ul>
        <p>سيقوم فريقنا بمراجعة المشكلة ومساعدتك وفقاً لسياسة الاسترجاع والاسترداد.</p>

        <h2>8. قيود التوصيل</h2>
        <p>
          قد تخضع بعض منتجات عطور السيارات والزيوت العطرية لقيود نقل خاصة بشركات الشحن نظراً لمكوناتها أو تغليفها أو محتواها السائل. لذا قد يختلف توفر التوصيل حسب الوجهة وشركة الشحن.
        </p>

        <h2>9. تواصل معنا</h2>
        <p>
          العلامة التجارية: Aviorr
          <br />
          البريد الإلكتروني: {siteSettings.email}
          <br />
          الهاتف: {siteSettings.phone}
        </p>
      </PolicyPageLayout>
    );
  }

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
