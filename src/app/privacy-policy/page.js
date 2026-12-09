"use client";

import PolicyPageLayout from "@/components/PolicyPageLayout";
import { useWebsiteSettings } from "@/lib/useWebsiteSettings";
import { useLanguage } from "@/context/LanguageContext";

export default function PrivacyPolicyPage() {
  const siteSettings = useWebsiteSettings();
  const { lang } = useLanguage();

  if (lang === "AR") {
    return (
      <PolicyPageLayout title="سياسة الخصوصية" updatedAt="آخر تحديث: 27 نوفمبر 2026">
        <p>
          مرحباً بك في Aviorr. خصوصيتك تهمنا. توضح سياسة الخصوصية هذه كيفية قيام Aviorr بجمع معلوماتك الشخصية واستخدامها وتخزينها وحمايتها عند زيارة موقعنا الإلكتروني أو تصفح منتجاتنا أو إجراء عملية شراء.
        </p>
        <p>باستخدامك لموقعنا الإلكتروني، فإنك توافق على الممارسات الموضحة في سياسة الخصوصية هذه.</p>

        <h2>1. المعلومات التي نجمعها</h2>
        <p>عند زيارة موقع Aviorr أو الشراء منه، قد نجمع المعلومات التالية:</p>
        <ul>
          <li><strong>المعلومات الشخصية:</strong> الاسم، البريد الإلكتروني، رقم الهاتف، وعنوان الفوترة والشحن.</li>
          <li><strong>معلومات الطلب:</strong> المنتجات المشتراة، تفاصيل الطلب، مراجع المعاملات، وحالة الدفع.</li>
          <li><strong>المعلومات التقنية:</strong> عنوان IP، نوع المتصفح، معلومات الجهاز، وبيانات استخدام الموقع.</li>
          <li><strong>معلومات التواصل:</strong> الرسائل والاستفسارات والملاحظات والمعلومات الأخرى التي تقدمها عند التواصل معنا.</li>
        </ul>

        <h2>2. كيف نستخدم معلوماتك</h2>
        <p>نستخدم معلوماتك من أجل:</p>
        <ul>
          <li>معالجة طلباتك وتوصيلها.</li>
          <li>إرسال تأكيدات الطلبات وتحديثات الشحن وإشعارات التوصيل.</li>
          <li>الرد على استفسارات العملاء وطلبات الدعم.</li>
          <li>تحسين منتجاتنا وخدماتنا وتجربة الموقع.</li>
          <li>منع المعاملات الاحتيالية والحفاظ على أمان الموقع.</li>
          <li>إرسال العروض الترويجية وتحديثات المنتجات، حيثما كان مسموحاً.</li>
        </ul>

        <h2>3. معلومات الدفع</h2>
        <p>
          قد تتم معالجة المدفوعات عبر موقعنا من خلال بوابات دفع خارجية آمنة. لا تقوم Aviorr بتخزين بيانات بطاقة الخصم أو الائتمان أو البيانات البنكية الكاملة بشكل متعمد.
        </p>
        <p>تُعالج معلومات الدفع وفقاً لممارسات الخصوصية والأمان المطبقة لدى مزود خدمة الدفع.</p>

        <h2>4. ملفات تعريف الارتباط وتقنيات التتبع</h2>
        <p>
          قد يستخدم موقعنا ملفات تعريف الارتباط وتقنيات مشابهة لتحسين تجربة التصفح وتذكر التفضيلات وفهم حركة الزيارات وتحسين وظائف الموقع.
        </p>
        <p>
          يمكنك إدارة ملفات تعريف الارتباط أو تعطيلها من خلال إعدادات المتصفح. ومع ذلك، قد لا تعمل بعض ميزات الموقع بشكل صحيح عند تعطيلها.
        </p>

        <h2>5. مشاركة المعلومات</h2>
        <p>نحن لا نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة.</p>
        <p>قد نشارك المعلومات الضرورية مع مزودي خدمات موثوقين، بما في ذلك:</p>
        <ul>
          <li>شركاء التوصيل والخدمات اللوجستية.</li>
          <li>مزودي بوابات الدفع.</li>
          <li>مزودي استضافة المواقع والخدمات التقنية.</li>
          <li>مزودي خدمات التحليلات والتسويق، عند الاقتضاء.</li>
        </ul>
        <p>تقتصر هذه المشاركة على ما هو ضروري بشكل معقول لتقديم خدماتنا أو الوفاء بالالتزامات القانونية.</p>

        <h2>6. أمان البيانات</h2>
        <p>نتخذ تدابير تقنية وتنظيمية معقولة لحماية معلوماتك الشخصية من الوصول غير المصرح به أو سوء الاستخدام أو التعديل أو الإفصاح.</p>
        <p>ومع ذلك، لا توجد وسيلة نقل عبر الإنترنت أو تخزين إلكتروني آمنة بنسبة 100%، ولا يمكننا ضمان الأمان المطلق.</p>

        <h2>7. حقوق الخصوصية الخاصة بك</h2>
        <p>وفقاً للقوانين المعمول بها، يمكنك طلب الوصول إلى معلوماتك الشخصية أو تصحيحها أو حذفها.</p>
        <p>يمكنك أيضاً طلب إيقاف تلقي الرسائل الترويجية منا.</p>

        <h2>8. روابط الأطراف الثالثة</h2>
        <p>
          قد يحتوي موقعنا على روابط لمواقع أو خدمات خارجية. لا تتحمل Aviorr مسؤولية ممارسات الخصوصية أو محتوى تلك المواقع الخارجية. نشجعك على مراجعة سياسات الخصوصية الخاصة بها قبل مشاركة معلوماتك الشخصية.
        </p>

        <h2>9. خصوصية الأطفال</h2>
        <p>موقعنا ومنتجاتنا غير موجهة للأطفال بشكل متعمد. ولا نجمع عن علم معلومات شخصية من الأطفال دون موافقة مناسبة.</p>

        <h2>10. التغييرات على سياسة الخصوصية هذه</h2>
        <p>تحتفظ Aviorr بالحق في تحديث سياسة الخصوصية هذه من وقت لآخر. سيتم نشر أي تغييرات على هذه الصفحة مع تاريخ التحديث المعدل.</p>

        <h2>11. تواصل معنا</h2>
        <p>إذا كانت لديك أي أسئلة أو مخاوف بشأن سياسة الخصوصية هذه، يرجى التواصل معنا:</p>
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
    <PolicyPageLayout title="Privacy Policy" updatedAt="Last Updated: November 27, 2026">
      <p>
        Welcome to Aviorr. Your privacy is important to us. This Privacy Policy
        explains how Aviorr collects, uses, stores, and protects your personal
        information when you visit our website, browse our products, or make a
        purchase.
      </p>
      <p>
        By using our website, you agree to the practices described in this
        Privacy Policy.
      </p>

      <h2>1. Information We Collect</h2>
      <p>When you visit or purchase from Aviorr, we may collect the following information:</p>
      <ul>
        <li>
          <strong>Personal Information:</strong> Your name, email address, phone
          number, and billing and shipping address.
        </li>
        <li>
          <strong>Order Information:</strong> Products purchased, order details,
          transaction references, and payment status.
        </li>
        <li>
          <strong>Technical Information:</strong> IP address, browser type,
          device information, and website usage data.
        </li>
        <li>
          <strong>Communication Information:</strong> Messages, inquiries,
          feedback, and other information you provide when contacting us.
        </li>
      </ul>

      <h2>2. How We Use Your Information</h2>
      <p>We use your information to:</p>
      <ul>
        <li>Process and deliver your orders.</li>
        <li>Communicate order confirmations, shipping updates, and delivery notifications.</li>
        <li>Respond to customer inquiries and support requests.</li>
        <li>Improve our products, services, and website experience.</li>
        <li>Prevent fraudulent transactions and maintain website security.</li>
        <li>Send promotional offers and product updates, where permitted.</li>
      </ul>

      <h2>3. Payment Information</h2>
      <p>
        Payments made through our website may be processed by secure third-party
        payment gateways. Aviorr does not intentionally store your complete debit
        card, credit card, or banking credentials.
      </p>
      <p>
        Payment information is handled according to the applicable privacy and
        security practices of the payment provider.
      </p>

      <h2>4. Cookies and Tracking Technologies</h2>
      <p>
        Our website may use cookies and similar technologies to improve your
        browsing experience, remember preferences, understand website traffic,
        and improve website functionality.
      </p>
      <p>
        You can manage or disable cookies through your browser settings. However,
        certain website features may not function properly if cookies are
        disabled.
      </p>

      <h2>5. Sharing of Information</h2>
      <p>We do not sell or rent your personal information to third parties.</p>
      <p>We may share necessary information with trusted service providers, including:</p>
      <ul>
        <li>Delivery and logistics partners.</li>
        <li>Payment gateway providers.</li>
        <li>Website hosting and technical service providers.</li>
        <li>Analytics and marketing service providers, where applicable.</li>
      </ul>
      <p>
        Such sharing is limited to what is reasonably necessary to provide our
        services or meet legal obligations.
      </p>

      <h2>6. Data Security</h2>
      <p>
        We take reasonable technical and organizational measures to protect your
        personal information against unauthorized access, misuse, alteration, or
        disclosure.
      </p>
      <p>
        However, no method of online transmission or electronic storage is
        completely secure, and we cannot guarantee absolute security.
      </p>

      <h2>7. Your Privacy Rights</h2>
      <p>
        Subject to applicable laws, you may request access to, correction of, or
        deletion of your personal information.
      </p>
      <p>
        You may also request to stop receiving promotional communications from us.
      </p>

      <h2>8. Third-Party Links</h2>
      <p>
        Our website may contain links to third-party websites or services. Aviorr
        is not responsible for the privacy practices or content of those external
        websites. We encourage you to review their privacy policies before
        sharing personal information.
      </p>

      <h2>9. Children&apos;s Privacy</h2>
      <p>
        Our website and products are not intentionally directed toward children.
        We do not knowingly collect personal information from children without
        appropriate consent.
      </p>

      <h2>10. Changes to This Privacy Policy</h2>
      <p>
        Aviorr reserves the right to update this Privacy Policy from time to
        time. Any changes will be published on this page along with the revised
        update date.
      </p>

      <h2>11. Contact Us</h2>
      <p>If you have any questions or concerns regarding this Privacy Policy, please contact us:</p>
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
